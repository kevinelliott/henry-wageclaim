export interface LetterData {
  employeeName: string;
  employeeAddress: string;
  employeeEmail: string;
  employerName: string;
  employerAddress: string;
  jobTitle: string;
  startDate: string;
  endDate: string;
  hourlyRate: number;
  weeklyHoursWorked: number;
  weeklyHoursPaid: number;
  totalWeeks: number;
  totalOwed: number;
  regularOwed: number;
  overtimeOwed: number;
  liquidatedDamages: number;
  totalWithDamages: number;
  state: string;
}

export function generateEmployerDemandLetter(data: LetterData): string {
  const today = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });

  return `${today}

${data.employeeName}
${data.employeeAddress}
${data.employeeEmail}

${data.employerName}
${data.employerAddress}

RE: FORMAL DEMAND FOR PAYMENT OF UNPAID WAGES UNDER THE FAIR LABOR STANDARDS ACT (FLSA) AND ${data.state.toUpperCase()} STATE LAW

Dear ${data.employerName}:

I am writing to formally demand payment of unpaid wages owed to me in connection with my employment as ${data.jobTitle} from ${data.startDate} through ${data.endDate}.

STATEMENT OF FACTS

During my employment, I regularly worked approximately ${data.weeklyHoursWorked} hours per week but was only compensated for ${data.weeklyHoursPaid} hours per week. This systematic underpayment resulted in the following violations:

WAGES OWED

Regular Wages Owed:          $${data.regularOwed.toFixed(2)}
Overtime Wages Owed (1.5x):  $${data.overtimeOwed.toFixed(2)}
Total Back Wages:             $${data.totalOwed.toFixed(2)}
FLSA Liquidated Damages:      $${data.liquidatedDamages.toFixed(2)}
TOTAL AMOUNT DUE:             $${data.totalWithDamages.toFixed(2)}

LEGAL BASIS FOR THIS CLAIM

1. FAIR LABOR STANDARDS ACT (29 U.S.C. § 201 et seq.)
   - Section 206 requires payment of minimum wage for all hours worked
   - Section 207 requires overtime pay of 1.5x the regular rate for hours over 40/week
   - Section 216(b) provides for liquidated damages equal to unpaid wages
   - Section 255 provides a 3-year statute of limitations for willful violations

2. ${data.state.toUpperCase()} STATE WAGE LAW
   Your conduct also violates applicable ${data.state} state wage and hour laws, which may provide additional remedies including enhanced penalties, attorney's fees, and civil money penalties.

3. RETALIATION PROHIBITION
   Under 29 U.S.C. § 215(a)(3) and applicable state law, any adverse action against me for asserting these rights constitutes unlawful retaliation.

DEMAND

I hereby demand full payment of $${data.totalWithDamages.toFixed(2)} representing all unpaid wages and liquidated damages within FOURTEEN (14) DAYS of the date of this letter.

If payment is not received within 14 days, I will immediately:
1. File a complaint with the U.S. Department of Labor, Wage and Hour Division
2. File a complaint with the ${data.state} state wage enforcement agency
3. Consult with private legal counsel regarding a civil lawsuit
4. File a claim in court seeking unpaid wages, liquidated damages, attorney's fees, and costs

Please be advised that the statute of limitations for FLSA claims is extended to THREE (3) YEARS for willful violations, and courts regularly find willfulness when employers have continuing practices of non-compliance.

This letter constitutes a formal demand and may be introduced as evidence in subsequent legal proceedings.

Sincerely,

${data.employeeName}
${data.employeeEmail}

cc: File`;
}

