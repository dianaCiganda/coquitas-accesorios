import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { DM_Sans, Fraunces } from 'next/font/google'
import { ThemeProvider } from 'next-themes'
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
    icon: '/images/coquitas-logo.jpg',
    shortcut: '/images/coquitas-logo.jpg',
    apple: '/images/coquitas-logo.jpg',
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#171016',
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
      suppressHydrationWarning
      className={`${fraunces.variable} ${dmSans.variable} bg-background text-foreground`}
    >
      <body className="font-sans antialiased">
        <script
          dangerouslySetInnerHTML={{
            __html: `
              if ('scrollRestoration' in history) {
                history.scrollRestoration = 'manual';
              }
              if (location.hash) {
                history.replaceState(null, '', location.pathname + location.search);
              }
              window.scrollTo(0, 0);
            `,
          }}
        />
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}