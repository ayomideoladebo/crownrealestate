'use server'

import { redirect } from 'next/navigation'
import { headers } from 'next/headers'
import { createClient } from '@/lib/supabase/server'
import { stripe } from '@/lib/stripe'

export async function createCheckoutSession(formData: FormData) {
  const supabase = createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return redirect('/auth/login')
  }

  const amount = Number(formData.get('amount')) * 100 // Convert to cents
  if (isNaN(amount) || amount < 500) { // Minimum $5
    throw new Error('Invalid amount. Minimum is $5.00')
  }

  const origin = headers().get('origin')!

  try {
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [
        {
          price_data: {
            currency: 'usd',
            product_data: {
              name: 'SocialBlast Wallet Top-up',
              description: `Add funds to your wallet.`,
            },
            unit_amount: amount,
          },
          quantity: 1,
        },
      ],
      mode: 'payment',
      success_url: `${origin}/wallet?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/wallet`,
      metadata: {
        userId: user.id,
      },
    })

    if (session.url) {
      redirect(session.url)
    } else {
      throw new Error('Could not create Stripe checkout session.')
    }
  } catch (error) {
    console.error(error)
    throw new Error('Failed to create checkout session.')
  }
}