import Image from 'next/image'
import { ArrowRight, MessageCircle, Truck } from 'lucide-react'
import { outlineButton, primaryButton } from './button-styles'

export function Hero() {
  return (
    <section id="inicio" aria-labelledby="hero-title">
      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 px-4 pb-16 pt-10 sm:px-6 sm:pt-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:px-8 lg:pb-24 lg:pt-20">
        <div className="max-w-2xl">
          <p
            className="inline-flex items-center gap-2 rounded-full border border-dashed border-terracotta/60 bg-card/70 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-terracotta-deep animate-fade-up sm:text-xs"
          >
            <span className="size-1.5 rounded-full bg-terracotta" aria-hidden="true" />
            Taller textil artesanal
          </p>

          <h1
            id="hero-title"
            className="mt-6 text-balance font-serif text-[2.6rem] font-semibold leading-[1.05] tracking-tight text-ink animate-fade-up sm:text-6xl lg:text-[4.1rem]"
            style={{ animationDelay: '80ms' }}
          >
            Accesorios hechos a mano con{' '}
            <span className="italic text-terracotta-deep">amor</span> y dedicación
          </h1>

          <p
            className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground animate-fade-up sm:text-lg"
            style={{ animationDelay: '160ms' }}
          >
            Scrunchies, almohadillas de semillas, bolsas serigrafiadas y neceseres cosidos a máquina
            con telas elegidas una por una. Piezas simples y lindas para acompañarte todos los días.
          </p>

          <div
            className="mt-8 flex flex-col gap-3 animate-fade-up sm:flex-row sm:items-center"
            style={{ animationDelay: '240ms' }}
          >
            <a href="#catalogo" className={`${primaryButton} h-12 px-7 text-base`}>
              Ver catálogo
              <ArrowRight
                className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
            <a href="#como-comprar" className={`${outlineButton} h-12 px-6 text-base`}>
              Cómo comprar
            </a>
          </div>

          <ul
            className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted-foreground animate-fade-up"
            style={{ animationDelay: '320ms' }}
          >
            <li className="flex items-center gap-2">
              <Truck className="size-4 text-terracotta-deep" aria-hidden="true" />
              Envíos a todo el país
            </li>
            <li className="flex items-center gap-2">
              <MessageCircle className="size-4 text-terracotta-deep" aria-hidden="true" />
              Pedidos por WhatsApp
            </li>
          </ul>
        </div>

        <div
          className="relative mx-auto w-full max-w-[24rem] animate-fade-up sm:max-w-[26rem] lg:max-w-[30rem] xl:max-w-[32rem]"
          style={{ animationDelay: '200ms' }}
        >
          <div className="relative aspect-[3/4] overflow-hidden rounded-t-full rounded-b-[2.75rem] border-[6px] border-card shadow-[0_36px_70px_-38px_rgba(46,42,40,0.55)] ring-1 ring-border/80">
            <Image
              src="/images/hero.png"
              alt="Accesorios textiles hechos a mano: scrunchies de satén rosa y lino salvia, un neceser acolchado floral y una bolsa de tela con flores serigrafiadas"
              fill
              priority
              sizes="(min-width: 1024px) 512px, (min-width: 640px) 416px, 88vw"
              className="object-cover transition-transform duration-700 ease-out hover:scale-[1.04]"
            />
          </div>

          <div className="absolute -left-3 bottom-8 flex size-24 -rotate-6 flex-col items-center justify-center rounded-full bg-blush text-center text-ink shadow-[0_18px_35px_-18px_rgba(46,42,40,0.6)] ring-4 ring-cream sm:-left-6 sm:bottom-12 sm:size-28">
            <span className="font-serif text-3xl font-semibold leading-none" aria-hidden="true">
              100%
            </span>
            <span className="mt-1 px-3 text-[10px] font-semibold uppercase leading-tight tracking-[0.14em]">
              Hecho a mano
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
