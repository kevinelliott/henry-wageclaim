import { NextRequest, NextResponse } from 'next/server'
import { getStripe } from '@/lib/stripe'
import {
  generateEmployerDemandLetter,
  generateDOLComplaintTemplate,
  generateStateAgencyComplaintTemplate,
  LetterData
} from '@/lib/letter-templates'
import { Resend } from 'resend'

export async function POST(req: NextRequest) {
  const body = await req.text()
  const sig = req.headers.get('stripe-signature')!
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET!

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
    const meta = session.metadata

    const letterData: LetterData = {
      employeeName: meta.employeeName || '',
      employeeAddress: meta.employeeAddress || '',
      employeeEmail: meta.employeeEmail || '',
      employerName: meta.employerName || '',
      employerAddress: meta.employerAddress || '',
      jobTitle: meta.jobTitle || '',
      startDate: meta.startDate || '',
      endDate: meta.endDate || '',
      hourlyRate: parseFloat(meta.hourlyRate || '0'),
      weeklyHoursWorked: parseFloat(meta.weeklyHoursWorked || '0'),
      weeklyHoursPaid: parseFloat(meta.weeklyHoursPaid || '0'),
      totalWeeks: parseFloat(meta.totalWeeks || '0'),
      totalOwed: parseFloat(meta.totalOwed || '0'),
      regularOwed: parseFloat(meta.regularOwed || '0'),
      overtimeOwed: parseFloat(meta.overtimeOwed || '0'),
      liquidatedDamages: parseFloat(meta.liquidatedDamages || '0'),
      totalWithDamages: parseFloat(meta.totalWithDamages || '0'),
      state: meta.state || '',
    }

    const letter1 = generateEmployerDemandLetter(letterData)
    const letter2 = generateDOLComplaintTemplate(letterData)
    const letter3 = generateStateAgencyComplaintTemplate(letterData)

    // Send via Resend
    try {
      const resend = new Resend(process.env.RESEND_API_KEY)
      await resend.emails.send({
        from: 'WageClaim <letters@wageclaim.app>',
        to: letterData.employeeEmail,
        subject: 'Your Wage Claim Documents Are Ready',
        html: `
          <h2>Your 3 wage claim documents are attached below.</h2>
          <p>Here are your documents as text — you can copy and paste them into a Word document or print directly.</p>
          <h3>Document 1: Employer Demand Letter</h3>
          <pre style="white-space:pre-wrap;font-family:monospace;background:#f5f5f5;padding:20px;border-radius:8px">${letter1}</pre>
          <h3>Document 2: DOL Complaint Template</h3>
          <pre style="white-space:pre-wrap;font-family:monospace;background:#f5f5f5;padding:20px;border-radius:8px">${letter2}</pre>
          <h3>Document 3: State Agency Complaint Template</h3>
          <pre style="white-space:pre-wrap;font-family:monospace;background:#f5f5f5;padding:20px;border-radius:8px">${letter3}</pre>
          <p><strong>Next Steps:</strong></p>
          <ol>
            <li>Review and customize these documents with any additional details</li>
            <li>Send the demand letter to your employer via certified mail</li>
            <li>File the DOL complaint at <a href="https://www.dol.gov/agencies/whd/contact/complaints">dol.gov/agencies/whd</a></li>
            <li>File the state complaint with your state agency</li>
          </ol>
          <p>This is general information, not legal advice. Consider consulting an employment attorney.</p>
        `,
      })
    } catch (emailErr) {
      console.error('Email send error:', emailErr)
      // Don't fail the webhook if email fails - log and continue
    }
  }

  return NextResponse.json({ received: true })
}
