export const dynamic = 'force-dynamic'

import { NextRequest, NextResponse } from 'next/server'
import { createServiceClient } from '@/lib/supabase'

function checkAdminKey(req: NextRequest): boolean {
  const key = req.headers.get('x-admin-key')
  return key === (process.env.ADMIN_KEY || 'dev-admin-key')
}

export async function GET(req: NextRequest) {
  if (!checkAdminKey(req)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const db = createServiceClient()
    const [analysesRes, purchasesRes] = await Promise.all([
      db.from('wage_analyses').select('count', { count: 'exact', head: true }),
      db.from('purchases').select('amount_cents, status, created_at'),
    ])

    const purchases = purchasesRes.data || []
    const completed = purchases.filter(p => p.status === 'completed')
    const pending = purchases.filter(p => p.status === 'pending')
    const mrpCents = completed.reduce((sum, p) => sum + (p.amount_cents || 0), 0)

    return NextResponse.json({
      users: analysesRes.count || 0,
      purchases: completed.length,
      pendingPurchases: pending.length,
      mrpCents,
      mrpDollars: (mrpCents / 100).toFixed(2),
    })
  } catch (err) {
    console.error('Admin stats error:', err)
    return NextResponse.json({ error: 'Database error' }, { status: 500 })
  }
}
