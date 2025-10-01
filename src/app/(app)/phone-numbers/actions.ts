'use server'

import { createAdminClient } from "@/lib/supabase/admin"
import { createClient } from "@/lib/supabase/server"
import { revalidatePath } from "next/cache"
import { getFiveSimClient } from "@/lib/5sim-client"
import { redirect } from "next/navigation"

export async function purchasePhoneNumber(numberId: number) {
  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    return redirect('/auth/login')
  }

  const adminSupabase = createAdminClient()

  // Fetch number details and user profile in parallel
  const [
    { data: numberToPurchase, error: numberError },
    { data: profile, error: profileError }
  ] = await Promise.all([
    adminSupabase.from('phone_numbers').select('*').eq('id', numberId).single(),
    adminSupabase.from('profiles').select('wallet_balance').eq('id', user.id).single()
  ])

  if (numberError || !numberToPurchase) {
    throw new Error('Phone number not found.')
  }
  if (profileError || !profile) {
    throw new Error('User profile not found.')
  }

  // Validations
  if (numberToPurchase.status !== 'available') {
    throw new Error('This number is no longer available.')
  }
  if (profile.wallet_balance < numberToPurchase.price) {
    throw new Error('Insufficient funds. Please top up your wallet.')
  }

  // 5Sim API Interaction
  const fiveSim = getFiveSimClient()
  // For now, we'll hardcode the product to 'telegram'. This can be made dynamic later.
  const product = 'telegram'
  const fiveSimOrder = await fiveSim.buyNumber(numberToPurchase.country.toLowerCase(), product, numberToPurchase.provider)

  // Database transaction
  try {
    // 1. Deduct cost from user's wallet
    const { error: rpcError } = await adminSupabase.rpc('increment_wallet', {
      user_id_input: user.id,
      amount_input: -numberToPurchase.price,
    })
    if (rpcError) throw new Error(`Failed to update wallet: ${rpcError.message}`)

    // 2. Create a transaction record
    const { error: transactionError } = await adminSupabase.from('transactions').insert({
      user_id: user.id,
      amount: numberToPurchase.price,
      type: 'purchase',
      status: 'completed',
      description: `Purchased number: ${numberToPurchase.phone_number} for ${product}`,
      metadata: { fiveSimOrderId: fiveSimOrder.id, numberId: numberToPurchase.id },
    })
    if (transactionError) throw new Error(`Failed to create transaction: ${transactionError.message}`)

    // 3. Update the phone number record
    const expirationTime = new Date(Date.now() + 20 * 60 * 1000).toISOString() // 20 minutes from now
    const { error: updateError } = await adminSupabase.from('phone_numbers').update({
      status: 'in_use',
      user_id: user.id,
      provider_order_id: fiveSimOrder.id,
      expires_at: expirationTime,
    }).eq('id', numberId)
    if (updateError) throw new Error(`Failed to update phone number: ${updateError.message}`)

  } catch (error) {
    // If DB operations fail, try to cancel the order on 5Sim to prevent charging the user
    await fiveSim.cancelOrder(fiveSimOrder.id)
    console.error('Purchase failed, 5Sim order cancelled.', error)
    throw new Error('An error occurred during purchase. Please try again.')
  }

  revalidatePath('/phone-numbers')
  revalidatePath('/wallet')
  redirect(`/phone-numbers/${numberId}`)
}

export async function seedDummyPhoneNumbers() {
  const supabase = createAdminClient()

  const dummyNumbers = [
    { phone_number: '+12015550123', country: 'USA', provider: '5sim', price: 0.50 },
    { phone_number: '+447700900123', country: 'UK', provider: '5sim', price: 0.75 },
    { phone_number: '+33612345678', country: 'France', provider: '5sim', price: 1.00 },
    { phone_number: '+4915123456789', country: 'Germany', provider: '5sim', price: 0.60 },
    { phone_number: '+14155550111', country: 'USA', provider: '5sim', price: 0.55 },
    { phone_number: '+447700900456', country: 'UK', provider: '5sim', price: 0.80 },
    { phone_number: '+818012345678', country: 'Japan', provider: '5sim', price: 1.20 },
    { phone_number: '+61491570123', country: 'Australia', provider: '5sim', price: 0.90 },
  ]

  // Clear existing available numbers to avoid duplicates
  await supabase.from('phone_numbers').delete().eq('status', 'available');

  const { data, error } = await supabase
    .from('phone_numbers')
    .insert(dummyNumbers)
    .select()

  if (error) {
    console.error('Error seeding phone numbers:', error)
    return { error: 'Failed to seed phone numbers.' }
  }

  console.log(`Seeded ${data.length} phone numbers.`)
  revalidatePath('/phone-numbers') // Refresh the page to show the new numbers
  return { success: true }
}

export async function checkForSms(
  providerOrderId: number,
  phoneNumberId: number,
  userId: string
) {
  const fiveSim = getFiveSimClient()
  const orderDetails = await fiveSim.checkOrder(providerOrderId)

  if (orderDetails.sms && orderDetails.sms.length > 0) {
    const adminSupabase = createAdminClient()

    for (const sms of orderDetails.sms) {
      const { error } = await adminSupabase.from('sms_messages').insert({
        phone_number_id: phoneNumberId,
        user_id: userId,
        sender: sms.sender,
        content: sms.text,
        provider_sms_id: sms.id,
      })

      // We can ignore duplicate errors, as it just means we've already processed this message.
      if (error && error.code !== '23505') { // 23505 is the unique_violation error code
        console.error('Failed to insert SMS message:', error)
      }
    }
  }
}