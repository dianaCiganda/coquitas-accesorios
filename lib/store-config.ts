/**
 * Datos de contacto y envíos de la tienda.
 * Reemplazá el número de WhatsApp y el usuario de Instagram por los reales de Coquitas Accesorios.
 */
export const STORE_CONFIG = {
  name: 'Coquitas Accesorios',
  /** Número de WhatsApp en formato internacional, solo dígitos (ej: 5491123456789) */
whatsappNumber: '5492914310289',
  instagramHandle: '@coquitas.accesorios',
  instagramUrl: 'https://www.instagram.com/coquitas.accesorios26/',
  deliverTo: 'Envíos a todo el país',
  paymentMethods: ['Efectivo', 'Transferencia bancaria', 'Mercado Pago'],
} as const
