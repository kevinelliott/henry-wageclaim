export interface StateWageData {
  state: string;
  abbreviation: string;
  minimumWage: number;
  minimumWageNote?: string;
  overtimeRules: string;
  dailyOvertime?: boolean;
  dailyOvertimeThreshold?: number;
  mealBreak?: string;
  restBreak?: string;
  finalPaycheckDeadline: string;
  statOfLimitations: number; // years
  solNote?: string;
  agencyName: string;
  agencyUrl: string;
  keyStatute: string;
  penalties: string;
  tipCreditAllowed: boolean;
  tipCreditAmount?: number;
  specialRules?: string;
}

export const STATE_WAGE_DATA: Record<string, StateWageData> = {
  AL: {
    state: "Alabama", abbreviation: "AL", minimumWage: 7.25,
    minimumWageNote: "Federal minimum applies",
    overtimeRules: "Federal FLSA only", dailyOvertime: false,
    finalPaycheckDeadline: "Next regular payday",
    statOfLimitations: 2, solNote: "Federal FLSA 2yr; 3yr if willful",
    agencyName: "Alabama Department of Labor",
    agencyUrl: "https://labor.alabama.gov",
    keyStatute: "FLSA (federal)", penalties: "2x liquidated damages under FLSA",
    tipCreditAllowed: true, tipCreditAmount: 5.12
  },
  AK: {
    state: "Alaska", abbreviation: "AK", minimumWage: 11.73,
    overtimeRules: "Daily OT after 8hrs AND weekly OT after 40hrs", dailyOvertime: true, dailyOvertimeThreshold: 8,
    mealBreak: "30 min after 5 hours (for minors)", restBreak: "Reasonable breaks required",
    finalPaycheckDeadline: "Next regular payday or 3 days if employee quits",
    statOfLimitations: 2, agencyName: "Alaska Department of Labor and Workforce Development",
    agencyUrl: "https://labor.alaska.gov",
    keyStatute: "AS 23.10.060", penalties: "2x wages + attorney fees",
    tipCreditAllowed: false
  },
  AZ: {
    state: "Arizona", abbreviation: "AZ", minimumWage: 14.70,
    overtimeRules: "Federal FLSA only (40hr weekly)", dailyOvertime: false,
    finalPaycheckDeadline: "Next regular payday or within 7 business days",
    statOfLimitations: 1, agencyName: "Industrial Commission of Arizona",
    agencyUrl: "https://www.azica.gov",
    keyStatute: "ARS §23-364", penalties: "Back wages + interest; civil penalties for employers",
    tipCreditAllowed: false, specialRules: "Minimum wage indexed to inflation annually"
  },
  AR: {
    state: "Arkansas", abbreviation: "AR", minimumWage: 11.00,
    overtimeRules: "Federal FLSA only", dailyOvertime: false,
    finalPaycheckDeadline: "Next regular payday",
    statOfLimitations: 3, agencyName: "Arkansas Department of Labor and Licensing",
    agencyUrl: "https://www.labor.arkansas.gov",
    keyStatute: "Ark. Code §11-4-210", penalties: "Back wages + civil penalties",
    tipCreditAllowed: true, tipCreditAmount: 3.62
  },
  CA: {
    state: "California", abbreviation: "CA", minimumWage: 16.50,
    minimumWageNote: "Some cities higher (SF $18.67, LA $17.28)",
    overtimeRules: "Daily OT after 8hrs (1.5x), double time after 12hrs; weekly OT after 40hrs; 7th day = OT",
    dailyOvertime: true, dailyOvertimeThreshold: 8,
    mealBreak: "30 min unpaid after 5 hours; 2nd meal after 10 hours", restBreak: "10 min paid per 4 hours worked",
    finalPaycheckDeadline: "Immediately upon termination; 72 hours if voluntary quit",
    statOfLimitations: 3, solNote: "3 years under CA Labor Code; 4 years for UCL claims",
    agencyName: "California Labor Commissioner's Office (DLSE)",
    agencyUrl: "https://www.dir.ca.gov/dlse/",
    keyStatute: "CA Labor Code §510 (OT), §226.7 (breaks), §203 (final pay penalties)",
    penalties: "LC §203: up to 30 days wages for late final pay; $50-$100/day meal break premium; PAGA penalties",
    tipCreditAllowed: false,
    specialRules: "No tip credit allowed. PAGA allows workers to sue on behalf of state. IWC Wage Orders govern industry-specific rules."
  },
  CO: {
    state: "Colorado", abbreviation: "CO", minimumWage: 14.81,
    overtimeRules: "Weekly OT after 40hrs AND daily OT after 12hrs; 12-hour workday OT",
    dailyOvertime: true, dailyOvertimeThreshold: 12,
    mealBreak: "30 min unpaid after 5 hours", restBreak: "10 min paid per 4 hours",
    finalPaycheckDeadline: "Immediately if terminated; next payday if quit",
    statOfLimitations: 3, agencyName: "Colorado Department of Labor and Employment (CDLE)",
    agencyUrl: "https://cdle.colorado.gov",
    keyStatute: "COMPS Order #39; C.R.S. §8-6-118",
    penalties: "Back wages + 125% penalty + attorney fees under CWCA",
    tipCreditAllowed: true, tipCreditAmount: 3.02,
    specialRules: "COMPS Order covers most employees. Ag workers have special rules."
  },
  CT: {
    state: "Connecticut", abbreviation: "CT", minimumWage: 16.35,
    overtimeRules: "Federal FLSA only (40hr weekly)", dailyOvertime: false,
    mealBreak: "30 min after 7.5 continuous hours", restBreak: "None required by law",
    finalPaycheckDeadline: "Next regular payday",
    statOfLimitations: 2, agencyName: "Connecticut Department of Labor",
    agencyUrl: "https://www.ctdol.state.ct.us",
    keyStatute: "CGS §31-72", penalties: "2x wages + attorney fees",
    tipCreditAllowed: true, tipCreditAmount: 6.38
  },
  DE: {
    state: "Delaware", abbreviation: "DE", minimumWage: 13.25,
    overtimeRules: "Federal FLSA only", dailyOvertime: false,
    finalPaycheckDeadline: "Next regular payday",
    statOfLimitations: 3, agencyName: "Delaware Department of Labor",
    agencyUrl: "https://dol.delaware.gov",
    keyStatute: "19 Del. C. §902", penalties: "Back wages + liquidated damages",
    tipCreditAllowed: true, tipCreditAmount: 6.02
  },
  DC: {
    state: "District of Columbia", abbreviation: "DC", minimumWage: 17.50,
    overtimeRules: "Federal FLSA only", dailyOvertime: false,
    mealBreak: "30 min after 6 hours (non-exempt)", restBreak: "None required",
    finalPaycheckDeadline: "Next payday or within 7 days",
    statOfLimitations: 3, agencyName: "DC Office of Wage-Hour",
    agencyUrl: "https://does.dc.gov/service/office-wage-hour-compliance",
    keyStatute: "DC Code §32-1012", penalties: "3x wages + attorney fees under DC WAGE Act",
    tipCreditAllowed: false, specialRules: "Initiative 77 eliminated tip credit (upheld)"
  },
  FL: {
    state: "Florida", abbreviation: "FL", minimumWage: 13.00,
    minimumWageNote: "Increases $1/year until $15; indexed after 2026",
    overtimeRules: "Federal FLSA only (no state OT law)", dailyOvertime: false,
    finalPaycheckDeadline: "Next regular payday",
    statOfLimitations: 5, solNote: "5 years under Florida statute; FLSA 2-3 years also applies",
    agencyName: "Florida Department of Economic Opportunity / Attorney General",
    agencyUrl: "https://floridajobs.org",
    keyStatute: "Art. X §24 FL Constitution; F.S. §448.110",
    penalties: "Back wages + damages; AG can pursue civil penalties",
    tipCreditAllowed: true, tipCreditAmount: 3.02
  },
  GA: {
    state: "Georgia", abbreviation: "GA", minimumWage: 7.25,
    minimumWageNote: "State law is $5.15 but federal $7.25 applies to covered employers",
    overtimeRules: "Federal FLSA only", dailyOvertime: false,
    finalPaycheckDeadline: "Next regular payday",
    statOfLimitations: 2, agencyName: "Georgia Department of Labor",
    agencyUrl: "https://dol.georgia.gov",
    keyStatute: "FLSA (federal); O.C.G.A. §34-4-6",
    penalties: "2x liquidated damages under FLSA",
    tipCreditAllowed: true, tipCreditAmount: 5.12
  },
  HI: {
    state: "Hawaii", abbreviation: "HI", minimumWage: 14.00,
    overtimeRules: "Federal FLSA only", dailyOvertime: false,
    mealBreak: "30 min after 5 hours", restBreak: "None required",
    finalPaycheckDeadline: "Next regular payday or immediately if terminated",
    statOfLimitations: 6, agencyName: "Hawaii Labor and Industrial Relations",
    agencyUrl: "https://labor.hawaii.gov",
    keyStatute: "HRS §387-3", penalties: "Back wages + 10% damages; criminal penalties possible",
    tipCreditAllowed: true, tipCreditAmount: 0.75
  },
  ID: {
    state: "Idaho", abbreviation: "ID", minimumWage: 7.25,
    overtimeRules: "Federal FLSA only", dailyOvertime: false,
    finalPaycheckDeadline: "Next regular payday",
    statOfLimitations: 5, agencyName: "Idaho Department of Labor",
    agencyUrl: "https://labor.idaho.gov",
    keyStatute: "Idaho Code §44-1502", penalties: "Back wages + civil penalties",
    tipCreditAllowed: true, tipCreditAmount: 3.90
  },
  IL: {
    state: "Illinois", abbreviation: "IL", minimumWage: 14.00,
    minimumWageNote: "Increases to $15 by 2025",
    overtimeRules: "Federal FLSA only (40hr weekly)", dailyOvertime: false,
    mealBreak: "20 min after 7.5 hours for workers under 16; no requirement for adults",
    finalPaycheckDeadline: "Next regular payday",
    statOfLimitations: 3, agencyName: "Illinois Department of Labor",
    agencyUrl: "https://labor.illinois.gov",
    keyStatute: "820 ILCS 105 (IMWL); 820 ILCS 115 (IWPCA)",
    penalties: "2x underpaid wages + attorney fees; civil penalties up to $500/violation",
    tipCreditAllowed: true, tipCreditAmount: 2.30,
    specialRules: "IWPCA applies even to exempt employees for earned wages"
  },
  IN: {
    state: "Indiana", abbreviation: "IN", minimumWage: 7.25,
    overtimeRules: "Federal FLSA only", dailyOvertime: false,
    finalPaycheckDeadline: "Next regular payday",
    statOfLimitations: 2, agencyName: "Indiana Department of Labor",
    agencyUrl: "https://www.in.gov/dol",
    keyStatute: "IC 22-2-2", penalties: "Back wages + liquidated damages",
    tipCreditAllowed: true, tipCreditAmount: 5.12
  },
  IA: {
    state: "Iowa", abbreviation: "IA", minimumWage: 7.25,
    overtimeRules: "Federal FLSA only", dailyOvertime: false,
    finalPaycheckDeadline: "Next regular payday",
    statOfLimitations: 2, agencyName: "Iowa Division of Labor",
    agencyUrl: "https://www.iowadivisionoflabor.gov",
    keyStatute: "Iowa Code §91A.2", penalties: "Back wages + liquidated damages",
    tipCreditAllowed: true, tipCreditAmount: 5.12
  },
  KS: {
    state: "Kansas", abbreviation: "KS", minimumWage: 7.25,
    overtimeRules: "Federal FLSA only", dailyOvertime: false,
    finalPaycheckDeadline: "Next regular payday",
    statOfLimitations: 3, agencyName: "Kansas Department of Labor",
    agencyUrl: "https://www.dol.ks.gov",
    keyStatute: "K.S.A. 44-1202", penalties: "Back wages + civil penalties",
    tipCreditAllowed: true, tipCreditAmount: 5.12
  },
  KY: {
    state: "Kentucky", abbreviation: "KY", minimumWage: 7.25,
    overtimeRules: "Federal FLSA only", dailyOvertime: false,
    mealBreak: "Reasonable lunch period (typically 30 min)",
    finalPaycheckDeadline: "Next regular payday",
    statOfLimitations: 5, agencyName: "Kentucky Labor Cabinet",
    agencyUrl: "https://labor.ky.gov",
    keyStatute: "KRS §337.385", penalties: "Back wages + equal amount as liquidated damages",
    tipCreditAllowed: true, tipCreditAmount: 5.12
  },
  LA: {
    state: "Louisiana", abbreviation: "LA", minimumWage: 7.25,
    minimumWageNote: "No state minimum wage law; federal applies",
    overtimeRules: "Federal FLSA only", dailyOvertime: false,
    finalPaycheckDeadline: "Next regular payday or within 15 days",
    statOfLimitations: 3, agencyName: "Louisiana Workforce Commission",
    agencyUrl: "https://www.laworks.net",
    keyStatute: "R.S. 23:631", penalties: "Back wages + 90-day penalty wages",
    tipCreditAllowed: true, tipCreditAmount: 5.12
  },
  ME: {
    state: "Maine", abbreviation: "ME", minimumWage: 14.65,
    overtimeRules: "Federal FLSA only", dailyOvertime: false,
    mealBreak: "30 min after 6 hours", restBreak: "None required",
    finalPaycheckDeadline: "Next regular payday",
    statOfLimitations: 3, agencyName: "Maine Department of Labor",
    agencyUrl: "https://www.maine.gov/labor",
    keyStatute: "26 M.R.S.A. §664", penalties: "Back wages + 100% liquidated damages",
    tipCreditAllowed: true, tipCreditAmount: 6.90
  },
  MD: {
    state: "Maryland", abbreviation: "MD", minimumWage: 15.00,
    overtimeRules: "Federal FLSA only", dailyOvertime: false,
    finalPaycheckDeadline: "Next regular payday",
    statOfLimitations: 3, agencyName: "Maryland Department of Labor",
    agencyUrl: "https://www.dllr.state.md.us",
    keyStatute: "Md. Code, Lab. & Empl. §3-427",
    penalties: "Back wages + treble damages + attorney fees",
    tipCreditAllowed: true, tipCreditAmount: 3.63
  },
  MA: {
    state: "Massachusetts", abbreviation: "MA", minimumWage: 15.00,
    overtimeRules: "Federal FLSA only; Sunday/holiday premium (1.5x) for retail",
    dailyOvertime: false,
    mealBreak: "30 min after 6 hours", restBreak: "None required",
    finalPaycheckDeadline: "Day of termination; next payday if quit",
    statOfLimitations: 3, agencyName: "Massachusetts Attorney General's Office, Fair Labor Division",
    agencyUrl: "https://www.mass.gov/attorney-general",
    keyStatute: "MGL c.149 §148 (Wage Act); MGL c.151 §1A (OT)",
    penalties: "3x treble damages + attorney fees under MA Wage Act; criminal penalties possible",
    tipCreditAllowed: true, tipCreditAmount: 6.75,
    specialRules: "Massachusetts Wage Act has strict protections. Sunday premium for some workers."
  },
  MI: {
    state: "Michigan", abbreviation: "MI", minimumWage: 10.33,
    overtimeRules: "Federal FLSA only", dailyOvertime: false,
    finalPaycheckDeadline: "Next regular payday",
    statOfLimitations: 3, agencyName: "Michigan Department of Labor and Economic Opportunity",
    agencyUrl: "https://www.michigan.gov/leo",
    keyStatute: "MCL §408.382", penalties: "Back wages + 10% additional damages",
    tipCreditAllowed: true, tipCreditAmount: 3.84
  },
  MN: {
    state: "Minnesota", abbreviation: "MN", minimumWage: 10.85,
    minimumWageNote: "Large employers: $10.85; Minneapolis $15.57; St. Paul $15.19",
    overtimeRules: "Federal FLSA only", dailyOvertime: false,
    mealBreak: "Sufficient time to eat (on-duty or off-duty)", restBreak: "Adequate rest break each 4 hours",
    finalPaycheckDeadline: "Next payday; if terminated next payday within 24 hours of demand",
    statOfLimitations: 3, agencyName: "Minnesota Department of Labor and Industry",
    agencyUrl: "https://www.dli.mn.gov",
    keyStatute: "Minn. Stat. §177.24", penalties: "Back wages + equal liquidated damages + attorney fees",
    tipCreditAllowed: false
  },
  MS: {
    state: "Mississippi", abbreviation: "MS", minimumWage: 7.25,
    minimumWageNote: "No state minimum wage; federal applies",
    overtimeRules: "Federal FLSA only", dailyOvertime: false,
    finalPaycheckDeadline: "Next regular payday",
    statOfLimitations: 3, agencyName: "Mississippi Department of Employment Security",
    agencyUrl: "https://www.mdes.ms.gov",
    keyStatute: "FLSA (federal)", penalties: "2x liquidated damages under FLSA",
    tipCreditAllowed: true, tipCreditAmount: 5.12
  },
  MO: {
    state: "Missouri", abbreviation: "MO", minimumWage: 12.30,
    overtimeRules: "Federal FLSA only", dailyOvertime: false,
    finalPaycheckDeadline: "Next regular payday",
    statOfLimitations: 2, agencyName: "Missouri Department of Labor",
    agencyUrl: "https://labor.mo.gov",
    keyStatute: "RSMo §290.527", penalties: "Back wages + civil penalties",
    tipCreditAllowed: true, tipCreditAmount: 6.22
  },
  MT: {
    state: "Montana", abbreviation: "MT", minimumWage: 10.30,
    overtimeRules: "Federal FLSA only", dailyOvertime: false,
    finalPaycheckDeadline: "Next regular payday (within 24hrs if terminated)",
    statOfLimitations: 5, agencyName: "Montana Department of Labor and Industry",
    agencyUrl: "https://dli.mt.gov",
    keyStatute: "MCA §39-3-104", penalties: "Back wages + civil penalties",
    tipCreditAllowed: false
  },
  NE: {
    state: "Nebraska", abbreviation: "NE", minimumWage: 12.00,
    overtimeRules: "Federal FLSA only", dailyOvertime: false,
    finalPaycheckDeadline: "Next regular payday",
    statOfLimitations: 3, agencyName: "Nebraska Department of Labor",
    agencyUrl: "https://dol.nebraska.gov",
    keyStatute: "Neb. Rev. Stat. §48-1204", penalties: "Back wages + civil penalties",
    tipCreditAllowed: true, tipCreditAmount: 6.00
  },
  NV: {
    state: "Nevada", abbreviation: "NV", minimumWage: 12.00,
    minimumWageNote: "$12.00 for all employers (2024)",
    overtimeRules: "Daily OT after 8hrs if paid less than 1.5x min wage; weekly OT after 40hrs",
    dailyOvertime: true, dailyOvertimeThreshold: 8,
    mealBreak: "30 min after 8 hours", restBreak: "10 min per 4 hours",
    finalPaycheckDeadline: "Immediately (within 24 hours) for termination; next payday for quit",
    statOfLimitations: 2, agencyName: "Nevada Office of the Labor Commissioner",
    agencyUrl: "https://labor.nv.gov",
    keyStatute: "NRS §608.018", penalties: "Back wages + equal liquidated damages",
    tipCreditAllowed: false
  },
  NH: {
    state: "New Hampshire", abbreviation: "NH", minimumWage: 7.25,
    minimumWageNote: "State minimum is $7.25; federal applies",
    overtimeRules: "Federal FLSA only", dailyOvertime: false,
    finalPaycheckDeadline: "Next regular payday",
    statOfLimitations: 3, agencyName: "New Hampshire Department of Labor",
    agencyUrl: "https://www.labor.nh.gov",
    keyStatute: "RSA 275:43", penalties: "Back wages + 10% dam + attorney fees",
    tipCreditAllowed: true, tipCreditAmount: 3.09
  },
  NJ: {
    state: "New Jersey", abbreviation: "NJ", minimumWage: 15.49,
    overtimeRules: "Federal FLSA only", dailyOvertime: false,
    finalPaycheckDeadline: "Next regular payday",
    statOfLimitations: 6, agencyName: "New Jersey Department of Labor and Workforce Development",
    agencyUrl: "https://www.nj.gov/labor",
    keyStatute: "N.J.S.A. 34:11-56a", penalties: "Back wages + 200% liquidated damages + attorney fees (2x)",
    tipCreditAllowed: true, tipCreditAmount: 4.13,
    specialRules: "NJ Wage Theft Act: 200% liquidated damages, 6yr SOL"
  },
  NM: {
    state: "New Mexico", abbreviation: "NM", minimumWage: 12.00,
    overtimeRules: "Federal FLSA only", dailyOvertime: false,
    mealBreak: "30 min per shift (some industries)", restBreak: "None required",
    finalPaycheckDeadline: "Next regular payday",
    statOfLimitations: 3, agencyName: "New Mexico Department of Workforce Solutions",
    agencyUrl: "https://www.dws.state.nm.us",
    keyStatute: "NMSA §50-4-26", penalties: "Back wages + civil penalties",
    tipCreditAllowed: true, tipCreditAmount: 3.00
  },
  NY: {
    state: "New York", abbreviation: "NY", minimumWage: 16.00,
    minimumWageNote: "NYC/Westchester/Long Island: $16.00; Rest of state: $15.00",
    overtimeRules: "Federal FLSA only (40hr weekly); spread of hours pay (extra hr min wage if >10hr day)",
    dailyOvertime: false,
    mealBreak: "30 min lunch for shifts over 6 hours; additional meals for long shifts",
    finalPaycheckDeadline: "Next regular payday",
    statOfLimitations: 6, agencyName: "New York Department of Labor",
    agencyUrl: "https://dol.ny.gov",
    keyStatute: "NY Labor Law §663 (private right); §191 (frequency of pay); §195 (wage notices)",
    penalties: "Back wages + 100% liquidated damages + attorney fees; criminal penalties",
    tipCreditAllowed: true, tipCreditAmount: 5.00,
    specialRules: "Wage Theft Prevention Act requires written wage notices. 6yr SOL. Spread of hours: extra hr pay if shift >10hrs."
  },
  NC: {
    state: "North Carolina", abbreviation: "NC", minimumWage: 7.25,
    overtimeRules: "Federal FLSA only", dailyOvertime: false,
    finalPaycheckDeadline: "Next regular payday",
    statOfLimitations: 2, agencyName: "North Carolina Department of Labor",
    agencyUrl: "https://www.labor.nc.gov",
    keyStatute: "N.C.G.S. §95-25.22", penalties: "Back wages + equal liquidated damages",
    tipCreditAllowed: true, tipCreditAmount: 5.12
  },
  ND: {
    state: "North Dakota", abbreviation: "ND", minimumWage: 7.25,
    overtimeRules: "Federal FLSA only", dailyOvertime: false,
    finalPaycheckDeadline: "Next regular payday",
    statOfLimitations: 3, agencyName: "North Dakota Department of Labor and Human Rights",
    agencyUrl: "https://www.nd.gov/labor",
    keyStatute: "N.D.C.C. §34-14-09", penalties: "Back wages + civil penalties",
    tipCreditAllowed: true, tipCreditAmount: 5.12
  },
  OH: {
    state: "Ohio", abbreviation: "OH", minimumWage: 10.45,
    minimumWageNote: "Constitutional amendment; indexed to inflation",
    overtimeRules: "Federal FLSA only", dailyOvertime: false,
    finalPaycheckDeadline: "Next regular payday",
    statOfLimitations: 2, agencyName: "Ohio Department of Commerce, Division of Industrial Compliance",
    agencyUrl: "https://com.ohio.gov/wps/portal/gov/com/divisions-and-programs/industrial-compliance",
    keyStatute: "R.C. §4111.14", penalties: "Back wages + 2x liquidated damages",
    tipCreditAllowed: true, tipCreditAmount: 4.41
  },
  OK: {
    state: "Oklahoma", abbreviation: "OK", minimumWage: 7.25,
    overtimeRules: "Federal FLSA only", dailyOvertime: false,
    finalPaycheckDeadline: "Next regular payday",
    statOfLimitations: 3, agencyName: "Oklahoma Department of Labor",
    agencyUrl: "https://oklahoma.gov/labor.html",
    keyStatute: "40 O.S. §165.3", penalties: "Back wages + civil penalties",
    tipCreditAllowed: true, tipCreditAmount: 5.12
  },
  OR: {
    state: "Oregon", abbreviation: "OR", minimumWage: 14.70,
    minimumWageNote: "Portland metro: $15.95; nonurban counties: $13.70",
    overtimeRules: "Federal FLSA only (40hr weekly)", dailyOvertime: false,
    mealBreak: "30 min after 6 hours (unpaid); paid 10-min rest per 4hrs",
    restBreak: "10 min paid per 4 hours",
    finalPaycheckDeadline: "End of next business day if terminated; next regular payday if quit",
    statOfLimitations: 6, agencyName: "Oregon Bureau of Labor and Industries (BOLI)",
    agencyUrl: "https://www.oregon.gov/boli",
    keyStatute: "ORS §652.150; ORS §653.025",
    penalties: "Back wages + 30-day waiting time penalty (if final pay delayed); civil penalties",
    tipCreditAllowed: false
  },
  PA: {
    state: "Pennsylvania", abbreviation: "PA", minimumWage: 7.25,
    minimumWageNote: "Same as federal; Philadelphia: $15.00",
    overtimeRules: "Federal FLSA only; PA overtime for salaried workers >$875/week threshold",
    dailyOvertime: false,
    finalPaycheckDeadline: "Next regular payday",
    statOfLimitations: 3, agencyName: "Pennsylvania Department of Labor and Industry",
    agencyUrl: "https://www.dli.pa.gov",
    keyStatute: "43 P.S. §260.1 et seq. (WPCL)",
    penalties: "Back wages + 25% liquidated damages (if bad faith) + attorney fees under WPCL",
    tipCreditAllowed: true, tipCreditAmount: 2.83,
    specialRules: "WPCL applies to all promised wages including bonuses and commissions"
  },
  RI: {
    state: "Rhode Island", abbreviation: "RI", minimumWage: 14.00,
    overtimeRules: "Federal FLSA only; Sunday premium (1.5x) for some retail",
    dailyOvertime: false,
    mealBreak: "20 min after 6 hours", restBreak: "None required",
    finalPaycheckDeadline: "Next regular payday",
    statOfLimitations: 3, agencyName: "Rhode Island Department of Labor and Training",
    agencyUrl: "https://dlt.ri.gov",
    keyStatute: "R.I.G.L. §28-14-19.2", penalties: "Back wages + 2x liquidated damages",
    tipCreditAllowed: true, tipCreditAmount: 5.39
  },
  SC: {
    state: "South Carolina", abbreviation: "SC", minimumWage: 7.25,
    minimumWageNote: "No state minimum wage; federal applies",
    overtimeRules: "Federal FLSA only", dailyOvertime: false,
    finalPaycheckDeadline: "Next regular payday",
    statOfLimitations: 3, agencyName: "South Carolina Department of Labor, Licensing and Regulation",
    agencyUrl: "https://llr.sc.gov",
    keyStatute: "S.C. Code §41-10-80", penalties: "Back wages + 3x as penalty for willful violations",
    tipCreditAllowed: true, tipCreditAmount: 5.12
  },
  SD: {
    state: "South Dakota", abbreviation: "SD", minimumWage: 11.20,
    overtimeRules: "Federal FLSA only", dailyOvertime: false,
    finalPaycheckDeadline: "Next regular payday",
    statOfLimitations: 2, agencyName: "South Dakota Department of Labor and Regulation",
    agencyUrl: "https://dlr.sd.gov",
    keyStatute: "SDCL §60-11-20", penalties: "Back wages + civil penalties",
    tipCreditAllowed: true, tipCreditAmount: 4.95
  },
  TN: {
    state: "Tennessee", abbreviation: "TN", minimumWage: 7.25,
    minimumWageNote: "No state minimum wage; federal applies",
    overtimeRules: "Federal FLSA only", dailyOvertime: false,
    finalPaycheckDeadline: "Next regular payday",
    statOfLimitations: 3, agencyName: "Tennessee Department of Labor and Workforce Development",
    agencyUrl: "https://www.tn.gov/workforce",
    keyStatute: "T.C.A. §50-2-103", penalties: "Back wages + civil penalties",
    tipCreditAllowed: true, tipCreditAmount: 5.12
  },
  TX: {
    state: "Texas", abbreviation: "TX", minimumWage: 7.25,
    minimumWageNote: "Federal minimum only",
    overtimeRules: "Federal FLSA only (no state OT law)", dailyOvertime: false,
    finalPaycheckDeadline: "Within 6 days if terminated; next payday if quit",
    statOfLimitations: 2, solNote: "TX Labor Code: 180 days to file with TWC; FLSA 2-3 years",
    agencyName: "Texas Workforce Commission (TWC)",
    agencyUrl: "https://www.twc.texas.gov",
    keyStatute: "TX Labor Code §61.051",
    penalties: "Back wages; administrative penalty up to $1,000/violation",
    tipCreditAllowed: true, tipCreditAmount: 5.12
  },
  UT: {
    state: "Utah", abbreviation: "UT", minimumWage: 7.25,
    overtimeRules: "Federal FLSA only", dailyOvertime: false,
    finalPaycheckDeadline: "Next regular payday",
    statOfLimitations: 2, agencyName: "Utah Labor Commission",
    agencyUrl: "https://laborcommission.utah.gov",
    keyStatute: "Utah Code §34-28-9", penalties: "Back wages + civil penalties",
    tipCreditAllowed: true, tipCreditAmount: 5.12
  },
  VT: {
    state: "Vermont", abbreviation: "VT", minimumWage: 13.67,
    overtimeRules: "Federal FLSA only", dailyOvertime: false,
    mealBreak: "Reasonable opportunity to eat (typically 30 min)", restBreak: "Reasonable rest breaks",
    finalPaycheckDeadline: "Next regular payday",
    statOfLimitations: 6, agencyName: "Vermont Department of Labor",
    agencyUrl: "https://labor.vermont.gov",
    keyStatute: "21 V.S.A. §395", penalties: "Back wages + 2x liquidated damages",
    tipCreditAllowed: true, tipCreditAmount: 6.17
  },
  VA: {
    state: "Virginia", abbreviation: "VA", minimumWage: 12.00,
    overtimeRules: "State OT law mirrors FLSA; VA overtime rate applies",
    dailyOvertime: false,
    finalPaycheckDeadline: "Next regular payday",
    statOfLimitations: 3, agencyName: "Virginia Department of Labor and Industry",
    agencyUrl: "https://www.doli.virginia.gov",
    keyStatute: "Va. Code §40.1-29", penalties: "Back wages + liquidated damages + attorney fees",
    tipCreditAllowed: true, tipCreditAmount: 5.12,
    specialRules: "Virginia Overtime Wage Act (VOWA) enacted 2021; 3yr SOL"
  },
  WA: {
    state: "Washington", abbreviation: "WA", minimumWage: 16.66,
    minimumWageNote: "Seattle: $19.97; SeaTac: $19.71",
    overtimeRules: "Federal FLSA only (40hr weekly); agriculture: daily OT after 8hrs",
    dailyOvertime: false,
    mealBreak: "30 min after 5 hours; 2nd meal if >11 hours", restBreak: "10 min per 4 hours",
    finalPaycheckDeadline: "End of pay period if terminated; next payday if quit",
    statOfLimitations: 3, agencyName: "Washington Department of Labor and Industries (L&I)",
    agencyUrl: "https://www.lni.wa.gov",
    keyStatute: "RCW §49.52.050 (Wage Rebate Act); RCW §49.46.090",
    penalties: "2x wages + attorney fees under WRA; civil penalties $1,000+",
    tipCreditAllowed: false,
    specialRules: "Paid sick leave required. No tip credit. Predictive scheduling laws in Seattle."
  },
  WV: {
    state: "West Virginia", abbreviation: "WV", minimumWage: 8.75,
    overtimeRules: "State OT mirrors FLSA for employers with 6+ employees",
    dailyOvertime: false,
    finalPaycheckDeadline: "Next regular payday",
    statOfLimitations: 3, agencyName: "West Virginia Division of Labor",
    agencyUrl: "https://labor.wv.gov",
    keyStatute: "W.Va. Code §21-5C-1", penalties: "Back wages + liquidated damages",
    tipCreditAllowed: true, tipCreditAmount: 5.12
  },
  WI: {
    state: "Wisconsin", abbreviation: "WI", minimumWage: 7.25,
    overtimeRules: "Federal FLSA only", dailyOvertime: false,
    mealBreak: "30 min for workers under 18 after 6 hours", restBreak: "None required",
    finalPaycheckDeadline: "Next regular payday",
    statOfLimitations: 2, agencyName: "Wisconsin Department of Workforce Development",
    agencyUrl: "https://dwd.wisconsin.gov",
    keyStatute: "Wis. Stat. §109.03", penalties: "Back wages + 100% additional penalty",
    tipCreditAllowed: true, tipCreditAmount: 5.12
  },
  WY: {
    state: "Wyoming", abbreviation: "WY", minimumWage: 7.25,
    minimumWageNote: "State minimum is $5.15; federal $7.25 applies",
    overtimeRules: "Federal FLSA only", dailyOvertime: false,
    finalPaycheckDeadline: "Next regular payday",
    statOfLimitations: 8, agencyName: "Wyoming Department of Workforce Services",
    agencyUrl: "https://www.wyomingworkforce.org",
    keyStatute: "W.S. §27-4-104", penalties: "Back wages + civil penalties",
    tipCreditAllowed: true, tipCreditAmount: 5.12
  }
};

export function getStateData(abbreviation: string): StateWageData | undefined {
  return STATE_WAGE_DATA[abbreviation.toUpperCase()];
}

export function getAllStates(): StateWageData[] {
  return Object.values(STATE_WAGE_DATA).sort((a, b) => a.state.localeCompare(b.state));
}

export const FEDERAL_MINIMUM_WAGE = 7.25;
export const FLSA_SOL_STANDARD = 2; // years
export const FLSA_SOL_WILLFUL = 3; // years
