import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { DM_Sans, Fraunces } from 'next/font/google'
import './globals.css'

const fraunces = Fraunces({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  variable: '--font-fraunces',
  display: 'swap',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  display: 'swap',
})

const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : 'http://localhost:3000'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'Coquitas Accesorios | Accesorios textiles hechos a mano',
  description:
    'Scrunchies, almohadillas con semillas, bolsas serigrafiadas y neceseres cosidos a máquina. Accesorios hechos a mano con amor y dedicación. Hacé tu pedido por WhatsApp.',
  generator: 'v0.app',
  keywords: [
    'accesorios artesanales',
    'scrunchies',
    'colas para el pelo',
    'almohadillas con semillas',
    'bolsas de tela serigrafiadas',
    'neceseres',
    'regalos hechos a mano',
  ],
  openGraph: {
    title: 'Coquitas Accesorios',
    description: 'Accesorios hechos a mano con amor y dedicación.',
    type: 'website',
    locale: 'es_AR',
    siteName: 'Coquitas Accesorios',
    images: [
      {
        url: '/images/hero.png',
        width: 864,
        height: 1152,
        alt: 'Accesorios textiles artesanales de Coquitas Accesorios',
      },
    ],
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#faf7f5',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="es"
      className={`${fraunces.variable} ${dmSans.variable} bg-background text-foreground`}
    >
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
