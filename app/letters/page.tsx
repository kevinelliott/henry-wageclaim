'use client'

import { useState } from 'react'
import { wageLaws } from '@/lib/wage-laws'

export default function LettersPage() {
  const [form, setForm] = useState({
    employeeName: '',
    employeeAddress: '',
    employeeEmail: '',
    employerName: '',
    employerAddress: '',
    jobTitle: '',
    startDate: '',
    endDate: '',
    hourlyRate: '',
    weeklyHoursWorked: '',
    weeklyHoursPaid: '',
    totalWeeks: '',
    state: '',
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (!form.employeeName || !form.employeeEmail || !form.employerName || !form.state) {
      setError('Please fill in all required fields')
      return
    }

    setLoading(true)
    try {
      const response = await fetch('/api/stripe/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })

      const data = await response.json()

      if (data.url) {
        window.location.href = data.url
      } else {
        setError(data.error || 'Failed to create checkout session')
      }
    } catch {
      setError('Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const setField = (field: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm(f => ({ ...f, [field]: e.target.value }))
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-6">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-extrabold text-gray-900 mb-4">Get Your Demand Letters</h1>
          <p className="text-gray-600 mb-2">
            Fill in your information below. After payment ($12.99), your 3 professional documents will be ready to view and print immediately.
          </p>
          <div className="flex flex-wrap justify-center gap-4 mt-4 text-sm">
            <div className="flex items-center gap-2">
              <span className="w-4 h-4 bg-indigo-600 rounded-full flex items-center justify-center text-xs font-bold text-white">1</span>
              <span className="text-gray-600">Employer demand letter</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-4 h-4 bg-indigo-600 rounded-full flex items-center justify-center text-xs font-bold text-white">2</span>
              <span className="text-gray-600">DOL complaint template</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-4 h-4 bg-indigo-600 rounded-full flex items-center justify-center text-xs font-bold text-white">3</span>
              <span className="text-gray-600">State agency template</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Your Information */}
            <div>
              <h2 className="text-lg font-bold text-gray-900 mb-4 pb-2 border-b border-gray-100">Your Information</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Full Name *</label>
                  <input type="text" required value={form.employeeName} onChange={setField('employeeName')}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-600" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Email Address *</label>
                  <input type="email" required value={form.employeeEmail} onChange={setField('employeeEmail')}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-600" />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Your Address</label>
                  <input type="text" value={form.employeeAddress} onChange={setField('employeeAddress')}
                    placeholder="123 Main St, City, State ZIP"
                    className="w-full border border-gray-300 rounded-lg px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-600" />
                </div>
              </div>
            </div>

            {/* Employer Information */}
            <div>
              <h2 className="text-lg font-bold text-gray-900 mb-4 pb-2 border-b border-gray-100">Employer Information</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Employer/Company Name *</label>
                  <input type="text" required value={form.employerName} onChange={setField('employerName')}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-600" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Your Job Title</label>
                  <input type="text" value={form.jobTitle} onChange={setField('jobTitle')}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-600" />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Employer Address</label>
                  <input type="text" value={form.employerAddress} onChange={setField('employerAddress')}
                    placeholder="123 Business Ave, City, State ZIP"
                    className="w-full border border-gray-300 rounded-lg px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-600" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">State *</label>
                  <select required value={form.state} onChange={setField('state')}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-600">
                    <option value="">Select state...</option>
                    {wageLaws.map(law => (
                      <option key={law.abbreviation} value={law.state}>{law.state}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Employment Details */}
            <div>
              <h2 className="text-lg font-bold text-gray-900 mb-4 pb-2 border-b border-gray-100">Employment &amp; Wage Details</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Employment Start Date</label>
                  <input type="date" value={form.startDate} onChange={setField('startDate')}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-600" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">End Date (or last underpayment date)</label>
                  <input type="date" value={form.endDate} onChange={setField('endDate')}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-600" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Hourly Rate ($/hr)</label>
                  <input type="number" step="0.01" min="0" value={form.hourlyRate} onChange={setField('hourlyRate')}
                    placeholder="e.g. 15.00"
                    className="w-full border border-gray-300 rounded-lg px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-600" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Number of Weeks</label>
                  <input type="number" min="1" value={form.totalWeeks} onChange={setField('totalWeeks')}
                    placeholder="e.g. 52"
                    className="w-full border border-gray-300 rounded-lg px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-600" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Hours Worked Per Week</label>
                  <input type="number" step="0.5" min="0" value={form.weeklyHoursWorked} onChange={setField('weeklyHoursWorked')}
                    placeholder="e.g. 50"
                    className="w-full border border-gray-300 rounded-lg px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-600" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Hours Paid Per Week</label>
                  <input type="number" step="0.5" min="0" value={form.weeklyHoursPaid} onChange={setField('weeklyHoursPaid')}
                    placeholder="e.g. 40"
                    className="w-full border border-gray-300 rounded-lg px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-600" />
                </div>
              </div>
            </div>

            {error && (
              <div className="bg-red-50 text-red-600 text-sm p-4 rounded-lg">{error}</div>
            )}

            <div className="bg-indigo-50 border border-indigo-100 rounded-lg p-4 text-sm text-gray-600">
              <strong>What happens next:</strong> After completing the $12.99 payment, your 3 documents will be generated and displayed immediately for you to view, copy, and print.
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-indigo-600 text-white py-4 rounded-lg font-bold text-lg hover:bg-indigo-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Redirecting to Checkout...' : 'Continue to Payment — $12.99 →'}
            </button>

            <p className="text-center text-xs text-gray-500">
              Secure payment powered by Stripe. Your information is encrypted.
            </p>
          </form>
        </div>
      </div>
    </div>
  )
}
