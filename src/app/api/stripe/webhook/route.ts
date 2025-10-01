import { NextRequest, NextResponse } from 'next/server'
import { headers } from 'next/headers'
import Stripe from 'stripe'
import { stripe } from '@/lib/stripe'
import { createAdminClient } from '@/lib/supabase/admin'

export async function POST(req: NextRequest) {
  const body = await req.text()
  const signature = headers().get('Stripe-Signature') as string
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET!

  let event: Stripe.Event

  try {
    event = stripe.webhooks.constructEvent(body, signature, webhookSecret)
  } catch (err: any) {
    console.error(`❌ Error message: ${err.message}`)
    return new NextResponse(`Webhook Error: ${err.message}`, { status: 400 })
  }

  if (event.type === 'checkout.session.completed') {
    const session = event.data.object as Stripe.Checkout.Session

    const userId = session?.metadata?.userId
    const amount = session.amount_total ? session.amount_total / 100 : 0 // in USD

    if (!userId || amount === 0) {
      return new NextResponse('Invalid session data', { status: 400 })
    }

    try {
      const supabaseAdmin = createAdminClient()

      // 1. Create a transaction record
      const { error: transactionError } = await supabaseAdmin
        .from('transactions')
        .insert({
          user_id: userId,
          amount: amount,
          type: 'top_up',
          status: 'completed',
          description: 'Wallet top-up via Stripe',
          metadata: { stripe_session_id: session.id },
        })

      if (transactionError) {
        throw new Error(`Supabase transaction insert error: ${transactionError.message}`)
      }

      // 2. Update user's wallet balance
      const { error: rpcError } = await supabaseAdmin.rpc('increment_wallet', {
        user_id_input: userId,
        amount_input: amount,
      })

      if (rpcError) {
        throw new Error(`Supabase RPC error: ${rpcError.message}`)
      }

      console.log(`✅ Wallet updated for user ${userId}. Added $${amount}.`)

    } catch (error: any) {
      console.error('Error handling checkout session:', error.message)
      return new NextResponse('Internal Server Error', { status: 500 })
    }
  }

  return new NextResponse('OK', { status: 200 })
}

// Note: The above code depends on a Supabase admin client and an RPC function.
// I will create these in the next steps.