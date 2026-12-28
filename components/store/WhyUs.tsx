import { HeartHandshake, Scissors, Truck } from 'lucide-react'

const REASONS = [
  {
    icon: Scissors,
    title: 'Confección artesanal a máquina',
    text: 'Cortamos y cosemos cada pieza en nuestro taller, con terminaciones revisadas una por una.',
  },
  {
    icon: HeartHandshake,
    title: 'Materiales nobles y personalizados',
    text: 'Elegimos telas y semillas de calidad. Podés pedir colores, estampas o aromas a tu gusto.',
  },
  {
    icon: Truck,
    title: 'Envíos y atención directa',
    text: 'Te respondemos por WhatsApp de persona a persona y coordinamos el envío puerta a puerta.',
  },
]

export function WhyUs() {
  return (
    <section id="nosotros" aria-labelledby="why-title" className="scroll-mt-24 pb-16 sm:pb-20 lg:pb-24">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-[2.5rem] bg-sand px-5 py-12 sm:px-10 sm:py-14 lg:px-14 lg:py-16">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-terracotta-deep">
              Sobre nosotros
            </p>
            <h2
              id="why-title"
              className="mt-3 text-balance font-serif text-3xl font-semibold leading-tight tracking-tight text-ink sm:text-4xl lg:text-5xl"
            >
              Hecho a mano, de principio a fin
            </h2>
            <p className="mt-4 text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
              Coquitas nació en casa, con una máquina de coser y ganas de hacer cosas lindas. Sin
              producción en serie: elegimos cada tela, cortamos, cosemos y controlamos cada pieza
              para que llegue impecable a tus manos.
            </p>
          </div>

          <div className="mt-10 flex items-center gap-4">
            <h3 className="shrink-0 text-xs font-semibold uppercase tracking-[0.22em] text-ink">
              Por qué elegirnos
            </h3>
            <span className="h-px flex-1 bg-ink/10" aria-hidden="true" />
          </div>

          <ul className="mt-5 grid gap-4 sm:gap-5 md:grid-cols-3">
            {REASONS.map(({ icon: Icon, title, text }) => (
              <li
                key={title}
                className="flex flex-col rounded-3xl border border-border/70 bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-blush hover:shadow-[0_22px_40px_-28px_rgba(46,42,40,0.4)] sm:p-7"
              >
                <span
                  className="flex size-12 items-center justify-center rounded-2xl bg-blush-soft text-terracotta-deep"
                  aria-hidden="true"
                >
                  <Icon className="size-5" />
                </span>
                <h4 className="mt-5 text-balance font-serif text-xl font-semibold leading-snug text-ink">
                  {title}
                </h4>
                <p className="mt-2 text-pretty text-sm leading-relaxed text-muted-foreground">
                  {text}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
