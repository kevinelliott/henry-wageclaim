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
      db.from('purchases').select('amount_cents, status'),
    ])

    const totalAnalyses = analysesRes.count || 0
    const purchases = purchasesRes.data || []
    const completedPurchases = purchases.filter(p => p.status === 'completed')
    const mrp = completedPurchases.reduce((sum, p) => sum + (p.amount_cents || 0), 0)

    return NextResponse.json({
      app: 'henry-wageclaim',
      description: 'FLSA Wage Recovery Toolkit — Admin Overview',
      stats: {
        totalAnalyses,
        totalPurchases: completedPurchases.length,
        mrpCents: mrp,
        mrpDollars: (mrp / 100).toFixed(2),
      },
      routes: [
        'GET /api/admin — this overview',
        'GET /api/admin/stats — detailed counts',
        'GET /api/admin/users — paginated analysis list',
        'GET /api/admin/subscriptions — purchase list',
        'GET /api/admin/mcp-usage — MCP call log',
      ],
    })
  } catch (err) {
    console.error('Admin error:', err)
    return NextResponse.json({ error: 'Database error' }, { status: 500 })
  }
}
