export interface WageInput {
  hourlyRate: number;
  weeklyHoursWorked: number;
  weeklyHoursPaid: number;
  weeks: number;
}

export interface WageCalculation {
  regularOwed: number;
  overtimeOwed: number;
  totalBackWages: number;
  liquidatedDamages: number;
  totalWithDamages: number;
  weeklyRegularOwed: number;
  weeklyOvertimeOwed: number;
  overtimeHoursPerWeek: number;
  statuteOfLimitations: {
    standard: Date;
    willful: Date;
  };
}

export function calculateWages(input: WageInput): WageCalculation {
  const { hourlyRate, weeklyHoursWorked, weeklyHoursPaid, weeks } = input;

  // Calculate regular hours owed per week
  const regularHoursOwed = Math.max(0, Math.min(weeklyHoursWorked, 40) - Math.min(weeklyHoursPaid, 40));

  // Calculate overtime hours per week (hours worked over 40)
  const overtimeHoursWorked = Math.max(0, weeklyHoursWorked - 40);
  const overtimeHoursPaid = Math.max(0, weeklyHoursPaid - 40);
  const overtimeHoursOwed = Math.max(0, overtimeHoursWorked - overtimeHoursPaid);

  // Calculate weekly amounts owed
  const weeklyRegularOwed = regularHoursOwed * hourlyRate;
  const weeklyOvertimeOwed = overtimeHoursOwed * hourlyRate * 1.5;

  // Multiply by weeks
  const regularOwed = weeklyRegularOwed * weeks;
  const overtimeOwed = weeklyOvertimeOwed * weeks;
  const totalBackWages = regularOwed + overtimeOwed;

  // FLSA liquidated damages = equal amount (doubles the total)
  const liquidatedDamages = totalBackWages;
  const totalWithDamages = totalBackWages + liquidatedDamages;

  // Statute of limitations
  const now = new Date();
  const standard = new Date(now);
  standard.setFullYear(standard.getFullYear() - 2);
  const willful = new Date(now);
  willful.setFullYear(willful.getFullYear() - 3);

  return {
    regularOwed,
    overtimeOwed,
    totalBackWages,
    liquidatedDamages,
    totalWithDamages,
    weeklyRegularOwed,
    weeklyOvertimeOwed,
    overtimeHoursPerWeek: overtimeHoursWorked,
    statuteOfLimitations: {
      standard,
      willful
    }
  };
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2
  }).format(amount);
}
