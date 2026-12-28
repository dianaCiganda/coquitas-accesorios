import { formatPrice } from './format'
import { STORE_CONFIG } from './store-config'
import type { CartItem } from './types'

export function getCartSubtotal(items: CartItem[]): number {
  return items.reduce((total, item) => total + item.product.price * item.quantity, 0)
}

export function getCartItemCount(items: CartItem[]): number {
  return items.reduce((count, item) => count + item.quantity, 0)
}

/** Builds a wa.me link with the full order summary pre-written. */
export function buildWhatsAppOrderUrl(items: CartItem[]): string {
  const productLines = items.map(
    (item) =>
      `• ${item.quantity} × ${item.product.name} — ${formatPrice(item.product.price * item.quantity)}`,
  )

  const message = [
    `Hola ${STORE_CONFIG.name}, quiero hacer este pedido:`,
    '',
    ...productLines,
    '',
    `Total: ${formatPrice(getCartSubtotal(items))}`,
    '',
    '¿Me confirman disponibilidad, envío y forma de pago? ¡Gracias!',
  ].join('\n')

  return `https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`
}

export function buildWhatsAppContactUrl(message: string): string {
  return `https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`
}
