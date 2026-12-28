'use client'

import { useMemo, useState } from 'react'
import { Search, X } from 'lucide-react'
import { CATEGORIES, PRODUCTS } from '@/lib/products'
import type { CategoryId } from '@/lib/types'
import { cn } from '@/lib/utils'
import { ProductCard } from './ProductCard'
import { outlineButton } from './button-styles'

function normalize(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
}

export function Catalog() {
  const [activeCategory, setActiveCategory] = useState<CategoryId>('todos')
  const [query, setQuery] = useState('')

  const filteredProducts = useMemo(() => {
    const normalizedQuery = normalize(query)
    return PRODUCTS.filter((product) => {
      const matchesCategory = activeCategory === 'todos' || product.category === activeCategory
      const matchesQuery =
        normalizedQuery.length === 0 || normalize(product.name).includes(normalizedQuery)
      return matchesCategory && matchesQuery
    })
  }, [activeCategory, query])

  const resetFilters = () => {
    setActiveCategory('todos')
    setQuery('')
  }

  return (
    <section id="catalogo" aria-labelledby="catalog-title" className="scroll-mt-24 py-16 sm:py-20 lg:py-24">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-terracotta-deep">
              Catálogo
            </p>
            <h2
              id="catalog-title"
              className="mt-3 text-balance font-serif text-3xl font-semibold leading-tight tracking-tight text-ink sm:text-4xl lg:text-5xl"
            >
              Piezas cosidas para todos los días
            </h2>
          </div>
          <p className="max-w-sm text-pretty text-sm leading-relaxed text-muted-foreground sm:text-right">
            Se hacen por encargo y en series chiquitas. ¿Buscás otro color o estampa? Escribinos y lo
            hacemos a tu gusto.
          </p>
        </div>

        <div className="mt-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="group"
            aria-label="Filtrar productos por categoría"
            className="flex flex-wrap gap-2"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category.id
              return (
                <button
                  key={category.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveCategory(category.id)}
                  className={cn(
                    'inline-flex h-10 items-center rounded-full border px-4 text-sm font-medium transition-all duration-200 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background active:scale-95',
                    isActive
                      ? 'border-primary bg-primary text-primary-foreground shadow-sm'
                      : 'border-border bg-card text-ink hover:-translate-y-0.5 hover:border-terracotta hover:text-terracotta-deep',
                  )}
                >
                  {category.label}
                </button>
              )
            })}
          </div>

          <div className="relative w-full lg:w-72">
            <label htmlFor="catalog-search" className="sr-only">
              Buscar productos por nombre
            </label>
            <Search
              className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
            <input
              id="catalog-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Buscar por nombre…"
              autoComplete="off"
              className="h-11 w-full rounded-full border border-border bg-card pl-11 pr-11 text-sm text-ink outline-none transition-colors placeholder:text-muted-foreground focus:border-terracotta focus-visible:ring-2 focus-visible:ring-ring/40"
            />
            {query.length > 0 && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Borrar búsqueda"
                className="absolute right-3 top-1/2 flex size-7 -translate-y-1/2 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-sand hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        <p className="mt-6 text-sm text-muted-foreground" aria-live="polite">
          {filteredProducts.length === 0
            ? 'Sin resultados'
            : `${filteredProducts.length} ${filteredProducts.length === 1 ? 'producto' : 'productos'}`}
        </p>

        {filteredProducts.length > 0 ? (
          <ul className="mt-5 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredProducts.map((product) => (
              <li key={product.id} className="flex">
                <ProductCard product={product} />
              </li>
            ))}
          </ul>
        ) : (
          <div className="mt-6 flex flex-col items-center justify-center rounded-3xl border border-dashed border-border bg-card/60 px-6 py-16 text-center">
            <span
              className="flex size-12 items-center justify-center rounded-full bg-sand text-terracotta-deep"
              aria-hidden="true"
            >
              <Search className="size-5" />
            </span>
            <h3 className="mt-4 font-serif text-2xl font-semibold text-ink">
              No encontramos esa pieza
            </h3>
            <p className="mt-2 max-w-sm text-pretty text-sm leading-relaxed text-muted-foreground">
              Probá con otro nombre o mirá todas las categorías. También podés escribirnos y la
              cosemos para vos.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className={`${outlineButton} mt-6 h-11 px-5 text-sm`}
            >
              Ver todo el catálogo
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
