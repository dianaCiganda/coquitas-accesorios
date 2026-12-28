import type { Category, Product, ProductCategory } from './types'

export const MAX_QUANTITY_PER_ITEM = 10

export const CATEGORIES: Category[] = [
  { id: 'todos', label: 'Todos', badgeClassName: '' },
  { id: 'colas', label: 'Colas para el pelo', badgeClassName: 'bg-blush text-ink' },
  {
    id: 'almohadillas',
    label: 'Almohadillas con semillas',
    badgeClassName: 'bg-sage-soft text-ink',
  },
  {
    id: 'bolsas',
    label: 'Bolsas serigrafiadas',
    badgeClassName: 'bg-terracotta-soft text-ink',
  },
  { id: 'otros', label: 'Otros accesorios', badgeClassName: 'bg-card text-ink ring-1 ring-border' },
]

export function getCategory(id: ProductCategory): Category {
  return CATEGORIES.find((category) => category.id === id) ?? CATEGORIES[1]
}

export const PRODUCTS: Product[] = [
  {
    id: 'pack-scrunchies-lino',
    name: 'Pack de 3 scrunchies de lino',
    category: 'colas',
    description: 'Lino lavado en tres tonos: natural, salvia y rosa empolvado. 12 cm de diámetro.',
    price: 6900,
    image: '/images/scrunchies-lino.png',
    imageAlt:
      'Tres scrunchies de lino natural, verde salvia y rosa empolvado sobre una superficie crema',
    highlight: 'Más vendido',
  },
  {
    id: 'scrunchie-satin-rosa',
    name: 'Scrunchie de satén rosa',
    category: 'colas',
    description: 'Satén rosa empolvado con elástica reforzada. Suave en el pelo, ideal para todos los días.',
    price: 3400,
    image: '/images/scrunchie-satin.png',
    imageAlt: 'Scrunchie de satén rosa empolvado junto a una cinta de lino terracota',
  },
  {
    id: 'almohadilla-lino-termica',
    name: 'Almohadilla térmica de lino',
    category: 'almohadillas',
    description: 'Semillas de lino y aroma a lavanda. Se calienta en microondas. Medida: 22 × 40 cm.',
    price: 9800,
    image: '/images/almohadilla-termica.png',
    imageAlt:
      'Almohadilla térmica de lino natural rellena de semillas, junto a una cuchara con semillas de lino',
    highlight: 'Favorito',
  },
  {
    id: 'almohadilla-aromatica-lavanda',
    name: 'Almohadilla aromática de lavanda',
    category: 'almohadillas',
    description: 'Semillas de lavanda y arroz, con borde bordado. Aroma relajante. Medida: 20 × 35 cm.',
    price: 9200,
    image: '/images/almohadilla-lavanda.png',
    imageAlt:
      'Almohadilla de lino verde salvia rellena de lavanda junto a ramitas de lavanda seca',
  },
  {
    id: 'bolsa-flores',
    name: 'Bolsa de tela “Flores”',
    category: 'bolsas',
    description: 'Algodón crudo con flores serigrafiadas a mano en terracota y rosa. Medida: 38 × 42 cm.',
    price: 7800,
    image: '/images/bolsa-flores.png',
    imageAlt:
      'Bolsa de tela de algodón crudo con flores silvestres serigrafiadas, colgada de un gancho de madera',
  },
  {
    id: 'bolsa-tote-sol',
    name: 'Bolsa tote “Sol”',
    category: 'bolsas',
    description: 'Tote de algodón natural con sol serigrafiado y tiradores largos. Medida: 40 × 42 cm.',
    price: 8500,
    image: '/images/bolsa-sol.png',
    imageAlt: 'Bolsa tote de algodón natural con un sol terracota serigrafiado sobre una mesa crema',
  },
  {
    id: 'neceser-acolchado-floral',
    name: 'Neceser acolchado floral',
    category: 'otros',
    description: 'Tela floral rosa empolvado, acolchado y forro interior. Cierre con tirador. Medida: 24 × 15 cm.',
    price: 8200,
    image: '/images/neceser.png',
    imageAlt:
      'Neceser acolchado de tela floral rosa con cierre metálico y tirador verde salvia',
  },
  {
    id: 'vincha-lino-anudada',
    name: 'Vincha anudada de lino',
    category: 'otros',
    description: 'Lino lavado en terracota con moño anudado a mano. Talle único.',
    price: 4500,
    image: '/images/vincha.png',
    imageAlt: 'Vincha de lino terracota con moño anudado junto a un carretel de hilo rosa',
  },
]
