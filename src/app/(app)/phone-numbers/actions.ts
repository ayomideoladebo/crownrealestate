'use server'

import { createAdminClient } from "@/lib/supabase/admin"
import { revalidatePath } from "next/cache"

export async function seedDummyPhoneNumbers() {
  const supabase = createAdminClient()

  const dummyNumbers = [
    { phone_number: '+12015550123', country: 'USA', provider: 'sms-activate', price: 0.50 },
    { phone_number: '+447700900123', country: 'UK', provider: 'sms-activate', price: 0.75 },
    { phone_number: '+33612345678', country: 'France', provider: '5sim', price: 1.00 },
    { phone_number: '+4915123456789', country: 'Germany', provider: 'sms-activate', price: 0.60 },
    { phone_number: '+14155550111', country: 'USA', provider: '5sim', price: 0.55 },
    { phone_number: '+447700900456', country: 'UK', provider: '5sim', price: 0.80 },
    { phone_number: '+818012345678', country: 'Japan', provider: 'sms-activate', price: 1.20 },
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