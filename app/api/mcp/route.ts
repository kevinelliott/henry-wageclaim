export const dynamic = 'force-dynamic'

import { NextRequest, NextResponse } from 'next/server'
import { STATE_WAGE_DATA, FEDERAL_MINIMUM_WAGE } from '@/lib/state-wage-data'

const MCP_TOOLS = [
  {
    name: 'get_state_wage_law',
    description: 'Get wage law information for a specific US state including minimum wage, overtime rules, and statute of limitations.',
    inputSchema: {
      type: 'object',
      properties: {
        state: { type: 'string', description: 'Two-letter state abbreviation (e.g. CA, NY, TX)' },
      },
      required: ['state'],
    },
  },
  {
    name: 'calculate_back_wages',
    description: 'Calculate unpaid back wages and FLSA liquidated damages for an overtime violation.',
    inputSchema: {
      type: 'object',
      properties: {
        hourlyRate: { type: 'number', description: 'Hourly rate of pay' },
        hoursWorkedPerWeek: { type: 'number', description: 'Actual hours worked per week' },
        hoursPaidPerWeek: { type: 'number', description: 'Hours actually paid for per week' },
        weeks: { type: 'number', description: 'Number of weeks the violation occurred' },
      },
      required: ['hourlyRate', 'hoursWorkedPerWeek', 'hoursPaidPerWeek', 'weeks'],
    },
  },
  {
    name: 'list_all_states',
    description: 'List all 50 US states with their minimum wage and basic wage law info.',
    inputSchema: {
      type: 'object',
      properties: {},
      required: [],
    },
  },
]

function handleTool(name: string, params: Record<string, unknown>) {
  if (name === 'get_state_wage_law') {
    const abbr = (params.state as string || '').toUpperCase()
    const data = STATE_WAGE_DATA[abbr]
    if (!data) {
      return { error: `State '${abbr}' not found. Use a two-letter abbreviation like CA, NY, TX.` }
    }
    return {
      state: data.state,
      abbreviation: data.abbreviation,
      minimumWage: data.minimumWage,
      federalMinimumWage: FEDERAL_MINIMUM_WAGE,
      overtimeRules: data.overtimeRules,
      dailyOvertime: data.dailyOvertime || false,
      statOfLimitations: data.statOfLimitations,
      agencyName: data.agencyName,
      agencyUrl: data.agencyUrl,
      keyStatute: data.keyStatute,
      penalties: data.penalties,
      specialRules: data.specialRules || null,
    }
  }

  if (name === 'calculate_back_wages') {
    const rate = parseFloat(params.hourlyRate as string)
    const worked = parseFloat(params.hoursWorkedPerWeek as string)
    const paid = parseFloat(params.hoursPaidPerWeek as string)
    const weeks = parseFloat(params.weeks as string)

    const regularHoursOwed = Math.max(0, Math.min(worked, 40) - Math.min(paid, 40))
    const overtimeWorked = Math.max(0, worked - 40)
    const overtimePaid = Math.max(0, paid - 40)
    const overtimeOwed = Math.max(0, overtimeWorked - overtimePaid)

    const weeklyRegular = regularHoursOwed * rate
    const weeklyOvertime = overtimeOwed * rate * 1.5
    const backWages = (weeklyRegular + weeklyOvertime) * weeks
    const liquidatedDamages = backWages
    const total = backWages + liquidatedDamages

    return {
      backWages: Math.round(backWages * 100) / 100,
      liquidatedDamages: Math.round(liquidatedDamages * 100) / 100,
      total: Math.round(total * 100) / 100,
      breakdown: {
        weeklyRegularOwed: Math.round(weeklyRegular * 100) / 100,
        weeklyOvertimeOwed: Math.round(weeklyOvertime * 100) / 100,
        weeks,
      },
      statute: 'FLSA 29 U.S.C. § 216(b) — liquidated damages equal to unpaid wages',
    }
  }

  if (name === 'list_all_states') {
    return {
      states: Object.values(STATE_WAGE_DATA).map(s => ({
        state: s.state,
        abbreviation: s.abbreviation,
        minimumWage: s.minimumWage,
        overtimeRules: s.overtimeRules,
        statOfLimitations: s.statOfLimitations,
      })),
      federalMinimumWage: FEDERAL_MINIMUM_WAGE,
    }
  }

  return { error: `Unknown tool: ${name}` }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { jsonrpc, id, method, params } = body

    if (jsonrpc !== '2.0') {
      return NextResponse.json({ jsonrpc: '2.0', id: null, error: { code: -32600, message: 'Invalid JSON-RPC version' } })
    }

    if (method === 'initialize') {
      return NextResponse.json({
        jsonrpc: '2.0',
        id,
        result: {
          protocolVersion: '2024-11-05',
          capabilities: { tools: {} },
          serverInfo: { name: 'wageclaim-mcp', version: '1.0.0' },
        },
      })
    }

    if (method === 'tools/list') {
      return NextResponse.json({
        jsonrpc: '2.0',
        id,
        result: { tools: MCP_TOOLS },
      })
    }

    if (method === 'tools/call') {
      const toolName = params?.name as string
      const toolParams = (params?.arguments || {}) as Record<string, unknown>

      if (!toolName) {
        return NextResponse.json({
          jsonrpc: '2.0',
          id,
          error: { code: -32602, message: 'Missing tool name' },
        })
      }

      const result = handleTool(toolName, toolParams)

      return NextResponse.json({
        jsonrpc: '2.0',
        id,
        result: {
          content: [{ type: 'text', text: JSON.stringify(result, null, 2) }],
        },
      })
    }

    return NextResponse.json({
      jsonrpc: '2.0',
      id,
      error: { code: -32601, message: `Method not found: ${method}` },
    })
  } catch (err) {
    console.error('MCP error:', err)
    return NextResponse.json({
      jsonrpc: '2.0',
      id: null,
      error: { code: -32700, message: 'Parse error' },
    })
  }
}

export async function GET() {
  return NextResponse.json({
    name: 'WageClaim MCP Server',
    version: '1.0.0',
    description: 'Model Context Protocol server for FLSA wage law data and calculations',
    protocol: 'JSON-RPC 2.0',
    endpoint: '/api/mcp',
    tools: MCP_TOOLS.map(t => t.name),
  })
}
