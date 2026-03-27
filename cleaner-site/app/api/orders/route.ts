import { NextResponse } from 'next/server'
import fs from 'fs'
import path from 'path'

const DATA_FILE = path.join(process.cwd(), 'data', 'orders.json')

function ensureDataDir() {
  const dir = path.join(process.cwd(), 'data')
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true })
  if (!fs.existsSync(DATA_FILE)) fs.writeFileSync(DATA_FILE, JSON.stringify([]))
}

export async function GET() {
  try {
    ensureDataDir()
    const raw = fs.readFileSync(DATA_FILE, 'utf-8')
    const orders = JSON.parse(raw)
    return NextResponse.json(orders)
  } catch {
    return NextResponse.json([])
  }
}

export async function POST(request: Request) {
  try {
    ensureDataDir()
    const body = await request.json()
    const raw = fs.readFileSync(DATA_FILE, 'utf-8')
    const orders = JSON.parse(raw)
    const newOrder = {
      ...body,
      id: Date.now().toString(),
      status: 'new',
      createdAt: new Date().toISOString(),
    }
    orders.unshift(newOrder)
    fs.writeFileSync(DATA_FILE, JSON.stringify(orders, null, 2))
    return NextResponse.json(newOrder, { status: 201 })
  } catch {
    return NextResponse.json({ error: 'Failed to save order' }, { status: 500 })
  }
}

export async function PATCH(request: Request) {
  try {
    ensureDataDir()
    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')
    const body = await request.json()
    const raw = fs.readFileSync(DATA_FILE, 'utf-8')
    let orders = JSON.parse(raw)
    orders = orders.map((o: { id: string }) => o.id === id ? { ...o, ...body } : o)
    fs.writeFileSync(DATA_FILE, JSON.stringify(orders, null, 2))
    return NextResponse.json({ success: true })
  } catch {
    return NextResponse.json({ error: 'Failed to update' }, { status: 500 })
  }
}
