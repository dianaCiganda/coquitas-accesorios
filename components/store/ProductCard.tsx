'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Minus, Plus, ShoppingBag } from 'lucide-react'
import { formatPrice } from '@/lib/format'
import { MAX_QUANTITY_PER_ITEM, getCategory } from '@/lib/products'
import type { Product } from '@/lib/types'
import { cn } from '@/lib/utils'
import { useCart } from './CartProvider'
import { primaryButton } from './button-styles'

export function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart()
  const [quantity, setQuantity] = useState(1)
  const category = getCategory(product.category)

  const handleAdd = () => {
    addItem(product, quantity)
    setQuantity(1)
  }

  return (
    <article className="group flex w-full flex-col overflow-hidden rounded-3xl border border-border/80 bg-card transition-all duration-300 hover:-translate-y-1.5 hover:border-blush hover:shadow-[0_26px_50px_-30px_rgba(46,42,40,0.45)]">
      <div className="relative aspect-[4/3] overflow-hidden bg-sand">
        <Image
          src={product.image}
          alt={product.imageAlt}
          fill
          sizes="(min-width: 1280px) 300px, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 92vw"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.05]"
        />
        <span
          className={cn(
            'absolute left-3 top-3 rounded-full px-2.5 py-1 text-xs font-semibold leading-none',
            category.badgeClassName,
          )}
        >
          {category.label}
        </span>
        {product.highlight && (
          <span className="absolute right-3 top-3 rounded-full bg-primary px-2.5 py-1 text-xs font-semibold leading-none text-primary-foreground">
            {product.highlight}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-balance font-serif text-xl font-semibold leading-snug text-ink">
          {product.name}
        </h3>
        <p className="mt-2 text-pretty text-sm leading-relaxed text-muted-foreground">
          {product.description}
        </p>

        <div className="mt-auto flex items-center justify-between gap-2 pt-5">
          <div className="flex flex-nowrap items-baseline gap-1.5 whitespace-nowrap">
            <p className="text-lg font-semibold tracking-tight text-ink">
              {formatPrice(product.price)}
            </p>
            {typeof product.oldPrice === 'number' && product.oldPrice > product.price && (
              <span className="text-xs text-muted-foreground line-through">
                {formatPrice(product.oldPrice)}
              </span>
            )}
          </div>

          <div
            role="group"
            aria-label={`Cantidad de ${product.name}`}
            className="flex shrink-0 items-center gap-1 rounded-full border border-border bg-background p-1"
          >
            <button
              type="button"
              onClick={() => setQuantity((current) => Math.max(1, current - 1))}
              disabled={quantity <= 1}
              aria-label={`Quitar una unidad de ${product.name}`}
              className="flex size-8 items-center justify-center rounded-full text-ink transition-colors hover:bg-sand disabled:cursor-not-allowed disabled:opacity-35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <Minus className="size-3.5" aria-hidden="true" />
            </button>
            <span
              className="w-5 text-center text-sm font-semibold tabular-nums text-ink"
              aria-live="polite"
            >
              {quantity}
            </span>
            <button
              type="button"
              onClick={() =>
                setQuantity((current) => Math.min(MAX_QUANTITY_PER_ITEM, current + 1))
              }
              disabled={quantity >= MAX_QUANTITY_PER_ITEM}
              aria-label={`Agregar una unidad de ${product.name}`}
              className="flex size-8 items-center justify-center rounded-full text-ink transition-colors hover:bg-sand disabled:cursor-not-allowed disabled:opacity-35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <Plus className="size-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <button
          type="button"
          onClick={handleAdd}
          className={`${primaryButton} mt-4 h-11 w-full px-4 text-sm`}
        >
          <ShoppingBag className="size-4" aria-hidden="true" />
          Agregar al carrito
        </button>
      </div>
    </article>
  )
}