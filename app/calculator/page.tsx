'use client'

import { useState } from 'react'
import { calculateWages, formatCurrency } from '@/lib/flsa-calculator'
import Link from 'next/link'

export default function CalculatorPage() {
  const [form, setForm] = useState({
    hourlyRate: '',
    weeklyHoursWorked: '',
    weeklyHoursPaid: '',
    weeks: '',
  })
  const [result, setResult] = useState<ReturnType<typeof calculateWages> | null>(null)
  const [error, setError] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    const hourlyRate = parseFloat(form.hourlyRate)
    const weeklyHoursWorked = parseFloat(form.weeklyHoursWorked)
    const weeklyHoursPaid = parseFloat(form.weeklyHoursPaid)
    const weeks = parseFloat(form.weeks)

    if (isNaN(hourlyRate) || hourlyRate <= 0) { setError('Please enter a valid hourly rate'); return }
    if (isNaN(weeklyHoursWorked) || weeklyHoursWorked <= 0) { setError('Please enter valid hours worked'); return }
    if (isNaN(weeklyHoursPaid) || weeklyHoursPaid < 0) { setError('Please enter valid hours paid'); return }
    if (weeklyHoursPaid > weeklyHoursWorked) { setError('Hours paid cannot exceed hours worked'); return }
    if (isNaN(weeks) || weeks <= 0) { setError('Please enter a valid number of weeks'); return }

    const calculation = calculateWages({ hourlyRate, weeklyHoursWorked, weeklyHoursPaid, weeks })
    setResult(calculation)
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <div className="inline-block bg-green-100 text-green-700 text-sm font-bold px-4 py-2 rounded-full mb-4">100% FREE</div>
          <h1 className="text-4xl font-extrabold text-[#1e3a5f] mb-4">FLSA Wage Calculator</h1>
          <p className="text-gray-600 max-w-xl mx-auto">
            Calculate your unpaid regular wages, overtime, and the total amount you&apos;re owed including FLSA liquidated damages (which doubles what your employer owes).
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Form */}
          <div className="bg-white rounded-xl shadow-md p-8">
            <h2 className="text-xl font-bold text-[#1e3a5f] mb-6">Enter Your Work Details</h2>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Hourly Rate ($/hr)
                </label>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  placeholder="e.g. 15.00"
                  value={form.hourlyRate}
                  onChange={e => setForm(f => ({ ...f, hourlyRate: e.target.value }))}
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#1e3a5f]"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Actual Hours Worked Per Week
                </label>
                <input
                  type="number"
                  step="0.5"
                  min="0"
                  placeholder="e.g. 50"
                  value={form.weeklyHoursWorked}
                  onChange={e => setForm(f => ({ ...f, weeklyHoursWorked: e.target.value }))}
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#1e3a5f]"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Hours You Were Actually Paid For Per Week
                </label>
                <input
                  type="number"
                  step="0.5"
                  min="0"
                  placeholder="e.g. 40"
                  value={form.weeklyHoursPaid}
                  onChange={e => setForm(f => ({ ...f, weeklyHoursPaid: e.target.value }))}
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#1e3a5f]"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Number of Weeks This Occurred
                </label>
                <input
                  type="number"
                  step="1"
                  min="1"
                  placeholder="e.g. 52"
                  value={form.weeks}
                  onChange={e => setForm(f => ({ ...f, weeks: e.target.value }))}
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#1e3a5f]"
                />
              </div>
              {error && (
                <div className="bg-red-50 text-red-600 text-sm p-3 rounded-lg">{error}</div>
              )}
              <button
                type="submit"
                className="w-full bg-[#1e3a5f] text-white py-4 rounded-lg font-bold text-lg hover:bg-blue-900 transition-colors"
              >
                Calculate What I&apos;m Owed
              </button>
            </form>

            <div className="mt-6 p-4 bg-blue-50 rounded-lg">
              <p className="text-xs text-gray-600">
                <strong>How this works:</strong> FLSA requires 1.5x pay for hours over 40/week. Employers who underpay owe the back wages PLUS equal liquidated damages under 29 U.S.C. § 216(b). This calculator uses federal law — your state may provide additional remedies.
              </p>
            </div>
          </div>

          {/* Results */}
          <div>
            {result ? (
              <div className="space-y-4">
                {/* Total highlight */}
                <div className="bg-[#1e3a5f] text-white rounded-xl p-6 text-center">
                  <div className="text-sm uppercase tracking-wide text-gray-300 mb-2">Total Amount Your Employer Owes You</div>
                  <div className="text-5xl font-extrabold text-[#f59e0b] mb-2">
                    {formatCurrency(result.totalWithDamages)}
                  </div>
                  <div className="text-sm text-gray-300">Including FLSA liquidated damages (2x back wages)</div>
                </div>

                {/* Breakdown */}
                <div className="bg-white rounded-xl shadow-md p-6">
                  <h3 className="font-bold text-[#1e3a5f] mb-4">Detailed Breakdown</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center py-2 border-b">
                      <span className="text-gray-600">Unpaid Regular Wages</span>
                      <span className="font-semibold">{formatCurrency(result.regularOwed)}</span>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b">
                      <span className="text-gray-600">Unpaid Overtime (1.5x rate)</span>
                      <span className="font-semibold">{formatCurrency(result.overtimeOwed)}</span>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b font-semibold">
                      <span>Total Back Wages</span>
                      <span>{formatCurrency(result.totalBackWages)}</span>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b text-amber-600">
                      <span>FLSA Liquidated Damages (2x)</span>
                      <span className="font-semibold">{formatCurrency(result.liquidatedDamages)}</span>
                    </div>
                    <div className="flex justify-between items-center py-3 bg-[#1e3a5f] text-white rounded-lg px-4 font-bold text-lg">
                      <span>TOTAL OWED</span>
                      <span className="text-[#f59e0b]">{formatCurrency(result.totalWithDamages)}</span>
                    </div>
                  </div>
                </div>

                {/* Overtime info */}
                {result.overtimeHoursPerWeek > 0 && (
                  <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
                    <p className="text-sm text-amber-800">
                      <strong>Overtime Violation:</strong> You worked {result.overtimeHoursPerWeek} hours of overtime per week.
                      Your employer owes 1.5x your regular rate ({formatCurrency(result.weeklyOvertimeOwed)}/week) for these hours.
                    </p>
                  </div>
                )}

                {/* SOL */}
                <div className="bg-white rounded-xl shadow-md p-6">
                  <h3 className="font-bold text-[#1e3a5f] mb-3">Statute of Limitations</h3>
                  <p className="text-sm text-gray-600 mb-3">
                    FLSA has a 2-year SOL (3 years for willful violations). Violations must have occurred after:
                  </p>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Standard (2 years):</span>
                      <span className="font-semibold">{result.statuteOfLimitations.standard.toLocaleDateString()}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Willful violation (3 years):</span>
                      <span className="font-semibold">{result.statuteOfLimitations.willful.toLocaleDateString()}</span>
                    </div>
                  </div>
                  <p className="text-xs text-red-600 mt-3 font-semibold">Act quickly — the clock is ticking on your claim.</p>
                </div>

                {/* CTA */}
                <div className="bg-[#f59e0b] rounded-xl p-6 text-center">
                  <h3 className="font-bold text-[#1e3a5f] text-lg mb-2">Ready to Take Action?</h3>
                  <p className="text-[#1e3a5f] text-sm mb-4">
                    Get a professional demand letter sent to your employer, plus DOL and state complaint templates — for just $12.99.
                  </p>
                  <Link href="/letters" className="inline-block bg-[#1e3a5f] text-white px-8 py-3 rounded-lg font-bold hover:bg-blue-900 transition-colors">
                    Get Demand Letters →
                  </Link>
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-xl shadow-md p-8 h-full flex flex-col justify-center items-center text-center">
                <div className="text-6xl mb-4">💰</div>
                <h3 className="text-xl font-bold text-[#1e3a5f] mb-3">Enter Your Details</h3>
                <p className="text-gray-500">Fill in the form to calculate exactly what your employer owes you under the FLSA.</p>
                <div className="mt-8 space-y-3 text-left w-full">
                  <div className="flex items-center gap-3 text-sm text-gray-600">
                    <span className="w-2 h-2 bg-[#f59e0b] rounded-full flex-shrink-0"></span>
                    <span>Regular unpaid wages calculated</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-gray-600">
                    <span className="w-2 h-2 bg-[#f59e0b] rounded-full flex-shrink-0"></span>
                    <span>Overtime premium (1.5x) included</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-gray-600">
                    <span className="w-2 h-2 bg-[#f59e0b] rounded-full flex-shrink-0"></span>
                    <span>FLSA liquidated damages (doubles total)</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-gray-600">
                    <span className="w-2 h-2 bg-[#f59e0b] rounded-full flex-shrink-0"></span>
                    <span>Filing deadline calculated</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
