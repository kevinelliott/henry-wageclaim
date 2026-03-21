'use client'

import { useState } from 'react'
import { wageLaws, StateLaw } from '@/lib/wage-laws'

export default function LawsPage() {
  const [search, setSearch] = useState('')
  const [selected, setSelected] = useState<StateLaw | null>(null)

  const filtered = wageLaws.filter(law =>
    law.state.toLowerCase().includes(search.toLowerCase()) ||
    law.abbreviation.toLowerCase().includes(search.toLowerCase())
  )

  const federalMin = 7.25

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10">
          <div className="inline-block bg-green-50 text-green-700 text-sm font-bold px-4 py-2 rounded-full mb-4">100% FREE</div>
          <h1 className="text-4xl font-extrabold text-gray-900 mb-4">50-State Wage Law Database</h1>
          <p className="text-gray-600 max-w-xl mx-auto">
            Find your state&apos;s minimum wage, overtime rules, filing deadlines, and the agency to contact for your wage claim.
          </p>
        </div>

        {/* Search */}
        <div className="mb-8">
          <input
            type="text"
            placeholder="Search by state name or abbreviation..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full max-w-md mx-auto block border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-600 text-lg"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* State List */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
              <div className="bg-indigo-600 text-white px-4 py-3 text-sm font-semibold">
                {filtered.length} states found
              </div>
              <div className="max-h-[600px] overflow-y-auto divide-y divide-gray-100">
                {filtered.map(law => (
                  <button
                    key={law.abbreviation}
                    onClick={() => setSelected(law)}
                    className={`w-full text-left px-4 py-3 hover:bg-indigo-50 transition-colors ${selected?.abbreviation === law.abbreviation ? 'bg-indigo-50 border-l-4 border-indigo-600' : ''}`}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="font-semibold text-indigo-600">{law.abbreviation}</span>
                        <span className="text-gray-600 ml-2 text-sm">{law.state}</span>
                      </div>
                      <div className={`text-sm font-bold ${law.minimumWage > federalMin ? 'text-green-600' : 'text-gray-400'}`}>
                        ${law.minimumWage.toFixed(2)}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* State Detail */}
          <div className="lg:col-span-2">
            {selected ? (
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <h2 className="text-2xl font-extrabold text-gray-900">{selected.state}</h2>
                    <span className="text-gray-400 text-sm">Wage &amp; Hour Law Summary</span>
                  </div>
                  {selected.minimumWage > federalMin && (
                    <div className="bg-green-50 text-green-700 text-xs font-bold px-3 py-1 rounded-full">
                      Above Federal Minimum
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="text-xs text-gray-500 uppercase tracking-wide mb-1">Minimum Wage</div>
                    <div className="text-3xl font-extrabold text-gray-900">${selected.minimumWage.toFixed(2)}<span className="text-lg text-gray-400">/hr</span></div>
                    {selected.minimumWage > federalMin && (
                      <div className="text-xs text-green-600 mt-1">+${(selected.minimumWage - federalMin).toFixed(2)} above federal</div>
                    )}
                    {selected.minimumWage === federalMin && (
                      <div className="text-xs text-gray-400 mt-1">Equals federal minimum</div>
                    )}
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="text-xs text-gray-500 uppercase tracking-wide mb-1">Statute of Limitations</div>
                    <div className="text-lg font-bold text-gray-900">{selected.statuteOfLimitations}</div>
                    <div className="text-xs text-gray-500 mt-1">to file your wage claim</div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <h4 className="text-sm font-bold text-gray-500 uppercase tracking-wide mb-2">Overtime Rules</h4>
                    <p className="text-gray-800">{selected.overtimeRules}</p>
                  </div>

                  {selected.specialRules && (
                    <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                      <h4 className="text-sm font-bold text-amber-700 uppercase tracking-wide mb-2">Special Rules</h4>
                      <p className="text-amber-900 text-sm">{selected.specialRules}</p>
                    </div>
                  )}

                  <div className="border border-indigo-200 rounded-lg p-4">
                    <h4 className="text-sm font-bold text-indigo-600 uppercase tracking-wide mb-2">State Agency to Contact</h4>
                    <p className="font-semibold text-gray-800">{selected.stateAgency}</p>
                    <a
                      href={selected.agencyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-indigo-600 hover:underline text-sm mt-1 inline-block"
                    >
                      {selected.agencyUrl} →
                    </a>
                  </div>

                  <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-4">
                    <h4 className="text-sm font-bold text-indigo-600 uppercase tracking-wide mb-2">Federal DOL (Also Available)</h4>
                    <p className="text-sm text-gray-700">You can file with both your state agency AND the federal Department of Labor simultaneously. Filing both maximizes your recovery.</p>
                    <a
                      href="https://www.dol.gov/agencies/whd/contact/complaints"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-indigo-600 hover:underline text-sm mt-2 inline-block"
                    >
                      File Federal DOL Complaint →
                    </a>
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
                <div className="text-5xl mb-4">🗺️</div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Select a State</h3>
                <p className="text-gray-500">Click on any state to see its minimum wage, overtime rules, filing deadlines, and the agency to contact for your wage claim.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
