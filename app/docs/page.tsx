import Link from 'next/link'

export const dynamic = 'force-dynamic'

export default function DocsPage() {
  return (
    <div className="min-h-screen bg-white py-12 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="mb-10">
          <h1 className="text-4xl font-extrabold text-gray-900 mb-4">Documentation</h1>
          <p className="text-gray-600 text-lg">
            WageClaim API reference and integration guide.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Sidebar */}
          <nav className="md:col-span-1">
            <div className="sticky top-6 space-y-1">
              {[
                { href: '#overview', label: 'Overview' },
                { href: '#api-states', label: 'GET /api/v1/states' },
                { href: '#api-calculate', label: 'POST /api/v1/calculate' },
                { href: '#api-mcp', label: '/api/mcp (MCP Server)' },
                { href: '#api-stripe', label: 'Stripe Routes' },
                { href: '#api-admin', label: 'Admin Routes' },
                { href: '#flsa', label: 'FLSA Overview' },
              ].map(item => (
                <a key={item.href} href={item.href} className="block text-sm text-gray-600 hover:text-indigo-600 py-1 transition-colors">
                  {item.label}
                </a>
              ))}
            </div>
          </nav>

          {/* Content */}
          <div className="md:col-span-3 space-y-12">
            <section id="overview">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Overview</h2>
              <p className="text-gray-600 mb-4">
                WageClaim provides a free API for FLSA wage law data and calculations. All endpoints are publicly accessible unless noted as admin-only.
              </p>
              <div className="bg-gray-50 rounded-lg p-4 font-mono text-sm">
                Base URL: https://wageclaim.app
              </div>
            </section>

            <section id="api-states">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">GET /api/v1/states</h2>
              <p className="text-gray-600 mb-4">Returns wage law data for all 50 US states.</p>
              <div className="bg-gray-900 text-gray-100 rounded-lg p-4 font-mono text-sm mb-4 overflow-x-auto">
                <div className="text-green-400">GET /api/v1/states</div>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Response</h3>
              <div className="bg-gray-900 text-gray-100 rounded-lg p-4 font-mono text-sm overflow-x-auto">
                <pre>{`{
  "states": [
    {
      "state": "California",
      "abbreviation": "CA",
      "minimumWage": 16.50,
      "overtimeRules": "Daily OT after 8hrs AND weekly OT after 40hrs",
      "dailyOvertime": true,
      "statOfLimitations": 3,
      "agencyName": "California Labor Commissioner",
      "agencyUrl": "https://www.dir.ca.gov/dlse/",
      "keyStatute": "CA Labor Code §510",
      "penalties": "Back wages + 25% penalty + interest",
      "tipCreditAllowed": false
    }
    ...
  ],
  "count": 50
}`}</pre>
              </div>
            </section>

            <section id="api-calculate">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">POST /api/v1/calculate</h2>
              <p className="text-gray-600 mb-4">Calculate back wages and FLSA liquidated damages for a violation.</p>
              <div className="bg-gray-900 text-gray-100 rounded-lg p-4 font-mono text-sm mb-4 overflow-x-auto">
                <div className="text-green-400">POST /api/v1/calculate</div>
                <div className="text-gray-400 mt-1">Content-Type: application/json</div>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Request Body</h3>
              <div className="bg-gray-900 text-gray-100 rounded-lg p-4 font-mono text-sm mb-4 overflow-x-auto">
                <pre>{`{
  "state": "CA",
  "violationType": "unpaid_overtime",
  "hourlyRate": 18.00,
  "hoursPerWeek": 50,
  "months": 12,
  "specificDetails": {}
}`}</pre>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Violation Types</h3>
              <ul className="list-disc list-inside text-gray-600 space-y-1 mb-4">
                <li><code className="text-indigo-600">unpaid_overtime</code> — Hours worked over 40/week not paid at 1.5x</li>
                <li><code className="text-indigo-600">minimum_wage</code> — Effective rate below state/federal minimum</li>
                <li><code className="text-indigo-600">off_the_clock</code> — Unpaid work time</li>
                <li><code className="text-indigo-600">tip_theft</code> — Employer taking tips</li>
                <li><code className="text-indigo-600">misclassification</code> — Exempt/contractor misclassification</li>
              </ul>
              <h3 className="font-semibold text-gray-900 mb-2">Response</h3>
              <div className="bg-gray-900 text-gray-100 rounded-lg p-4 font-mono text-sm overflow-x-auto">
                <pre>{`{
  "backWages": 5616.00,
  "liquidatedDamages": 5616.00,
  "total": 11232.00,
  "sol": "3 years (state); FLSA: 2yr standard, 3yr willful",
  "stateNote": "California: Min wage $16.50/hr. ..."
}`}</pre>
              </div>
            </section>

            <section id="api-mcp">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">/api/mcp — MCP Server</h2>
              <p className="text-gray-600 mb-4">
                Stateless Model Context Protocol (JSON-RPC 2.0) server. Supports <code className="text-indigo-600">initialize</code>, <code className="text-indigo-600">tools/list</code>, and <code className="text-indigo-600">tools/call</code> methods.
              </p>
              <h3 className="font-semibold text-gray-900 mb-2">Available Tools</h3>
              <ul className="list-disc list-inside text-gray-600 space-y-1">
                <li><code className="text-indigo-600">get_state_wage_law</code> — Get wage law for a specific state</li>
                <li><code className="text-indigo-600">calculate_back_wages</code> — Calculate wages owed with FLSA damages</li>
                <li><code className="text-indigo-600">list_all_states</code> — List all 50 states with wage data</li>
              </ul>
            </section>

            <section id="api-stripe">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Stripe Routes</h2>
              <div className="space-y-4">
                <div className="border border-gray-200 rounded-lg p-4">
                  <div className="font-mono text-sm font-bold text-indigo-600 mb-1">POST /api/stripe/checkout</div>
                  <p className="text-gray-600 text-sm">Creates a $12.99 Stripe checkout session for the demand letter package. Returns <code>{`{ url }`}</code>.</p>
                </div>
                <div className="border border-gray-200 rounded-lg p-4">
                  <div className="font-mono text-sm font-bold text-indigo-600 mb-1">POST /api/stripe/webhook</div>
                  <p className="text-gray-600 text-sm">Stripe webhook handler. Records purchases in Supabase on <code>checkout.session.completed</code>.</p>
                </div>
                <div className="border border-gray-200 rounded-lg p-4">
                  <div className="font-mono text-sm font-bold text-indigo-600 mb-1">POST /api/stripe/portal</div>
                  <p className="text-gray-600 text-sm">Creates a Stripe billing portal session. Body: <code>{`{ customerId }`}</code>. Returns <code>{`{ url }`}</code>.</p>
                </div>
              </div>
            </section>

            <section id="api-admin">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Admin Routes</h2>
              <p className="text-gray-600 mb-4">Requires <code className="text-indigo-600">X-Admin-Key</code> header.</p>
              <div className="space-y-4">
                {[
                  { route: 'GET /api/admin', desc: 'Admin overview with app stats' },
                  { route: 'GET /api/admin/stats', desc: 'Counts: users, purchases, MRP' },
                  { route: 'GET /api/admin/users', desc: 'Paginated wage analysis list (?page=1&limit=20)' },
                  { route: 'GET /api/admin/subscriptions', desc: 'Purchase/payment list' },
                  { route: 'GET /api/admin/mcp-usage', desc: 'MCP API call log' },
                ].map(item => (
                  <div key={item.route} className="border border-gray-200 rounded-lg p-4">
                    <div className="font-mono text-sm font-bold text-indigo-600 mb-1">{item.route}</div>
                    <p className="text-gray-600 text-sm">{item.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            <section id="flsa">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">FLSA Overview</h2>
              <p className="text-gray-600 mb-4">
                The Fair Labor Standards Act (29 U.S.C. § 201 et seq.) establishes federal minimum wage, overtime pay, recordkeeping, and child labor standards.
              </p>
              <div className="space-y-3">
                {[
                  { title: '§ 206 — Minimum Wage', desc: '$7.25/hr federal minimum. States may set higher rates.' },
                  { title: '§ 207 — Overtime', desc: '1.5x regular rate for hours over 40/week. No daily overtime federally (some states differ).' },
                  { title: '§ 216(b) — Liquidated Damages', desc: 'Employers owe back wages PLUS an equal amount in liquidated damages, doubling total liability.' },
                  { title: '§ 255 — Statute of Limitations', desc: '2 years for standard violations; 3 years for willful violations.' },
                ].map(item => (
                  <div key={item.title} className="border-l-4 border-indigo-600 pl-4">
                    <div className="font-semibold text-gray-900">{item.title}</div>
                    <p className="text-gray-600 text-sm">{item.desc}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-100 text-center">
          <p className="text-gray-500 text-sm">
            Questions? <Link href="/calculator" className="text-indigo-600 hover:underline">Try the free calculator</Link> or{' '}
            <Link href="/letters" className="text-indigo-600 hover:underline">get demand letters for $12.99</Link>.
          </p>
        </div>
      </div>
    </div>
  )
}