export function generateDOLComplaintTemplate(data: LetterData): string {
  const today = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });

  return `U.S. DEPARTMENT OF LABOR
WAGE AND HOUR DIVISION
COMPLAINT FORM (WH-3) — CONTENT TEMPLATE

Date: ${today}

SECTION 1: COMPLAINANT INFORMATION
Name: ${data.employeeName}
Address: ${data.employeeAddress}
Email: ${data.employeeEmail}
Phone: [YOUR PHONE NUMBER]

SECTION 2: EMPLOYER INFORMATION
Business Name: ${data.employerName}
Business Address: ${data.employerAddress}
Type of Business: [DESCRIBE YOUR EMPLOYER'S BUSINESS]
Approximate Number of Employees: [NUMBER]

SECTION 3: YOUR EMPLOYMENT
Job Title: ${data.jobTitle}
Employment Period: ${data.startDate} to ${data.endDate}
Regular Hourly Rate: $${data.hourlyRate.toFixed(2)}
Typical Hours Worked Per Week: ${data.weeklyHoursWorked} hours
Hours Actually Paid Per Week: ${data.weeklyHoursPaid} hours

SECTION 4: DESCRIPTION OF VIOLATION

I was employed by ${data.employerName} as a ${data.jobTitle} from ${data.startDate} through ${data.endDate}. During this period, I regularly worked approximately ${data.weeklyHoursWorked} hours per week but was only compensated for ${data.weeklyHoursPaid} hours per week.

Violations:
[ ] Minimum Wage (29 U.S.C. § 206)
[X] Overtime Pay (29 U.S.C. § 207) — failed to pay 1.5x rate for hours over 40/week
[ ] Child Labor Provisions
[X] Record-Keeping Violations (29 C.F.R. Part 516)
[ ] Other: _______________

SECTION 5: AMOUNTS OWED
Regular Wages Owed: $${data.regularOwed.toFixed(2)}
Overtime Wages Owed: $${data.overtimeOwed.toFixed(2)}
Total Back Wages: $${data.totalOwed.toFixed(2)}
(Liquidated damages are assessed separately by WHD)

SECTION 6: WITNESSES
[List any coworkers who witnessed the violations or who were similarly underpaid]
Name: _______________  Contact: _______________
Name: _______________  Contact: _______________

SECTION 7: DOCUMENTS AVAILABLE
[ ] Pay stubs showing hours and pay
[ ] Time records or personal logs
[ ] Work schedules
[ ] Text/email communications about hours
[ ] Employment contract or offer letter
[ ] Other: _______________

SECTION 8: DECLARATION
I declare under penalty of perjury that the information provided is true and correct to the best of my knowledge.

Signature: _____________________ Date: ${today}
${data.employeeName}

HOW TO SUBMIT THIS COMPLAINT:
1. Online: www.dol.gov/agencies/whd/contact/complaints
2. By phone: 1-866-4-US-WAGE (1-866-487-9243)
3. In person: Find your local WHD office at www.dol.gov/agencies/whd/contact
4. By mail: Send to your regional WHD office

IMPORTANT: The WHD investigates complaints confidentially and will not reveal your identity to your employer without your consent. Retaliation for filing a complaint is illegal under 29 U.S.C. § 215(a)(3).`;
}

export function generateStateAgencyComplaintTemplate(data: LetterData): string {
  const today = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });

  return `STATE WAGE CLAIM — ${data.state.toUpperCase()}
Date: ${today}

TO: [${data.state} State Wage Enforcement Agency — see laws page for your state's agency]

FROM: ${data.employeeName}
      ${data.employeeAddress}
      ${data.employeeEmail}

RE: Wage Claim Against ${data.employerName}

EMPLOYER INFORMATION:
Business Name: ${data.employerName}
Business Address: ${data.employerAddress}
Industry/Type of Business: [DESCRIBE]

CLAIMANT'S EMPLOYMENT:
Position: ${data.jobTitle}
Employment Dates: ${data.startDate} to ${data.endDate}
Hourly Rate of Pay: $${data.hourlyRate.toFixed(2)}/hour
Scheduled/Actual Hours: ${data.weeklyHoursWorked} hours/week
Hours Paid: ${data.weeklyHoursPaid} hours/week

NATURE OF CLAIM:

1. UNPAID WAGES
   I worked ${data.weeklyHoursWorked} hours per week but was only paid for ${data.weeklyHoursPaid} hours per week during my employment from ${data.startDate} through ${data.endDate}.

   Unpaid regular wages: $${data.regularOwed.toFixed(2)}

2. UNPAID OVERTIME
   I worked more than 40 hours per week and was not paid the required overtime premium of 1.5 times my regular rate of pay for hours in excess of 40 per week.

   Unpaid overtime wages: $${data.overtimeOwed.toFixed(2)}

3. TOTAL CLAIMED
   Total unpaid wages: $${data.totalOwed.toFixed(2)}
   (Plus any state penalties and interest as allowed by ${data.state} law)

SUPPORTING DOCUMENTATION (attached):
[ ] Pay stubs
[ ] Personal time records
[ ] Work schedules
[ ] Communications with employer
[ ] Employment agreement
[ ] Other: _______________

STATEMENT OF FACTS:
[Describe in your own words exactly what happened — when you worked, what you were told about your pay, any conversations you had with your employer about wages, etc.]

I declare under penalty of perjury under the laws of the State of ${data.state} that the foregoing is true and correct.

Signature: _____________________ Date: ${today}
${data.employeeName}

NEXT STEPS:
1. Research your specific state agency filing requirements at the agency URL listed on our laws page
2. Many states have fillable PDF claim forms available on their website
3. Filing deadlines (statutes of limitations) vary by state — file as soon as possible
4. Consider consulting with an employment attorney — many work on contingency for wage claims
5. You can file with BOTH your state agency AND the federal DOL simultaneously`;
}
