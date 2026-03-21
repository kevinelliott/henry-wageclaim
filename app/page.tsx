import Link from 'next/link'

export default function HomePage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-[#1e3a5f] text-white py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-block bg-[#f59e0b] text-[#1e3a5f] text-sm font-bold px-4 py-2 rounded-full mb-6">
            $50 BILLION STOLEN FROM WORKERS EVERY YEAR
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold mb-6 leading-tight">
            Your Employer Owes You <span className="text-[#f59e0b]">Double.</span>
          </h1>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Under federal law, employers who steal wages owe you back pay PLUS equal liquidated damages.
            Find out what you&apos;re owed in 2 minutes — free.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/calculator" className="bg-[#f59e0b] text-[#1e3a5f] px-8 py-4 rounded-lg font-bold text-lg hover:bg-amber-400 transition-colors">
              Calculate What You&apos;re Owed →
            </Link>
            <Link href="/letters" className="border-2 border-[#f59e0b] text-[#f59e0b] px-8 py-4 rounded-lg font-bold text-lg hover:bg-[#f59e0b] hover:text-[#1e3a5f] transition-colors">
              Get Demand Letters
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Banner */}
      <section className="bg-[#f59e0b] py-8 px-6">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 text-center text-[#1e3a5f]">
          <div>
            <div className="text-3xl font-extrabold">$50B+</div>
            <div className="text-sm font-semibold mt-1">Stolen from workers annually</div>
          </div>
          <div>
            <div className="text-3xl font-extrabold">2.4M</div>
            <div className="text-sm font-semibold mt-1">Workers underpaid each year</div>
          </div>
          <div>
            <div className="text-3xl font-extrabold">2x</div>
            <div className="text-sm font-semibold mt-1">What FLSA says you&apos;re owed</div>
          </div>
        </div>
      </section>

      {/* Three Cards */}
      <section className="py-16 px-6 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-[#1e3a5f] mb-4">Take Action In Three Steps</h2>
          <p className="text-center text-gray-600 mb-12">Everything you need to recover what&apos;s rightfully yours.</p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="bg-white rounded-xl p-8 shadow-md border border-gray-100 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-[#1e3a5f] rounded-lg flex items-center justify-center mb-6">
                <span className="text-[#f59e0b] text-2xl font-bold">1</span>
              </div>
              <h3 className="text-xl font-bold text-[#1e3a5f] mb-3">Calculate What You&apos;re Owed</h3>
              <p className="text-gray-600 mb-6">
                Enter your hours worked and hours paid. Our free FLSA calculator instantly shows your unpaid wages,
                overtime owed, and total with liquidated damages.
              </p>
              <div className="inline-block bg-green-100 text-green-700 text-xs font-bold px-3 py-1 rounded-full mb-4">FREE</div>
              <div className="block">
                <Link href="/calculator" className="block w-full bg-[#1e3a5f] text-white text-center py-3 rounded-lg font-semibold hover:bg-blue-900 transition-colors">
                  Open Calculator →
                </Link>
              </div>
            </div>

            {/* Card 2 */}
            <div className="bg-white rounded-xl p-8 shadow-md border border-gray-100 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-[#1e3a5f] rounded-lg flex items-center justify-center mb-6">
                <span className="text-[#f59e0b] text-2xl font-bold">2</span>
              </div>
              <h3 className="text-xl font-bold text-[#1e3a5f] mb-3">Know Your State&apos;s Laws</h3>
              <p className="text-gray-600 mb-6">
                Search our database of all 50 states for minimum wage rates, overtime rules, filing deadlines,
                and the exact agency to contact in your state.
              </p>
              <div className="inline-block bg-green-100 text-green-700 text-xs font-bold px-3 py-1 rounded-full mb-4">FREE</div>
              <div className="block">
                <Link href="/laws" className="block w-full bg-[#1e3a5f] text-white text-center py-3 rounded-lg font-semibold hover:bg-blue-900 transition-colors">
                  Browse State Laws →
                </Link>
              </div>
            </div>

            {/* Card 3 */}
            <div className="bg-white rounded-xl p-8 shadow-md border border-[#f59e0b] hover:shadow-lg transition-shadow relative overflow-hidden">
              <div className="absolute top-4 right-4 bg-[#f59e0b] text-[#1e3a5f] text-xs font-bold px-3 py-1 rounded-full">
                MOST EFFECTIVE
              </div>
              <div className="w-12 h-12 bg-[#f59e0b] rounded-lg flex items-center justify-center mb-6">
                <span className="text-[#1e3a5f] text-2xl font-bold">3</span>
              </div>
              <h3 className="text-xl font-bold text-[#1e3a5f] mb-3">Send Professional Letters</h3>
              <p className="text-gray-600 mb-6">
                Get 3 professional documents: employer demand letter citing FLSA violations,
                DOL complaint template, and state agency filing — customized to your situation.
              </p>
              <div className="text-2xl font-extrabold text-[#1e3a5f] mb-4">$12.99 <span className="text-sm font-normal text-gray-500">one-time</span></div>
              <div className="block">
                <Link href="/letters" className="block w-full bg-[#f59e0b] text-[#1e3a5f] text-center py-3 rounded-lg font-bold hover:bg-amber-400 transition-colors">
                  Get Your Letters →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why It Works */}
      <section className="py-16 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-[#1e3a5f] mb-12">Why Employers Pay When They Get These Letters</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="flex gap-4">
              <div className="w-8 h-8 bg-[#f59e0b] rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                <span className="text-[#1e3a5f] font-bold text-sm">✓</span>
              </div>
              <div>
                <h4 className="font-bold text-[#1e3a5f] mb-2">FLSA Doubles Their Liability</h4>
                <p className="text-gray-600 text-sm">Employers who owe $10,000 in back wages actually owe $20,000 under FLSA liquidated damages — and they know it.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="w-8 h-8 bg-[#f59e0b] rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                <span className="text-[#1e3a5f] font-bold text-sm">✓</span>
              </div>
              <div>
                <h4 className="font-bold text-[#1e3a5f] mb-2">Plus Attorney Fees</h4>
                <p className="text-gray-600 text-sm">Courts award attorney fees to winning plaintiffs in FLSA cases. That&apos;s a major financial risk employers want to avoid.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="w-8 h-8 bg-[#f59e0b] rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                <span className="text-[#1e3a5f] font-bold text-sm">✓</span>
              </div>
              <div>
                <h4 className="font-bold text-[#1e3a5f] mb-2">DOL Investigations Hurt</h4>
                <p className="text-gray-600 text-sm">A DOL investigation covers ALL employees, not just you. Most employers settle quickly to avoid audits of their entire workforce.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="w-8 h-8 bg-[#f59e0b] rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                <span className="text-[#1e3a5f] font-bold text-sm">✓</span>
              </div>
              <div>
                <h4 className="font-bold text-[#1e3a5f] mb-2">Willful Violations = Criminal Charges</h4>
                <p className="text-gray-600 text-sm">Repeat FLSA violators can face criminal prosecution. Our letters cite the willful violation standard — getting employers&apos; attention.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#1e3a5f] py-16 px-6 text-center text-white">
        <h2 className="text-3xl font-bold mb-4">Don&apos;t Leave Your Money on the Table</h2>
        <p className="text-gray-300 mb-8 max-w-xl mx-auto">The statute of limitations is ticking. Start with our free calculator and find out exactly what you&apos;re owed.</p>
        <Link href="/calculator" className="bg-[#f59e0b] text-[#1e3a5f] px-10 py-4 rounded-lg font-bold text-lg hover:bg-amber-400 transition-colors inline-block">
          Calculate My Wages — Free
        </Link>
      </section>
    </div>
  )
}
