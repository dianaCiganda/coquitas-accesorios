/** Formats an amount in Argentine pesos, e.g. 6900 -> "$ 6.900". */
export function formatPrice(value: number): string {
  const rounded = Math.round(value)
  const withThousands = String(rounded).replace(/\B(?=(\d{3})+(?!\d))/g, '.')
  return `$ ${withThousands}`
}
