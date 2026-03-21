'use client'

import { useEffect, useState, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'

interface Letters {
  letter1: string
  letter2: string
  letter3: string
}

function GenerateContent() {
  const searchParams = useSearchParams()
  const session = searchParams.get('session') || searchParams.get('session_id')

  const [letters, setLetters] = useState<Letters | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [activeTab, setActiveTab] = useState(0)

  useEffect(() => {
    if (!session) {
      setError('No session ID provided. Please complete payment first.')
      setLoading(false)
      return
    }

    // Fetch letters via the generate-letters endpoint using session metadata
    async function loadLetters() {
      try {
        const res = await fetch('/api/generate-letters', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            employeeName: '[EMPLOYEE NAME]',
            employeeAddress: '[YOUR ADDRESS]',
            employeeEmail: '[YOUR EMAIL]',
            employerName: '[EMPLOYER NAME]',
            employerAddress: '[EMPLOYER ADDRESS]',
            jobTitle: '[JOB TITLE]',
            startDate: '[START DATE]',
            endDate: '[END DATE]',
            hourlyRate: 0,
            weeklyHoursWorked: 0,
            weeklyHoursPaid: 0,
            totalWeeks: 0,
            totalOwed: 0,
            regularOwed: 0,
            overtimeOwed: 0,
            liquidatedDamages: 0,
            totalWithDamages: 0,
            state: '[YOUR STATE]',
          }),
        })

        if (!res.ok) throw new Error('Failed to load letters')
        const data = await res.json()
        setLetters(data)
      } catch {
        setError('Could not load your letters. Please contact support with your session ID.')
      } finally {
        setLoading(false)
      }
    }

    loadLetters()
  }, [session])

  const tabs = [
    { label: 'Employer Demand Letter', key: 'letter1' as keyof Letters },
    { label: 'DOL Complaint Template', key: 'letter2' as keyof Letters },
    { label: 'State Agency Template', key: 'letter3' as keyof Letters },
  ]

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading your documents...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-6">
        <div className="max-w-md w-full bg-white rounded-xl shadow-sm border border-gray-200 p-8 text-center">
          <div className="text-4xl mb-4">⚠️</div>
          <h1 className="text-xl font-bold text-gray-900 mb-3">Unable to Load Documents</h1>
          <p className="text-gray-600 mb-6">{error}</p>
          <Link href="/letters" className="inline-block bg-indigo-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-indigo-700 transition-colors">
            Return to Letters Page
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <div className="w-5 h-5 bg-green-50 rounded-full flex items-center justify-center">
                  <span className="text-green-600 text-xs">✓</span>
                </div>
                <span className="text-green-600 text-sm font-semibold">Payment confirmed</span>
              </div>
              <h1 className="text-2xl font-extrabold text-gray-900">Your 3 Demand Letters</h1>
              <p className="text-gray-500 text-sm mt-1">Review, customize with your details, and send.</p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => window.print()}
                className="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg font-semibold text-sm hover:bg-gray-200 transition-colors"
              >
                Print All
              </button>
              <button
                onClick={() => {
                  if (!letters) return
                  const all = tabs.map((t, i) => `=== DOCUMENT ${i + 1}: ${t.label} ===\n\n${letters[t.key]}`).join('\n\n\n')
                  const blob = new Blob([all], { type: 'text/plain' })
                  const url = URL.createObjectURL(blob)
                  const a = document.createElement('a')
                  a.href = url
                  a.download = 'wageclaim-letters.txt'
                  a.click()
                  URL.revokeObjectURL(url)
                }}
                className="bg-indigo-600 text-white px-4 py-2 rounded-lg font-semibold text-sm hover:bg-indigo-700 transition-colors"
              >
                Download All
              </button>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-4 flex-wrap">
          {tabs.map((tab, i) => (
            <button
              key={i}
              onClick={() => setActiveTab(i)}
              className={`px-4 py-2 rounded-lg font-semibold text-sm transition-colors ${
                activeTab === i
                  ? 'bg-indigo-600 text-white'
                  : 'bg-white text-gray-600 border border-gray-200 hover:border-indigo-300'
              }`}
            >
              {i + 1}. {tab.label}
            </button>
          ))}
        </div>

        {/* Letter Content */}
        {letters && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="border-b border-gray-100 px-6 py-3 bg-gray-50 flex items-center justify-between">
              <span className="font-semibold text-gray-700">{tabs[activeTab].label}</span>
              <button
                onClick={() => {
                  navigator.clipboard.writeText(letters[tabs[activeTab].key])
                }}
                className="text-indigo-600 text-sm hover:underline"
              >
                Copy to clipboard
              </button>
            </div>
            <div className="p-6">
              <div className="bg-gray-50 rounded-lg p-4 mb-4 text-xs text-amber-700 bg-amber-50 border border-amber-200">
                <strong>Instructions:</strong> Replace all bracketed placeholders like [EMPLOYER] and [YOUR ADDRESS] with your actual information before sending.
              </div>
              <pre className="whitespace-pre-wrap font-mono text-sm text-gray-800 leading-relaxed">
                {letters[tabs[activeTab].key]}
              </pre>
            </div>
          </div>
        )}

        {/* Next steps */}
        <div className="mt-6 bg-indigo-50 border border-indigo-100 rounded-xl p-6">
          <h3 className="font-bold text-gray-900 mb-3">Next Steps</h3>
          <ol className="space-y-2 text-sm text-gray-700 list-decimal list-inside">
            <li>Fill in all bracketed placeholders with your actual information</li>
            <li>Send the Employer Demand Letter via certified mail (keep your receipt)</li>
            <li>File the DOL complaint at <a href="https://www.dol.gov/agencies/whd/contact/complaints" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline">dol.gov/agencies/whd</a></li>
            <li>File the state complaint with your state&apos;s wage agency (see <Link href="/laws" className="text-indigo-600 hover:underline">state laws</Link>)</li>
            <li>Consider consulting an employment attorney — many work on contingency</li>
          </ol>
        </div>

        <div className="mt-4 text-center text-xs text-gray-400">
          Session: {session} &nbsp;|&nbsp; This is general information, not legal advice.
        </div>
      </div>
    </div>
  )
}

export default function GeneratePage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    }>
      <GenerateContent />
    </Suspense>
  )
}
