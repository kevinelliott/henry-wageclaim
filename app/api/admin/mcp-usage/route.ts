export const dynamic = 'force-dynamic'

import { NextRequest, NextResponse } from 'next/server'

function checkAdminKey(req: NextRequest): boolean {
  const key = req.headers.get('x-admin-key')
  return key === (process.env.ADMIN_KEY || 'dev-admin-key')
}

// In-memory MCP call log (persists per process instance)
export const mcpCallLog: { tool: string; params: unknown; timestamp: string }[] = []

export async function GET(req: NextRequest) {
  if (!checkAdminKey(req)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  return NextResponse.json({
    calls: mcpCallLog.slice(-100),
    total: mcpCallLog.length,
  })
}
