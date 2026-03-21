import { NextRequest, NextResponse } from 'next/server'
import {
  generateEmployerDemandLetter,
  generateDOLComplaintTemplate,
  generateStateAgencyComplaintTemplate,
  LetterData
} from '@/lib/letter-templates'

export async function POST(req: NextRequest) {
  try {
    const data: LetterData = await req.json()

    return NextResponse.json({
      letter1: generateEmployerDemandLetter(data),
      letter2: generateDOLComplaintTemplate(data),
      letter3: generateStateAgencyComplaintTemplate(data),
    })
  } catch (error) {
    console.error('Letter generation error:', error)
    return NextResponse.json({ error: 'Failed to generate letters' }, { status: 500 })
  }
}
