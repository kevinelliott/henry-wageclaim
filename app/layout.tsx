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
        <nav className="bg-[#1e3a5f] text-white px-6 py-4">
          <div className="max-w-6xl mx-auto flex items-center justify-between">
            <Link href="/" className="text-xl font-bold text-[#f59e0b]">
              WageClaim
            </Link>
            <div className="flex gap-6 text-sm">
              <Link href="/calculator" className="hover:text-[#f59e0b] transition-colors">Calculator</Link>
              <Link href="/laws" className="hover:text-[#f59e0b] transition-colors">State Laws</Link>
              <Link href="/pricing" className="hover:text-[#f59e0b] transition-colors">Pricing</Link>
              <Link href="/letters" className="bg-[#f59e0b] text-[#1e3a5f] px-4 py-1.5 rounded font-semibold hover:bg-amber-400 transition-colors">
                Get Letters
              </Link>
            </div>
          </div>
        </nav>
        <main>{children}</main>
        <footer className="bg-[#1e3a5f] text-white py-12 mt-16">
          <div className="max-w-6xl mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div>
                <h3 className="text-[#f59e0b] font-bold text-lg mb-3">WageClaim</h3>
                <p className="text-gray-300 text-sm">Helping workers recover unpaid wages with free tools and professional demand letters.</p>
              </div>
              <div>
                <h4 className="font-semibold mb-3">Free Tools</h4>
                <ul className="space-y-2 text-sm text-gray-300">
                  <li><Link href="/calculator" className="hover:text-[#f59e0b]">FLSA Wage Calculator</Link></li>
                  <li><Link href="/laws" className="hover:text-[#f59e0b]">50-State Laws Database</Link></li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-3">Letter Package</h4>
                <ul className="space-y-2 text-sm text-gray-300">
                  <li><Link href="/letters" className="hover:text-[#f59e0b]">Get Your Letters ($12.99)</Link></li>
                  <li><Link href="/pricing" className="hover:text-[#f59e0b]">Pricing</Link></li>
                </ul>
              </div>
            </div>
            <div className="border-t border-gray-600 mt-8 pt-8 text-center text-sm text-gray-400">
              <p>This site provides general information only and does not constitute legal advice. Consult an attorney for your specific situation.</p>
              <p className="mt-2">© 2025 WageClaim. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  )
}
