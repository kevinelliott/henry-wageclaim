export const dynamic = 'force-dynamic'

import { NextRequest, NextResponse } from 'next/server'
import { getStripe } from '@/lib/stripe'
import { calculateWages } from '@/lib/flsa-calculator'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const {
      employeeName,
      employeeEmail,
      employeeAddress,
      employerName,
      employerAddress,
      jobTitle,
      startDate,
      endDate,
      hourlyRate,
      weeklyHoursWorked,
      weeklyHoursPaid,
      totalWeeks,
      state,
    } = body

    if (!employeeName || !employeeEmail || !employerName || !state) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    // Calculate amounts if we have the data
    let totalOwed = 0
    let regularOwed = 0
    let overtimeOwed = 0
    let liquidatedDamages = 0
    let totalWithDamages = 0

    if (hourlyRate && weeklyHoursWorked && weeklyHoursPaid && totalWeeks) {
      const calc = calculateWages({
        hourlyRate: parseFloat(hourlyRate),
        weeklyHoursWorked: parseFloat(weeklyHoursWorked),
        weeklyHoursPaid: parseFloat(weeklyHoursPaid),
        weeks: parseFloat(totalWeeks),
      })
      totalOwed = calc.totalBackWages
      regularOwed = calc.regularOwed
      overtimeOwed = calc.overtimeOwed
      liquidatedDamages = calc.liquidatedDamages
      totalWithDamages = calc.totalWithDamages
    }

    const stripe = getStripe()
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'

    const session = await stripe.checkout.sessions.create({
      mode: 'payment',
      payment_method_types: ['card'],
      line_items: [
        {
          price_data: {
            currency: 'usd',
            product_data: {
              name: 'Wage Claim Letter Package',
              description: '3 professional documents: employer demand letter, DOL complaint template, and state agency complaint template',
            },
            unit_amount: 1299, // $12.99
          },
          quantity: 1,
        },
      ],
      customer_email: employeeEmail,
      metadata: {
        employeeName,
        employeeEmail,
        employeeAddress: employeeAddress || '',
        employerName,
        employerAddress: employerAddress || '',
        jobTitle: jobTitle || '',
        startDate: startDate || '',
        endDate: endDate || '',
        hourlyRate: hourlyRate || '',
        weeklyHoursWorked: weeklyHoursWorked || '',
        weeklyHoursPaid: weeklyHoursPaid || '',
        totalWeeks: totalWeeks || '',
        state,
        totalOwed: totalOwed.toFixed(2),
        regularOwed: regularOwed.toFixed(2),
        overtimeOwed: overtimeOwed.toFixed(2),
        liquidatedDamages: liquidatedDamages.toFixed(2),
        totalWithDamages: totalWithDamages.toFixed(2),
      },
      success_url: `${baseUrl}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${baseUrl}/letters`,
    })

    return NextResponse.json({ url: session.url })
  } catch (error) {
    console.error('Stripe checkout error:', error)
    return NextResponse.json({ error: 'Failed to create checkout session' }, { status: 500 })
  }
}
