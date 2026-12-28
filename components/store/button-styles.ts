export const buttonBase =
  'group inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all duration-200 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50'

export const primaryButton = `${buttonBase} bg-primary text-primary-foreground shadow-lg shadow-primary/20 hover:-translate-y-0.5 hover:bg-terracotta-dark hover:shadow-xl hover:shadow-primary/25 active:translate-y-0 active:scale-[0.98]`

export const outlineButton = `${buttonBase} border border-border bg-card text-ink hover:-translate-y-0.5 hover:border-terracotta hover:text-terracotta-deep active:translate-y-0 active:scale-[0.98]`

export const whatsappButton = `${buttonBase} bg-sage-deep text-cream shadow-lg shadow-sage-deep/25 hover:-translate-y-0.5 hover:bg-sage-dark active:translate-y-0 active:scale-[0.99]`
