export type ProductCategory = 'colas' | 'almohadillas' | 'bolsas' | 'otros'

export type CategoryId = ProductCategory | 'todos'

export interface Category {
  id: CategoryId
  label: string
  /** Soft badge styling used on product cards */
  badgeClassName: string
}

export interface Product {
  id: string
  name: string
  category: ProductCategory
  description: string
  /** Price in Argentine pesos */
  price: number
  oldPrice?: number
  image: string
  imageAlt: string
  highlight?: string
}

export interface CartItem {
  product: Product
  quantity: number
}
