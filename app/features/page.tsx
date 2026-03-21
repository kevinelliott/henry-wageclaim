import Link from 'next/link'

export default function FeaturesPage() {
  return (
    <div className="min-h-screen bg-white py-12 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-extrabold text-gray-900 mb-4">Features</h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Everything you need to understand and recover your stolen wages, from free tools to professional demand letters.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 auto-rows-auto">

          {/* Large card — top left */}
          <div className="md:col-span-2 bg-indigo-600 rounded-2xl p-8 text-white relative overflow-hidden feature-card">
            <div className="absolute -top-8 -right-8 w-40 h-40 bg-indigo-500 rounded-full opacity-40 animate-pulse"></div>
            <div className="relative z-10">
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mb-4">
                <span className="text-2xl">⚖️</span>
              </div>
              <h2 className="text-2xl font-bold mb-3">Free FLSA Calculator</h2>
              <p className="text-indigo-100 mb-6">
                Calculate unpaid wages, overtime owed, and FLSA liquidated damages in seconds. No sign-up required, completely free.
              </p>
              <Link href="/calculator" className="inline-block bg-white text-indigo-600 px-6 py-2.5 rounded-lg font-bold hover:bg-indigo-50 transition-colors">
                Try Calculator →
              </Link>
            </div>
          </div>

          {/* Stat card — top right */}
          <div className="bg-gray-50 rounded-2xl p-8 flex flex-col justify-between feature-card">
            <div className="w-10 h-10 bg-indigo-100 rounded-xl flex items-center justify-center mb-4">
              <span className="text-indigo-600 font-bold">2x</span>
            </div>
            <div>
              <div className="text-5xl font-extrabold text-gray-900 mb-2">2x</div>
              <p className="text-gray-600 font-semibold">Liquidated Damages</p>
              <p className="text-gray-500 text-sm mt-2">Under FLSA § 216(b), employers owe back wages PLUS an equal amount in damages.</p>
            </div>
          </div>

          {/* 50 States card */}
          <div className="bg-gray-50 rounded-2xl p-8 feature-card">
            <div className="w-10 h-10 bg-indigo-100 rounded-xl flex items-center justify-center mb-4">
              <span className="text-indigo-600 font-bold text-sm">50</span>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">50-State Database</h3>
            <p className="text-gray-600 text-sm mb-4">
              Real minimum wages, overtime rules, filing deadlines, and agency contacts for every US state.
            </p>
            <Link href="/laws" className="text-indigo-600 font-semibold text-sm hover:underline">
              Browse State Laws →
            </Link>
          </div>

          {/* Demand Letters card — wide */}
          <div className="md:col-span-2 bg-white border-2 border-indigo-600 rounded-2xl p-8 feature-card">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-indigo-50 rounded-xl flex items-center justify-center flex-shrink-0">
                <span className="text-2xl">📄</span>
              </div>
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <h3 className="text-xl font-bold text-gray-900">3-Document Demand Letter Package</h3>
                  <span className="bg-indigo-600 text-white text-xs font-bold px-3 py-1 rounded-full">$12.99</span>
                </div>
                <p className="text-gray-600 mb-4">
                  Three professionally written documents, pre-filled with your details and FLSA citations:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {[
                    { num: '1', title: 'Employer Demand Letter', desc: 'Formal demand citing FLSA + state law violations' },
                    { num: '2', title: 'DOL Complaint Template', desc: 'Pre-filled federal Wage and Hour Division complaint' },
                    { num: '3', title: 'State Agency Template', desc: 'State-specific complaint form content' },
                  ].map(item => (
                    <div key={item.num} className="bg-gray-50 rounded-lg p-3">
                      <div className="w-6 h-6 bg-indigo-600 text-white rounded-full flex items-center justify-center text-xs font-bold mb-2">{item.num}</div>
                      <div className="font-semibold text-gray-900 text-sm mb-1">{item.title}</div>
                      <div className="text-gray-500 text-xs">{item.desc}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Instant card */}
          <div className="bg-gray-900 text-white rounded-2xl p-8 feature-card">
            <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center mb-4">
              <span className="text-xl">⚡</span>
            </div>
            <h3 className="text-xl font-bold mb-3">Instant Delivery</h3>
            <p className="text-gray-300 text-sm">
              Documents generated and ready to view immediately after payment. No waiting, no email delays.
            </p>
          </div>

          {/* Violations card */}
          <div className="md:col-span-2 bg-white border border-gray-200 rounded-2xl p-8 feature-card">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Violation Types Covered</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {[
                'Unpaid Overtime',
                'Minimum Wage Violations',
                'Off-the-Clock Work',
                'Tip Theft',
                'Worker Misclassification',
                'Illegal Deductions',
              ].map(v => (
                <div key={v} className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-indigo-600 rounded-full flex-shrink-0"></div>
                  <span className="text-gray-700 text-sm">{v}</span>
                </div>
              ))}
            </div>
          </div>

          {/* API card */}
          <div className="bg-gray-50 rounded-2xl p-8 feature-card">
            <div className="w-10 h-10 bg-indigo-100 rounded-xl flex items-center justify-center mb-4">
              <span className="text-indigo-600 font-bold text-sm">API</span>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Public API + MCP</h3>
            <p className="text-gray-600 text-sm mb-4">
              REST API for wage calculations and 50-state law data. MCP server for AI integrations.
            </p>
            <Link href="/docs" className="text-indigo-600 font-semibold text-sm hover:underline">
              Read Docs →
            </Link>
          </div>

          {/* SOL card */}
          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-8 feature-card">
            <div className="w-10 h-10 bg-amber-100 rounded-xl flex items-center justify-center mb-4">
              <span className="text-amber-600 font-bold text-sm">SOL</span>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Deadline Calculator</h3>
            <p className="text-gray-600 text-sm">
              Automatically calculates your FLSA statute of limitations — 2 years standard, 3 years for willful violations.
            </p>
          </div>

          {/* CTA card */}
          <div className="md:col-span-2 bg-indigo-50 border border-indigo-100 rounded-2xl p-8 flex items-center justify-between feature-card">
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Ready to recover your wages?</h3>
              <p className="text-gray-600">Start free with the calculator, then get your demand letters for $12.99.</p>
            </div>
            <div className="flex-shrink-0 ml-6">
              <Link href="/calculator" className="block bg-indigo-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-indigo-700 transition-colors whitespace-nowrap">
                Get Started →
              </Link>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .feature-card {
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }
        .feature-card:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 25px rgba(79, 70, 229, 0.1);
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-6px); }
        }
        .feature-card:nth-child(odd) { animation: float 6s ease-in-out infinite; }
        .feature-card:nth-child(even) { animation: float 6s ease-in-out infinite 1s; }
      `}</style>
    </div>
  )
}
