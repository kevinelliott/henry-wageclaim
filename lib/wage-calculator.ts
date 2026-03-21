import { getStateData, FEDERAL_MINIMUM_WAGE, FLSA_SOL_STANDARD, FLSA_SOL_WILLFUL } from './state-wage-data';

export interface WageAnalysisInput {
  employmentType: 'hourly' | 'salary' | 'tipped' | 'contractor';
  state: string;
  hourlyRate: number;
  hoursPerWeek: number;
  overtimeHours: number;
  weeksDuration: number;
  tipHourlyRate?: number;
  declaredTips?: number;
  violations: string[];
}

export interface WageAnalysisResult {
  backWagesOwed: number;
  liquidatedDamages: number;
  statePenalties: number;
  totalRecovery: number;
  strengthScore: 'A' | 'B' | 'C' | 'D' | 'F';
  strengthLabel: string;
  violationBreakdown: ViolationDetail[];
  statuteOfLimitations: { federal: number; state: number; federalWillful: number };
  stateInfo: ReturnType<typeof getStateData>;
  recommendations: string[];
}

export interface ViolationDetail {
  type: string;
  label: string;
  amount: number;
  legalBasis: string;
  applicable: boolean;
}

export function analyzeWageViolations(input: WageAnalysisInput): WageAnalysisResult {
  const stateData = getStateData(input.state);
  const effectiveMinWage = Math.max(
    FEDERAL_MINIMUM_WAGE,
    stateData?.minimumWage || FEDERAL_MINIMUM_WAGE
  );

  const violationDetails: ViolationDetail[] = [];
  let totalBackWages = 0;

  // Unpaid Overtime
  if (input.violations.includes('unpaid_overtime')) {
    const weeklyOvertimePay = input.overtimeHours * input.hourlyRate * 0.5;
    const totalOvertimePay = weeklyOvertimePay * input.weeksDuration;
    violationDetails.push({
      type: 'unpaid_overtime',
      label: 'Unpaid Overtime (FLSA §207)',
      amount: totalOvertimePay,
      legalBasis: 'FLSA §207 requires 1.5x regular rate for hours over 40/week',
      applicable: true
    });
    totalBackWages += totalOvertimePay;
  }

  // Minimum Wage Violation
  if (input.violations.includes('minimum_wage')) {
    const minWageDeficit = Math.max(0, effectiveMinWage - input.hourlyRate);
    const weeklyDeficit = minWageDeficit * input.hoursPerWeek;
    const totalMinWageViolation = weeklyDeficit * input.weeksDuration;
    violationDetails.push({
      type: 'minimum_wage',
      label: `Minimum Wage Violation (${stateData?.state || 'Federal'} $${effectiveMinWage}/hr)`,
      amount: totalMinWageViolation,
      legalBasis: `FLSA §206 (federal $7.25); ${stateData?.keyStatute || 'State law'} ($${effectiveMinWage})`,
      applicable: true
    });
    totalBackWages += totalMinWageViolation;
  }

  // Off-the-clock work
  if (input.violations.includes('off_clock')) {
    const offClockEstimate = input.hourlyRate * 0.5 * input.weeksDuration * input.hoursPerWeek * 0.1;
    violationDetails.push({
      type: 'off_clock',
      label: 'Off-the-Clock Work',
      amount: offClockEstimate,
      legalBasis: 'FLSA requires compensation for all "suffered or permitted" work',
      applicable: true
    });
    totalBackWages += offClockEstimate;
  }

  // Tip theft
  if (input.violations.includes('tip_theft') && input.declaredTips) {
    const tipViolation = input.declaredTips * input.weeksDuration;
    violationDetails.push({
      type: 'tip_theft',
      label: 'Tip Theft / Illegal Tip Pooling (FLSA §203(m))',
      amount: tipViolation,
      legalBasis: 'FLSA §203(m) prohibits employer retention of tips; illegal tip pooling',
      applicable: true
    });
    totalBackWages += tipViolation;
  }

  // Misclassification
  if (input.violations.includes('misclassification')) {
    const misclassEstimate = input.hourlyRate * input.overtimeHours * 1.5 * input.weeksDuration;
    violationDetails.push({
      type: 'misclassification',
      label: 'Independent Contractor Misclassification',
      amount: misclassEstimate,
      legalBasis: 'IRS ABC test / economic reality test; FLSA coverage for employees',
      applicable: true
    });
    totalBackWages += misclassEstimate;
  }

  // Illegal deductions
  if (input.violations.includes('illegal_deductions')) {
    const deductionEstimate = effectiveMinWage * input.hoursPerWeek * input.weeksDuration * 0.15;
    violationDetails.push({
      type: 'illegal_deductions',
      label: 'Illegal Pay Deductions',
      amount: deductionEstimate,
      legalBasis: 'FLSA prohibits deductions that bring wages below minimum wage',
      applicable: true
    });
    totalBackWages += deductionEstimate;
  }

  // Final paycheck
  if (input.violations.includes('final_paycheck')) {
    const finalPayEstimate = input.hourlyRate * input.hoursPerWeek;
    let statePenalty = 0;
    if (input.state === 'CA') {
      statePenalty = input.hourlyRate * 8 * 30; // Up to 30 days
    } else if (input.state === 'MA') {
      statePenalty = finalPayEstimate * 3; // Triple damages
    }
    violationDetails.push({
      type: 'final_paycheck',
      label: `Final Paycheck Violation (${stateData?.finalPaycheckDeadline})`,
      amount: finalPayEstimate + statePenalty,
      legalBasis: stateData?.keyStatute || 'State wage payment law',
      applicable: true
    });
    totalBackWages += finalPayEstimate + statePenalty;
  }

  // Break violations
  if (input.violations.includes('break_violations')) {
    const breakViolation = stateData?.mealBreak ? input.hourlyRate * 1 * input.weeksDuration * 5 : 0;
    if (breakViolation > 0) {
      violationDetails.push({
        type: 'break_violations',
        label: 'Meal/Rest Break Violations',
        amount: breakViolation,
        legalBasis: stateData?.keyStatute || 'State break law',
        applicable: true
      });
      totalBackWages += breakViolation;
    }
  }

  const liquidatedDamages = totalBackWages; // Equal amount under FLSA §216(b)

  // State-specific additional penalties
  let statePenalties = 0;
  if (input.state === 'CA') {
    statePenalties = totalBackWages * 0.25; // PAGA penalties estimate
  } else if (input.state === 'MA') {
    statePenalties = totalBackWages * 2; // 3x total = 2x additional
  } else if (input.state === 'NJ') {
    statePenalties = totalBackWages; // 200% = double additional
  } else if (input.state === 'IL') {
    statePenalties = totalBackWages; // 2x additional
  }

  const totalRecovery = totalBackWages + liquidatedDamages + statePenalties;

  // Strength score
  const violationCount = input.violations.length;
  const hasDocumentation = totalBackWages > 1000;
  let score: 'A' | 'B' | 'C' | 'D' | 'F' = 'F';
  let strengthLabel = 'Very Weak';

  if (violationCount >= 3 && hasDocumentation) { score = 'A'; strengthLabel = 'Very Strong'; }
  else if (violationCount >= 2 && hasDocumentation) { score = 'B'; strengthLabel = 'Strong'; }
  else if (violationCount >= 2) { score = 'C'; strengthLabel = 'Moderate'; }
  else if (violationCount >= 1 && hasDocumentation) { score = 'C'; strengthLabel = 'Moderate'; }
  else if (violationCount >= 1) { score = 'D'; strengthLabel = 'Weak'; }

  const recommendations: string[] = [];
  if (input.state === 'CA') recommendations.push('Consider PAGA representative action for additional penalties');
  if (totalBackWages > 10000) recommendations.push('Amount warrants consulting an employment attorney');
  recommendations.push(`File complaint with ${stateData?.agencyName || 'your state labor agency'}`);
  recommendations.push('Gather pay stubs, time records, and any written communications');
  if (violationCount > 2) recommendations.push('Multiple violations strengthen your case significantly');

  return {
    backWagesOwed: totalBackWages,
    liquidatedDamages,
    statePenalties,
    totalRecovery,
    strengthScore: score,
    strengthLabel,
    violationBreakdown: violationDetails,
    statuteOfLimitations: {
      federal: FLSA_SOL_STANDARD,
      federalWillful: FLSA_SOL_WILLFUL,
      state: stateData?.statOfLimitations || FLSA_SOL_STANDARD
    },
    stateInfo: stateData,
    recommendations
  };
}
