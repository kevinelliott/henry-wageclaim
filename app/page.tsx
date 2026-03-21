import Link from 'next/link'

export default function HomePage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-white py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-block bg-indigo-50 text-indigo-600 text-sm font-bold px-4 py-2 rounded-full mb-6">
            $50 BILLION STOLEN FROM WORKERS EVERY YEAR
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 mb-6 leading-tight">
            Your Employer Owes You <span className="text-indigo-600">Double.</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Free FLSA violation analysis + calculator. Demand letters for $12.99.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/calculator" className="bg-indigo-600 text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-indigo-700 transition-colors">
              Calculate What You&apos;re Owed →
            </Link>
            <Link href="/letters" className="border-2 border-indigo-600 text-indigo-600 px-8 py-4 rounded-lg font-bold text-lg hover:bg-indigo-50 transition-colors">
              Get Demand Letters
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Banner */}
      <section className="bg-indigo-600 py-8 px-6">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 text-center text-white">
          <div>
            <div className="text-3xl font-extrabold">$50B+</div>
            <div className="text-sm font-semibold mt-1 text-indigo-100">Stolen from workers annually</div>
          </div>
          <div>
            <div className="text-3xl font-extrabold">2.4M</div>
            <div className="text-sm font-semibold mt-1 text-indigo-100">Workers underpaid each year</div>
          </div>
          <div>
            <div className="text-3xl font-extrabold">2x</div>
            <div className="text-sm font-semibold mt-1 text-indigo-100">What FLSA says you&apos;re owed</div>
          </div>
        </div>
      </section>

      {/* How FLSA Works */}
      <section className="py-16 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-4">How FLSA Works</h2>
          <p className="text-center text-gray-600 mb-12">The Fair Labor Standards Act is your most powerful tool.</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-12 h-12 bg-indigo-50 rounded-xl flex items-center justify-center mx-auto mb-4">
                <span className="text-indigo-600 font-bold text-xl">$</span>
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Minimum Wage Guaranteed</h3>
              <p className="text-gray-600 text-sm">$7.25/hr federal minimum — many states higher. Every hour worked must be paid.</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-indigo-50 rounded-xl flex items-center justify-center mx-auto mb-4">
                <span className="text-indigo-600 font-bold text-xl">1.5x</span>
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Overtime Required</h3>
              <p className="text-gray-600 text-sm">Hours over 40/week must be paid at 1.5x your regular rate. No exceptions for most workers.</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-indigo-50 rounded-xl flex items-center justify-center mx-auto mb-4">
                <span className="text-indigo-600 font-bold text-xl">2x</span>
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Liquidated Damages</h3>
              <p className="text-gray-600 text-sm">Employers who steal wages owe back pay PLUS equal liquidated damages — doubling what they owe.</p>
            </div>
          </div>
        </div>
      </section>

      {/* What violations look like */}
      <section className="py-16 px-6 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-4">What Violations Look Like</h2>
          <p className="text-center text-gray-600 mb-12">The most common ways employers steal wages.</p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: 'Unpaid Overtime', desc: 'Working more than 40 hours/week without overtime pay (1.5x rate).' },
              { title: 'Off-the-Clock Work', desc: 'Mandatory pre-shift setup, post-shift cleanup, or work during unpaid breaks.' },
              { title: 'Minimum Wage Violations', desc: 'Effective hourly rate falls below state or federal minimum wage.' },
              { title: 'Tip Theft', desc: 'Employer takes tips, or tip pool includes non-tipped managers/owners.' },
              { title: 'Misclassification', desc: 'Labeled as "contractor" or "exempt" to avoid paying overtime or minimum wage.' },
              { title: 'Illegal Deductions', desc: 'Deductions that push wages below minimum wage (uniforms, equipment, cash register shortages).' },
            ].map(v => (
              <div key={v.title} className="bg-white border border-gray-200 shadow-sm rounded-xl p-6">
                <div className="w-2 h-2 bg-indigo-600 rounded-full mb-3"></div>
                <h3 className="font-bold text-gray-900 mb-2">{v.title}</h3>
                <p className="text-gray-600 text-sm">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Three Cards */}
      <section className="py-16 px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-4">How We Help</h2>
          <p className="text-center text-gray-600 mb-12">Everything you need to recover what&apos;s rightfully yours.</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-indigo-50 rounded-lg flex items-center justify-center mb-6">
                <span className="text-indigo-600 text-2xl font-bold">1</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Calculate What You&apos;re Owed</h3>
              <p className="text-gray-600 mb-6">Free FLSA calculator instantly shows your unpaid wages, overtime owed, and total with liquidated damages.</p>
              <div className="inline-block bg-green-50 text-green-700 text-xs font-bold px-3 py-1 rounded-full mb-4">FREE</div>
              <div>
                <Link href="/calculator" className="block w-full bg-indigo-600 text-white text-center py-3 rounded-lg font-semibold hover:bg-indigo-700 transition-colors">
                  Open Calculator →
                </Link>
              </div>
            </div>
            <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-indigo-50 rounded-lg flex items-center justify-center mb-6">
                <span className="text-indigo-600 text-2xl font-bold">2</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Know Your State&apos;s Laws</h3>
              <p className="text-gray-600 mb-6">Search our database of all 50 states for minimum wage rates, overtime rules, filing deadlines, and the agency to contact.</p>
              <div className="inline-block bg-green-50 text-green-700 text-xs font-bold px-3 py-1 rounded-full mb-4">FREE</div>
              <div>
                <Link href="/laws" className="block w-full bg-indigo-600 text-white text-center py-3 rounded-lg font-semibold hover:bg-indigo-700 transition-colors">
                  Browse State Laws →
                </Link>
              </div>
            </div>
            <div className="bg-white rounded-xl p-8 shadow-sm border-2 border-indigo-600 hover:shadow-md transition-shadow relative overflow-hidden">
              <div className="absolute top-4 right-4 bg-indigo-600 text-white text-xs font-bold px-3 py-1 rounded-full">
                MOST EFFECTIVE
              </div>
              <div className="w-12 h-12 bg-indigo-600 rounded-lg flex items-center justify-center mb-6">
                <span className="text-white text-2xl font-bold">3</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Send Professional Letters</h3>
              <p className="text-gray-600 mb-6">3 professional documents: employer demand letter citing FLSA violations, DOL complaint template, and state agency filing.</p>
              <div className="text-2xl font-extrabold text-gray-900 mb-4">$12.99 <span className="text-sm font-normal text-gray-500">one-time</span></div>
              <div>
                <Link href="/letters" className="block w-full bg-indigo-600 text-white text-center py-3 rounded-lg font-bold hover:bg-indigo-700 transition-colors">
                  Get Your Letters →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why It Works */}
      <section className="py-16 px-6 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Why Employers Pay When They Get These Letters</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { title: 'FLSA Doubles Their Liability', desc: "Employers who owe $10,000 in back wages actually owe $20,000 under FLSA liquidated damages — and they know it." },
              { title: 'Plus Attorney Fees', desc: "Courts award attorney fees to winning plaintiffs in FLSA cases. That's a major financial risk employers want to avoid." },
              { title: 'DOL Investigations Hurt', desc: "A DOL investigation covers ALL employees, not just you. Most employers settle quickly to avoid audits of their entire workforce." },
              { title: 'Willful Violations = Criminal Charges', desc: "Repeat FLSA violators can face criminal prosecution. Our letters cite the willful violation standard." },
            ].map(item => (
              <div key={item.title} className="flex gap-4">
                <div className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-indigo-600 font-bold text-sm">✓</span>
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-2">{item.title}</h4>
                  <p className="text-gray-600 text-sm">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-indigo-600 py-16 px-6 text-center text-white">
        <h2 className="text-3xl font-bold mb-4">Don&apos;t Leave Your Money on the Table</h2>
        <p className="text-indigo-100 mb-8 max-w-xl mx-auto">The statute of limitations is ticking. Start with our free calculator and find out exactly what you&apos;re owed.</p>
        <Link href="/calculator" className="bg-white text-indigo-600 px-10 py-4 rounded-lg font-bold text-lg hover:bg-indigo-50 transition-colors inline-block">
          Calculate My Wages — Free
        </Link>
      </section>
    </div>
  )
}
