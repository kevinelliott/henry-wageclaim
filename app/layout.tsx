import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Link from 'next/link'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'WageClaim — Recover Your Stolen Wages',
  description: 'Free FLSA wage calculator, 50-state wage law database, and demand letter generator. Get back the wages your employer stole.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <nav className="bg-white border-b border-gray-100 px-6 py-4">
          <div className="max-w-6xl mx-auto flex items-center justify-between">
            <Link href="/" className="text-xl font-bold text-gray-900 flex items-center gap-2">
              <span>⚖️</span> WageClaim
            </Link>
            <div className="flex gap-6 text-sm items-center">
              <Link href="/calculator" className="text-gray-600 hover:text-indigo-600 transition-colors">Calculator</Link>
              <Link href="/laws" className="text-gray-600 hover:text-indigo-600 transition-colors">State Laws</Link>
              <Link href="/pricing" className="text-gray-600 hover:text-indigo-600 transition-colors">Pricing</Link>
              <Link href="/features" className="text-gray-600 hover:text-indigo-600 transition-colors">Features</Link>
              <Link href="/letters" className="bg-indigo-600 text-white px-4 py-1.5 rounded-lg font-semibold hover:bg-indigo-700 transition-colors">
                Get Letters
              </Link>
            </div>
          </div>
        </nav>
        <main>{children}</main>
        <footer className="bg-gray-50 border-t border-gray-100 py-12 mt-16">
          <div className="max-w-6xl mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div>
                <h3 className="font-bold text-gray-900 text-lg mb-3">⚖️ WageClaim</h3>
                <p className="text-gray-500 text-sm">Helping workers recover unpaid wages with free tools and professional demand letters.</p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-3">Free Tools</h4>
                <ul className="space-y-2 text-sm text-gray-500">
                  <li><Link href="/calculator" className="hover:text-indigo-600 transition-colors">FLSA Wage Calculator</Link></li>
                  <li><Link href="/laws" className="hover:text-indigo-600 transition-colors">50-State Laws Database</Link></li>
                  <li><Link href="/docs" className="hover:text-indigo-600 transition-colors">Documentation</Link></li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-3">Letter Package</h4>
                <ul className="space-y-2 text-sm text-gray-500">
                  <li><Link href="/letters" className="hover:text-indigo-600 transition-colors">Get Your Letters ($12.99)</Link></li>
                  <li><Link href="/pricing" className="hover:text-indigo-600 transition-colors">Pricing</Link></li>
                </ul>
              </div>
            </div>
            <div className="border-t border-gray-200 mt-8 pt-8 text-center text-sm text-gray-400">
              <p>This site provides general information only and does not constitute legal advice. Consult an attorney for your specific situation.</p>
              <p className="mt-2">© 2026 WageClaim. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  )
}
