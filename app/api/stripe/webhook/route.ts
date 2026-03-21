export const dynamic = 'force-dynamic'

import { NextRequest, NextResponse } from 'next/server'
import { getStripe } from '@/lib/stripe'
import { createServiceClient } from '@/lib/supabase'

export async function POST(req: NextRequest) {
  const body = await req.text()
  const sig = req.headers.get('stripe-signature')!
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET || ''

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let event: any

  try {
    const stripe = getStripe()
    event = stripe.webhooks.constructEvent(body, sig, webhookSecret)
  } catch (err) {
    console.error('Webhook signature verification failed:', err)
    return NextResponse.json({ error: 'Invalid signature' }, { status: 400 })
  }

  if (event.type === 'checkout.session.completed') {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const session = event.data.object as any
    const meta = session.metadata || {}

    try {
      const db = createServiceClient()

      // Upsert wage_analyses record
      const sessionId = session.id
      await db.from('wage_analyses').upsert({
        session_id: sessionId,
        state: meta.state || 'unknown',
        violation_type: 'unpaid_overtime',
        hourly_rate: parseFloat(meta.hourlyRate || '0') || null,
        hours_per_week: parseFloat(meta.weeklyHoursWorked || '0') || null,
        months_employed: parseFloat(meta.totalWeeks || '0') ? parseFloat(meta.totalWeeks) / 4.33 : null,
        back_wages: parseFloat(meta.totalOwed || '0') || null,
        liquidated_damages: parseFloat(meta.liquidatedDamages || '0') || null,
        total_owed: parseFloat(meta.totalWithDamages || '0') || null,
      }, { onConflict: 'session_id', ignoreDuplicates: false })

      // Record purchase
      await db.from('purchases').insert({
        session_id: sessionId,
        stripe_session_id: session.id,
        stripe_customer_id: session.customer || null,
        amount_cents: session.amount_total || 1299,
        status: 'completed',
        purchased_at: new Date().toISOString(),
      })
    } catch (dbErr) {
      console.error('Database error in webhook:', dbErr)
      // Don't fail webhook for DB errors
    }
  }

  return NextResponse.json({ received: true })
}
