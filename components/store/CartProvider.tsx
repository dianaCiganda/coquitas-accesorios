'use client'

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { Check } from 'lucide-react'
import { MAX_QUANTITY_PER_ITEM } from '@/lib/products'
import type { CartItem, Product } from '@/lib/types'
import { getCartItemCount, getCartSubtotal } from '@/lib/whatsapp'

interface CartContextValue {
  items: CartItem[]
  isOpen: boolean
  itemCount: number
  subtotal: number
  lastAdded: { id: number; name: string } | null
  addItem: (product: Product, quantity: number) => void
  increaseQuantity: (productId: string) => void
  decreaseQuantity: (productId: string) => void
  removeItem: (productId: string) => void
  clearCart: () => void
  openCart: () => void
  closeCart: () => void
}

const CartContext = createContext<CartContextValue | null>(null)

export function useCart(): CartContextValue {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error('useCart debe usarse dentro de un CartProvider')
  }
  return context
}

function clampQuantity(quantity: number): number {
  return Math.min(Math.max(1, Math.floor(quantity)), MAX_QUANTITY_PER_ITEM)
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([])
  const [isOpen, setIsOpen] = useState(false)
  const [lastAdded, setLastAdded] = useState<{ id: number; name: string } | null>(null)

  const addItem = useCallback((product: Product, quantity: number) => {
    const amount = clampQuantity(quantity)
    setItems((current) => {
      const existing = current.find((item) => item.product.id === product.id)
      if (!existing) {
        return [...current, { product, quantity: amount }]
      }
      return current.map((item) =>
        item.product.id === product.id
          ? { ...item, quantity: clampQuantity(item.quantity + amount) }
          : item,
      )
    })
    setLastAdded({ id: Date.now(), name: product.name })
  }, [])

  const increaseQuantity = useCallback((productId: string) => {
    setItems((current) =>
      current.map((item) =>
        item.product.id === productId
          ? { ...item, quantity: clampQuantity(item.quantity + 1) }
          : item,
      ),
    )
  }, [])

  const decreaseQuantity = useCallback((productId: string) => {
    setItems((current) =>
      current.map((item) =>
        item.product.id === productId
          ? { ...item, quantity: clampQuantity(item.quantity - 1) }
          : item,
      ),
    )
  }, [])

  const removeItem = useCallback((productId: string) => {
    setItems((current) => current.filter((item) => item.product.id !== productId))
  }, [])

  const clearCart = useCallback(() => {
    setItems([])
  }, [])

  const openCart = useCallback(() => {
    setLastAdded(null)
    setIsOpen(true)
  }, [])

  const closeCart = useCallback(() => {
    setIsOpen(false)
  }, [])

  useEffect(() => {
    if (!lastAdded) return
    const timer = window.setTimeout(() => setLastAdded(null), 3200)
    return () => window.clearTimeout(timer)
  }, [lastAdded])

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      isOpen,
      itemCount: getCartItemCount(items),
      subtotal: getCartSubtotal(items),
      lastAdded,
      addItem,
      increaseQuantity,
      decreaseQuantity,
      removeItem,
      clearCart,
      openCart,
      closeCart,
    }),
    [
      items,
      isOpen,
      lastAdded,
      addItem,
      increaseQuantity,
      decreaseQuantity,
      removeItem,
      clearCart,
      openCart,
      closeCart,
    ],
  )

  return (
    <CartContext.Provider value={value}>
      {children}
      <div
        aria-live="polite"
        aria-atomic="true"
        className="pointer-events-none fixed inset-x-4 bottom-5 z-[60] flex justify-center sm:bottom-7"
      >
        {lastAdded && (
          <div
            key={lastAdded.id}
            className="pointer-events-auto flex max-w-[calc(100vw-2rem)] items-center gap-2.5 rounded-full border border-border bg-card py-1.5 pl-2 pr-2 shadow-xl shadow-ink/10 animate-fade-up"
          >
            <span
              className="flex size-9 shrink-0 items-center justify-center rounded-full bg-sage-soft text-sage-dark"
              aria-hidden="true"
            >
              <Check className="size-4" />
            </span>
            <p className="min-w-0 truncate text-sm font-medium text-ink">
              <span className="sr-only">{lastAdded.name} se agregó al carrito.</span>
              <span aria-hidden="true">Agregado al carrito</span>
            </p>
            <button
              type="button"
              onClick={openCart}
              className="shrink-0 rounded-full bg-ink px-3.5 py-2 text-xs font-semibold text-cream transition-colors hover:bg-terracotta-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card"
            >
              Ver carrito
            </button>
          </div>
        )}
      </div>
    </CartContext.Provider>
  )
}
