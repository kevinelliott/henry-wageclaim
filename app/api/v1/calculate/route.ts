export const dynamic = 'force-dynamic'

import { NextRequest, NextResponse } from 'next/server'
import { STATE_WAGE_DATA, FEDERAL_MINIMUM_WAGE } from '@/lib/state-wage-data'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const {
      state,
      violationType,
      hourlyRate,
      hoursPerWeek,
      months,
      specificDetails,
    } = body

    if (!state || !violationType || !hourlyRate || !hoursPerWeek || !months) {
      return NextResponse.json(
        { error: 'Missing required fields: state, violationType, hourlyRate, hoursPerWeek, months' },
        { status: 400 }
      )
    }

    const rate = parseFloat(hourlyRate)
    const hours = parseFloat(hoursPerWeek)
    const numMonths = parseFloat(months)
    const weeks = numMonths * 4.33

    const stateData = STATE_WAGE_DATA[state.toUpperCase()] || null
    const stateMinWage = stateData?.minimumWage || FEDERAL_MINIMUM_WAGE
    const effectiveMinWage = Math.max(stateMinWage, FEDERAL_MINIMUM_WAGE)
    const sol = stateData?.statOfLimitations || 2

    let backWages = 0
    let liquidatedDamages = 0

    switch (violationType) {
      case 'unpaid_overtime': {
        const overtimeHours = Math.max(0, hours - 40)
        const weeklyOvertimeOwed = overtimeHours * rate * 0.5
        const regularUnpaid = specificDetails?.hoursUnpaid
          ? parseFloat(specificDetails.hoursUnpaid) * rate * weeks
          : 0
        backWages = weeklyOvertimeOwed * weeks + regularUnpaid
        liquidatedDamages = backWages
        break
      }
      case 'minimum_wage': {
        const paidRate = specificDetails?.paidRate ? parseFloat(specificDetails.paidRate) : rate
        const deficit = Math.max(0, effectiveMinWage - paidRate)
        backWages = deficit * hours * weeks
        liquidatedDamages = backWages
        break
      }
      case 'off_the_clock': {
        const unpaidHoursPerWeek = specificDetails?.unpaidHoursPerWeek
          ? parseFloat(specificDetails.unpaidHoursPerWeek)
          : 1
        const unpaidOvertimeRate = (hours + unpaidHoursPerWeek) > 40
          ? rate * 1.5
          : rate
        backWages = unpaidHoursPerWeek * unpaidOvertimeRate * weeks
        liquidatedDamages = backWages
        break
      }
      case 'tip_theft': {
        const stolenTipsPerWeek = specificDetails?.stolenTipsPerWeek
          ? parseFloat(specificDetails.stolenTipsPerWeek)
          : 0
        backWages = stolenTipsPerWeek * weeks
        liquidatedDamages = backWages
        break
      }
      case 'misclassification': {
        const overtimeHours = Math.max(0, hours - 40)
        backWages = overtimeHours * rate * 0.5 * weeks
        const minWageDeficit = Math.max(0, effectiveMinWage - rate)
        if (minWageDeficit > 0) backWages += minWageDeficit * hours * weeks
        liquidatedDamages = backWages
        break
      }
      default: {
        const overtimeHours = Math.max(0, hours - 40)
        backWages = overtimeHours * rate * 0.5 * weeks
        liquidatedDamages = backWages
      }
    }

    const total = backWages + liquidatedDamages

    return NextResponse.json({
      backWages: Math.round(backWages * 100) / 100,
      liquidatedDamages: Math.round(liquidatedDamages * 100) / 100,
      total: Math.round(total * 100) / 100,
      sol: `${sol} years (state); FLSA: 2yr standard, 3yr willful`,
      stateNote: stateData
        ? `${stateData.state}: Min wage $${stateData.minimumWage}/hr. ${stateData.overtimeRules}. ${stateData.penalties}.`
        : 'State not found — federal FLSA minimums applied.',
    })
  } catch (err) {
    console.error('Calculate error:', err)
    return NextResponse.json({ error: 'Calculation failed' }, { status: 500 })
  }
}
