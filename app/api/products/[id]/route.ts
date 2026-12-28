import { NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import { db } from '@/lib/db'

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const cookieStore = await cookies()
    if (cookieStore.get('coquitas_admin')?.value !== 'authenticated') {
      return NextResponse.json({ error: 'No autorizado' }, { status: 401 })
    }

    const { id } = await params
    const body = await request.json()

    await db.execute(
      `UPDATE products SET
        title = ?,
        category = ?,
        price = ?,
        old_price = ?,
        description = ?,
        details = ?,
        variants = ?,
        badge = ?,
        in_stock = ?,
        main_image = ?,
        extra_images = ?
       WHERE id = ?`,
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
        id,
      ]
    )

    return NextResponse.json({ ok: true })
  } catch (error) {
    console.error('Error PUT /api/products/[id]:', error)
    return NextResponse.json(
      { error: 'No se pudo actualizar el producto' },
      { status: 500 }
    )
  }
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const cookieStore = await cookies()
    if (cookieStore.get('coquitas_admin')?.value !== 'authenticated') {
      return NextResponse.json({ error: 'No autorizado' }, { status: 401 })
    }

    const { id } = await params
    await db.execute('DELETE FROM products WHERE id = ?', [id])

    return NextResponse.json({ ok: true })
  } catch (error) {
    console.error('Error DELETE /api/products/[id]:', error)
    return NextResponse.json(
      { error: 'No se pudo eliminar el producto' },
      { status: 500 }
    )
  }
}