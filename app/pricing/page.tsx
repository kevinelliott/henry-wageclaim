import Link from 'next/link'

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-extrabold text-gray-900 mb-4">Simple, Fair Pricing</h1>
          <p className="text-gray-600 text-lg">Start free. Pay only when you&apos;re ready to send letters.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Free Tier */}
          <div className="bg-white rounded-xl shadow-sm p-8 border border-gray-200">
            <div className="text-center mb-6">
              <div className="text-4xl font-extrabold text-gray-900">Free</div>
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
                  <span className="w-5 h-5 rounded-full bg-green-50 text-green-600 flex items-center justify-center text-xs font-bold flex-shrink-0">✓</span>
                  <span className="text-gray-700">{item}</span>
                </li>
              ))}
            </ul>
            <Link href="/calculator" className="block w-full text-center bg-gray-100 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-200 transition-colors">
              Start Calculating — Free
            </Link>
          </div>

          {/* Paid Tier */}
          <div className="bg-white rounded-xl shadow-sm p-8 border-2 border-indigo-600 relative">
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-indigo-600 text-white text-sm font-bold px-6 py-1.5 rounded-full">
              MOST EFFECTIVE
            </div>
            <div className="text-center mb-6">
              <div className="text-5xl font-extrabold text-indigo-600">$12.99</div>
              <div className="text-gray-500 mt-1">One-time payment, instant delivery</div>
            </div>
            <ul className="space-y-4 mb-8">
              {[
                { text: 'Everything in Free tier, plus:', highlight: true },
                { text: 'Professional employer demand letter' },
                { text: 'FLSA + state law citations included' },
                { text: 'Your specific dollar amounts calculated' },
                { text: 'DOL complaint template (WH-3 content)' },
                { text: 'State agency complaint template' },
                { text: 'Printable letters — ready to send' },
                { text: 'No subscription, no hidden fees' },
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3">
                  <span className={`w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 ${item.highlight ? 'bg-transparent text-indigo-600' : 'bg-indigo-50 text-indigo-600'}`}>
                    {item.highlight ? '→' : '✓'}
                  </span>
                  <span className={`${item.highlight ? 'text-indigo-600 font-semibold' : 'text-gray-700'}`}>{item.text}</span>
                </li>
              ))}
            </ul>
            <Link href="/letters" className="block w-full text-center bg-indigo-600 text-white py-4 rounded-lg font-bold text-lg hover:bg-indigo-700 transition-colors">
              Get My Letters — $12.99
            </Link>
          </div>
        </div>

        <div className="mt-10 text-center">
          <p className="text-gray-500 text-sm">
            Not ready to pay? Our free calculator and state laws database give you everything you need to understand your claim.{' '}
            <Link href="/calculator" className="text-indigo-600 underline">Start free →</Link>
          </p>
        </div>
      </div>
    </div>
  )
}
