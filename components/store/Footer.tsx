import { Camera, Flower2, MessageCircle } from 'lucide-react'
import { STORE_CONFIG } from '@/lib/store-config'
import { buildWhatsAppContactUrl } from '@/lib/whatsapp'

const FOOTER_LINKS = [
  { label: 'Catálogo', href: '#catalogo' },
  { label: 'Sobre Nosotros', href: '#nosotros' },
  { label: 'Cómo Comprar', href: '#como-comprar' },
]

const linkClassName =
  'rounded-sm text-sm text-cream/80 transition-colors hover:text-blush focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blush focus-visible:ring-offset-2 focus-visible:ring-offset-ink'

const socialClassName =
  'inline-flex h-11 items-center gap-2 rounded-full border border-cream/25 px-4 text-sm font-medium text-cream transition-all duration-200 hover:-translate-y-0.5 hover:border-blush hover:text-blush focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blush focus-visible:ring-offset-2 focus-visible:ring-offset-ink'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="rounded-t-[2.5rem] bg-ink text-cream">
      <div className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-5 lg:col-span-4">
            <div className="flex items-center gap-2.5">
              <span
                className="flex size-10 items-center justify-center rounded-full bg-blush text-ink"
                aria-hidden="true"
              >
                <Flower2 className="size-5" />
              </span>
              <span className="flex flex-col leading-none">
                <span className="font-serif text-2xl font-semibold tracking-tight text-cream">
                  Coquitas
                </span>
                <span className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.28em] text-blush">
                  Accesorios
                </span>
              </span>
            </div>
            <p className="mt-4 max-w-xs text-pretty text-sm leading-relaxed text-cream/75">
              Accesorios textiles cosidos a máquina, hechos de a uno en Argentina con telas elegidas
              con cariño.
            </p>
            <div className="mt-6 flex flex-wrap gap-2.5">
              <a
                href={STORE_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={socialClassName}
              >
                <Camera className="size-4" aria-hidden="true" />
                Instagram
                <span className="sr-only">{STORE_CONFIG.instagramHandle}</span>
              </a>
              <a
                href={buildWhatsAppContactUrl('Hola Coquitas Accesorios, quiero hacer una consulta.')}
                target="_blank"
                rel="noopener noreferrer"
                className={socialClassName}
              >
                <MessageCircle className="size-4" aria-hidden="true" />
                WhatsApp
              </a>
            </div>
          </div>

          <div className="md:col-span-3">
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-blush">
              Medios de pago
            </h2>
            <ul className="mt-4 flex flex-col gap-2 text-sm text-cream/80">
              {STORE_CONFIG.paymentMethods.map((method) => (
                <li key={method}>{method}</li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2 lg:col-span-3">
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-blush">
              Zona de envíos
            </h2>
            <p className="mt-4 text-pretty text-sm leading-relaxed text-cream/80">
              {STORE_CONFIG.deliverTo}. Enviamos por correo o mensajería y coordinamos entregas y
              retiros en zona por WhatsApp.
            </p>
          </div>

          <div className="md:col-span-2">
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-blush">
              Secciones
            </h2>
            <ul className="mt-4 flex flex-col items-start gap-2">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className={linkClassName}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-cream/15 pt-6 text-xs text-cream/65 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {STORE_CONFIG.name}. Todos los derechos reservados.</p>
          <p>Hecho a mano, con amor, en Argentina.</p>
        </div>
      </div>
    </footer>
  )
}
