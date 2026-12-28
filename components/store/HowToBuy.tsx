import { ArrowRight, MessageCircle } from 'lucide-react'
import { buildWhatsAppContactUrl } from '@/lib/whatsapp'
import { outlineButton, primaryButton } from './button-styles'

const STEPS = [
  {
    title: 'Armá tu carrito',
    text: 'Agregá las piezas que te gusten con la cantidad que quieras. El subtotal se calcula solo.',
  },
  {
    title: 'Enviá tu pedido por WhatsApp',
    text: 'Al finalizar tu compra se abre WhatsApp con el detalle de los productos y el total ya escrito.',
  },
  {
    title: 'Coordinamos pago y entrega',
    text: 'Te confirmamos disponibilidad, forma de pago y envío o retiro. Cada pedido se prepara por encargo.',
  },
]

export function HowToBuy() {
  return (
    <section
      id="como-comprar"
      aria-labelledby="how-title"
      className="scroll-mt-24 border-y border-border/70 bg-card/60 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-terracotta-deep">
            Cómo comprar
          </p>
          <h2
            id="how-title"
            className="mt-3 text-balance font-serif text-3xl font-semibold leading-tight tracking-tight text-ink sm:text-4xl lg:text-5xl"
          >
            Tu pedido, en tres pasos simples
          </h2>
          <p className="mt-4 text-pretty text-base leading-relaxed text-muted-foreground">
            Sin cuentas ni pagos online: armás el carrito, nos escribís y terminamos de coordinar
            todo por WhatsApp.
          </p>
        </div>

        <ol className="mt-10 grid gap-4 sm:gap-5 md:grid-cols-3">
          {STEPS.map((step, index) => (
            <li
              key={step.title}
              className="flex flex-col rounded-3xl border border-border/80 bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-blush hover:shadow-[0_22px_40px_-28px_rgba(46,42,40,0.4)] sm:p-8"
            >
              <span
                className="flex size-11 items-center justify-center rounded-full bg-blush font-serif text-xl font-semibold leading-none text-ink"
                aria-hidden="true"
              >
                {index + 1}
              </span>
              <h3 className="mt-5 text-balance font-serif text-xl font-semibold leading-snug text-ink">
                <span className="sr-only">Paso {index + 1}: </span>
                {step.title}
              </h3>
              <p className="mt-2 text-pretty text-sm leading-relaxed text-muted-foreground">
                {step.text}
              </p>
            </li>
          ))}
        </ol>

        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a href="#catalogo" className={`${primaryButton} h-12 px-7 text-base`}>
            Ver catálogo
            <ArrowRight
              className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </a>
          <a
            href={buildWhatsAppContactUrl('Hola Coquitas Accesorios, tengo una consulta.')}
            target="_blank"
            rel="noopener noreferrer"
            className={`${outlineButton} h-12 px-6 text-base`}
          >
            <MessageCircle className="size-4" aria-hidden="true" />
            ¿Dudas? Escribinos
          </a>
        </div>
      </div>
    </section>
  )
}
