export const dynamic = 'force-dynamic'

import { NextResponse } from 'next/server'
import { STATE_WAGE_DATA } from '@/lib/state-wage-data'

export async function GET() {
  const states = Object.values(STATE_WAGE_DATA).map(s => ({
    state: s.state,
    abbreviation: s.abbreviation,
    minimumWage: s.minimumWage,
    minimumWageNote: s.minimumWageNote,
    overtimeRules: s.overtimeRules,
    dailyOvertime: s.dailyOvertime || false,
    dailyOvertimeThreshold: s.dailyOvertimeThreshold,
    finalPaycheckDeadline: s.finalPaycheckDeadline,
    statOfLimitations: s.statOfLimitations,
    solNote: s.solNote,
    agencyName: s.agencyName,
    agencyUrl: s.agencyUrl,
    keyStatute: s.keyStatute,
    penalties: s.penalties,
    tipCreditAllowed: s.tipCreditAllowed,
    specialRules: s.specialRules,
  }))

  return NextResponse.json({ states, count: states.length })
}
