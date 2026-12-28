import { NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import { db } from '../../../lib/db'
import type { RowDataPacket, ResultSetHeader } from 'mysql2'

function parseJsonArray(value: unknown): string[] {
  if (Array.isArray(value)) return value
  if (typeof value === 'string' && value.trim()) {
    try {
      const parsed = JSON.parse(value)
      return Array.isArray(parsed) ? parsed : []
    } catch {
      return []
    }
  }
  return []
}

export async function GET() {
  try {
    const [rows] = await db.query<RowDataPacket[]>(
      'SELECT * FROM products ORDER BY created_at DESC'
    )

    const products = rows.map((row) => ({
      id: String(row.id),
      title: row.title,
      category: row.category,
      price: Number(row.price),
      oldPrice: row.old_price ? Number(row.old_price) : undefined,
      description: row.description,
      details: row.details || '',
      variants: parseJsonArray(row.variants),
      badge: row.badge || undefined,
      inStock: Boolean(row.in_stock),
      mainImage: row.main_image,
      extraImages: parseJsonArray(row.extra_images),
    }))

    return NextResponse.json(products)
  } catch (error) {
    console.error('Error GET /api/products:', error)
    return NextResponse.json(
      { error: 'No se pudieron cargar los productos' },
      { status: 500 }
    )
  }
}

export async function POST(request: Request) {
  try {
    const cookieStore = await cookies()
    if (cookieStore.get('coquitas_admin')?.value !== 'authenticated') {
      return NextResponse.json({ error: 'No autorizado' }, { status: 401 })
    }

    const body = await request.json()

    const [result] = await db.execute<ResultSetHeader>(
      `INSERT INTO products
        (title, category, price, old_price, description, details, variants, badge, in_stock, main_image, extra_images)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        body.title,
        body.category,
        Number(body.price),
        body.oldPrice ? Number(body.oldPrice) : null,
        body.description,
        body.details || null,
        JSON.stringify(body.variants || []),
        body.badge || null,
        body.inStock ? 1 : 0,
        body.mainImage || '/images/hero.png',
        JSON.stringify(body.extraImages || []),
      ]
    )

    return NextResponse.json({ id: String(result.insertId) }, { status: 201 })
  } catch (error) {
    console.error('Error POST /api/products:', error)
    return NextResponse.json(
      { error: 'No se pudo guardar el producto' },
      { status: 500 }
    )
  }
}