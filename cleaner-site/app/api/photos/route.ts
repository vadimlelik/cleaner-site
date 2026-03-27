import { NextResponse } from 'next/server'
import fs from 'fs'
import path from 'path'

const DATA_FILE = path.join(process.cwd(), 'data', 'photos.json')

function ensureDataDir() {
  const dir = path.join(process.cwd(), 'data')
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true })
  if (!fs.existsSync(DATA_FILE)) fs.writeFileSync(DATA_FILE, JSON.stringify([]))
}

export async function GET() {
  try {
    ensureDataDir()
    const raw = fs.readFileSync(DATA_FILE, 'utf-8')
    const photos = JSON.parse(raw)
    return NextResponse.json(photos)
  } catch {
    return NextResponse.json([])
  }
}

export async function POST(request: Request) {
  try {
    ensureDataDir()
    const body = await request.json()
    const raw = fs.readFileSync(DATA_FILE, 'utf-8')
    const photos = JSON.parse(raw)
    const newPhoto = { ...body, id: Date.now().toString(), createdAt: new Date().toISOString() }
    photos.push(newPhoto)
    fs.writeFileSync(DATA_FILE, JSON.stringify(photos, null, 2))
    return NextResponse.json(newPhoto, { status: 201 })
  } catch {
    return NextResponse.json({ error: 'Failed to save photo' }, { status: 500 })
  }
}

export async function DELETE(request: Request) {
  try {
    ensureDataDir()
    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')
    const raw = fs.readFileSync(DATA_FILE, 'utf-8')
    let photos = JSON.parse(raw)
    photos = photos.filter((p: { id: string }) => p.id !== id)
    fs.writeFileSync(DATA_FILE, JSON.stringify(photos, null, 2))
    return NextResponse.json({ success: true })
  } catch {
    return NextResponse.json({ error: 'Failed to delete' }, { status: 500 })
  }
}
