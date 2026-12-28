'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import { MessageCircle, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react'
import { formatPrice } from '@/lib/format'
import { MAX_QUANTITY_PER_ITEM } from '@/lib/products'
import { buildWhatsAppOrderUrl } from '@/lib/whatsapp'
import { useCart } from './CartProvider'
import { primaryButton, whatsappButton } from './button-styles'

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'

function QuantityButton({
  label,
  onClick,
  disabled,
  children,
}: {
  label: string
  onClick: () => void
  disabled?: boolean
  children: React.ReactNode
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      className="flex size-8 items-center justify-center rounded-full text-ink transition-colors hover:bg-sand disabled:cursor-not-allowed disabled:opacity-35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      {children}
    </button>
  )
}

export function CartDrawer() {
  const {
    items,
    isOpen,
    itemCount,
    subtotal,
    increaseQuantity,
    decreaseQuantity,
    removeItem,
    clearCart,
    closeCart,
  } = useCart()
  const panelRef = useRef<HTMLDivElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!isOpen) return

    const previouslyFocused = document.activeElement as HTMLElement | null
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeCart()
        return
      }

      if (event.key !== 'Tab' || !panelRef.current) return

      const focusable = Array.from(
        panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
      ).filter((element) => element.getClientRects().length > 0)

      if (focusable.length === 0) return

      const first = focusable[0]
      const last = focusable[focusable.length - 1]

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousOverflow
      previouslyFocused?.focus({ preventScroll: true })
    }
  }, [isOpen, closeCart])

  const handleSendWhatsApp = () => {
    clearCart()
    closeCart()
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50">
      <div
        aria-hidden="true"
        onClick={closeCart}
        className="absolute inset-0 bg-ink/45 backdrop-blur-[2px] animate-fade-in"
      />

      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-title"
        className="absolute inset-y-0 right-0 flex h-dvh w-full max-w-md flex-col overflow-hidden bg-background shadow-2xl shadow-ink/30 animate-drawer-in sm:rounded-l-[2rem]"
      >
        <div className="flex items-center justify-between gap-4 border-b border-border px-5 py-5 sm:px-6">
          <div>
            <h2
              id="cart-title"
              className="font-serif text-2xl font-semibold tracking-tight text-ink"
            >
              Tu carrito
            </h2>
            <p className="mt-0.5 text-sm text-muted-foreground">
              {itemCount === 0
                ? 'Todavía no agregaste nada'
                : `${itemCount} ${itemCount === 1 ? 'producto' : 'productos'} seleccionados`}
            </p>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={closeCart}
            aria-label="Cerrar carrito"
            className="flex size-10 shrink-0 items-center justify-center rounded-full border border-border bg-card text-ink transition-colors hover:border-terracotta hover:text-terracotta-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <X className="size-5" aria-hidden="true" />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
            <span
              className="flex size-16 items-center justify-center rounded-full bg-blush-soft text-terracotta-deep"
              aria-hidden="true"
            >
              <ShoppingBag className="size-7" />
            </span>
            <h3 className="mt-5 font-serif text-2xl font-semibold text-ink">
              Tu carrito está vacío
            </h3>
            <p className="mt-2 max-w-xs text-pretty text-sm leading-relaxed text-muted-foreground">
              Recorré el catálogo y elegí tu primera pieza hecha a mano.
            </p>
            <a href="#catalogo" onClick={closeCart} className={`${primaryButton} mt-6 h-11 px-6 text-sm`}>
              Ver catálogo
            </a>
          </div>
        ) : (
          <>
            <ul className="flex-1 divide-y divide-border/70 overflow-y-auto overscroll-contain px-5 py-2 sm:px-6">
              {items.map(({ product, quantity }) => (
                <li key={product.id} className="flex gap-4 py-4">
                  <div className="relative size-20 shrink-0 overflow-hidden rounded-2xl bg-sand sm:size-24">
                    <Image
                      src={product.image}
                      alt={product.imageAlt}
                      fill
                      sizes="96px"
                      className="object-cover"
                    />
                  </div>

                  <div className="flex min-w-0 flex-1 flex-col">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <h3 className="text-pretty font-serif text-lg font-semibold leading-snug text-ink">
                          {product.name}
                        </h3>
                        <p className="mt-0.5 text-sm text-muted-foreground">
                          {formatPrice(product.price)} c/u
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItem(product.id)}
                        aria-label={`Eliminar ${product.name} del carrito`}
                        className="flex size-8 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        <Trash2 className="size-4" aria-hidden="true" />
                      </button>
                    </div>

                    <div className="mt-3 flex items-center justify-between gap-3">
                      <div
                        role="group"
                        aria-label={`Cantidad de ${product.name}`}
                        className="flex items-center gap-1 rounded-full border border-border bg-card p-1"
                      >
                        <QuantityButton
                          label={`Quitar una unidad de ${product.name}`}
                          onClick={() => decreaseQuantity(product.id)}
                          disabled={quantity <= 1}
                        >
                          <Minus className="size-3.5" aria-hidden="true" />
                        </QuantityButton>
                        <span
                          className="w-6 text-center text-sm font-semibold tabular-nums text-ink"
                          aria-live="polite"
                        >
                          {quantity}
                        </span>
                        <QuantityButton
                          label={`Agregar una unidad de ${product.name}`}
                          onClick={() => increaseQuantity(product.id)}
                          disabled={quantity >= MAX_QUANTITY_PER_ITEM}
                        >
                          <Plus className="size-3.5" aria-hidden="true" />
                        </QuantityButton>
                      </div>

                      <p className="text-sm font-semibold text-ink">
                        {formatPrice(product.price * quantity)}
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <div className="border-t border-border bg-card px-5 pb-6 pt-5 sm:px-6">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-medium text-ink">Subtotal</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    El envío se coordina por WhatsApp.
                  </p>
                </div>
                <p
                  className="font-serif text-3xl font-semibold tracking-tight text-ink"
                  aria-live="polite"
                >
                  {formatPrice(subtotal)}
                </p>
              </div>

              <a
                href={buildWhatsAppOrderUrl(items)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleSendWhatsApp}
                className={`${whatsappButton} mt-5 h-12 w-full px-5 text-base`}
              >
                <MessageCircle className="size-5" aria-hidden="true" />
                Finalizar pedido por WhatsApp
              </a>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={clearCart}
                  className="rounded-full px-1 py-1 text-xs font-medium text-muted-foreground underline-offset-4 transition-colors hover:text-ink hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  Vaciar carrito
                </button>
                <p className="text-xs text-muted-foreground">
                  Se abre WhatsApp con tu pedido ya escrito.
                </p>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  )
}