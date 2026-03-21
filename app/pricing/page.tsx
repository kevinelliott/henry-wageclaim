import Link from 'next/link'

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-extrabold text-[#1e3a5f] mb-4">Simple, Fair Pricing</h1>
          <p className="text-gray-600 text-lg">Start free. Pay only when you&apos;re ready to send letters.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Free Tier */}
          <div className="bg-white rounded-xl shadow-md p-8 border border-gray-200">
            <div className="text-center mb-6">
              <div className="text-4xl font-extrabold text-[#1e3a5f]">Free</div>
              <div className="text-gray-500 mt-1">Always free, no sign-up required</div>
            </div>
            <ul className="space-y-4 mb-8">
              {[
                'FLSA Wage Calculator',
                'Overtime calculator (1.5x rate)',
                'Liquidated damages calculator (2x)',
                'Statute of limitations calculator',
                '50-state wage law database',
                'State minimum wage lookup',
                'Agency contact information',
                'Filing deadline information',
              ].map(item => (
                <li key={item} className="flex items-center gap-3">
                  <span className="w-5 h-5 rounded-full bg-green-100 text-green-600 flex items-center justify-center text-xs font-bold flex-shrink-0">✓</span>
                  <span className="text-gray-700">{item}</span>
                </li>
              ))}
            </ul>
            <Link href="/calculator" className="block w-full text-center bg-gray-100 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-200 transition-colors">
              Start Calculating — Free
            </Link>
          </div>

          {/* Paid Tier */}
          <div className="bg-[#1e3a5f] rounded-xl shadow-xl p-8 border border-[#f59e0b] relative">
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#f59e0b] text-[#1e3a5f] text-sm font-bold px-6 py-1.5 rounded-full">
              MOST EFFECTIVE
            </div>
            <div className="text-center mb-6">
              <div className="text-5xl font-extrabold text-[#f59e0b]">$12.99</div>
              <div className="text-gray-300 mt-1">One-time payment, instant delivery</div>
            </div>
            <ul className="space-y-4 mb-8">
              {[
                'Everything in Free tier, plus:',
                'Professional employer demand letter',
                'FLSA + state law citations included',
                'Your specific dollar amounts calculated',
                'DOL complaint template (WH-3 content)',
                'State agency complaint template',
                'Sent to your email immediately',
                'No subscription, no hidden fees',
              ].map((item, i) => (
                <li key={item} className="flex items-center gap-3">
                  <span className={`w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 ${i === 0 ? 'bg-transparent text-[#f59e0b]' : 'bg-[#f59e0b] text-[#1e3a5f]'}`}>
                    {i === 0 ? '→' : '✓'}
                  </span>
                  <span className={`${i === 0 ? 'text-[#f59e0b] font-semibold' : 'text-gray-200'}`}>{item}</span>
                </li>
              ))}
            </ul>
            <Link href="/letters" className="block w-full text-center bg-[#f59e0b] text-[#1e3a5f] py-4 rounded-lg font-bold text-lg hover:bg-amber-400 transition-colors">
              Get My Letters — $12.99
            </Link>
          </div>
        </div>

        <div className="mt-10 text-center">
          <p className="text-gray-500 text-sm">
            Not ready to pay? Our free calculator and state laws database give you everything you need to understand your claim.{' '}
            <Link href="/calculator" className="text-[#1e3a5f] underline">Start free →</Link>
          </p>
        </div>
      </div>
    </div>
  )
}
