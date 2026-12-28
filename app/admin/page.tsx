'use client'

import { useState, useMemo, useEffect } from 'react'
import Link from 'next/link'
import {
  Plus,
  Pencil,
  Trash2,
  Search,
  Lock,
  LogOut,
  ImagePlus,
  X,
  Check,
  ArrowLeft,
  Package,
  Sparkles,
  Loader2,
} from 'lucide-react'

type Category = 'Scrunchies' | 'Almohadillas' | 'Bolsas' | 'Neceseres' | 'Otros'

interface AdminProduct {
  id: string
  title: string
  category: Category
  price: number
  oldPrice?: number
  description: string
  details: string
  variants: string[]
  badge?: string
  inStock: boolean
  mainImage: string
  extraImages: string[]
}

const CATEGORIES: Category[] = [
  'Scrunchies',
  'Almohadillas',
  'Bolsas',
  'Neceseres',
  'Otros',
]

const emptyForm = {
  title: '',
  category: 'Scrunchies' as Category,
  price: '',
  oldPrice: '',
  description: '',
  details: '',
  variants: '',
  badge: '',
  inStock: true,
  mainImage: '',
  extraImages: [] as string[],
}

async function uploadToCloudinary(file: File): Promise<string> {
  const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME
  const uploadPreset = process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET

  if (!cloudName || !uploadPreset) {
    throw new Error(
      'Faltan NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME o NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET en .env.local'
    )
  }

  const formData = new FormData()
  formData.append('file', file)
  formData.append('upload_preset', uploadPreset)

  const res = await fetch(
    `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
    {
      method: 'POST',
      body: formData,
    }
  )

  if (!res.ok) {
    throw new Error('No se pudo subir la imagen a Cloudinary')
  }

  const data = await res.json()
  return data.secure_url as string
}

export default function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [password, setPassword] = useState('')
  const [loginError, setLoginError] = useState('')
  const [isLoggingIn, setIsLoggingIn] = useState(false)

  const [products, setProducts] = useState<AdminProduct[]>([])
  const [isLoadingProducts, setIsLoadingProducts] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<string>('Todas')

  const [isFormOpen, setIsFormOpen] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [form, setForm] = useState(emptyForm)
  const [isUploadingImage, setIsUploadingImage] = useState(false)
  const [isSaving, setIsSaving] = useState(false)

  const fetchProducts = async () => {
    setIsLoadingProducts(true)
    try {
      const res = await fetch('/api/products', { cache: 'no-store' })
      if (!res.ok) throw new Error('Error al obtener productos')
      const data = await res.json()
      setProducts(
        Array.isArray(data)
          ? data.map((p) => ({
              ...p,
              id: String(p.id),
              price: Number(p.price),
              oldPrice: p.oldPrice ? Number(p.oldPrice) : undefined,
              details: p.details || '',
              variants: Array.isArray(p.variants) ? p.variants : [],
              extraImages: Array.isArray(p.extraImages) ? p.extraImages : [],
              inStock: Boolean(p.inStock),
            }))
          : []
      )
    } catch (error) {
      console.error(error)
    } finally {
      setIsLoadingProducts(false)
    }
  }

  useEffect(() => {
    if (isAuthenticated) {
      fetchProducts()
    }
  }, [isAuthenticated])

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!password.trim()) {
      setLoginError('Ingresá la contraseña del panel.')
      return
    }

    setIsLoggingIn(true)
    setLoginError('')

    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      })

      if (!res.ok) {
        const err = await res.json().catch(() => ({}))
        setLoginError(err.error || 'Contraseña incorrecta.')
        return
      }

      setIsAuthenticated(true)
      setPassword('')
    } catch {
      setLoginError('Error de conexión al validar la clave.')
    } finally {
      setIsLoggingIn(false)
    }
  }

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const matchesCategory =
        selectedCategory === 'Todas' || p.category === selectedCategory
      const matchesSearch =
        p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.description.toLowerCase().includes(searchQuery.toLowerCase())
      return matchesCategory && matchesSearch
    })
  }, [products, selectedCategory, searchQuery])

  const openCreateForm = () => {
    setEditingId(null)
    setForm(emptyForm)
    setIsFormOpen(true)
  }

  const openEditForm = (product: AdminProduct) => {
    setEditingId(product.id)
    setForm({
      title: product.title,
      category: product.category,
      price: String(product.price),
      oldPrice: product.oldPrice ? String(product.oldPrice) : '',
      description: product.description,
      details: product.details,
      variants: product.variants.join(', '),
      badge: product.badge || '',
      inStock: product.inStock,
      mainImage: product.mainImage,
      extraImages: product.extraImages,
    })
    setIsFormOpen(true)
  }

  const handleMainImageChange = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0]
    if (!file) return

    setIsUploadingImage(true)
    try {
      const url = await uploadToCloudinary(file)
      setForm((prev) => ({ ...prev, mainImage: url }))
    } catch (error) {
      alert(
        error instanceof Error
          ? error.message
          : 'No se pudo subir la imagen principal'
      )
    } finally {
      setIsUploadingImage(false)
    }
  }

  const handleExtraImagesChange = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const files = Array.from(e.target.files || [])
    if (!files.length) return

    setIsUploadingImage(true)
    try {
      const urls = await Promise.all(files.map((f) => uploadToCloudinary(f)))
      setForm((prev) => ({
        ...prev,
        extraImages: [...prev.extraImages, ...urls],
      }))
    } catch (error) {
      alert(
        error instanceof Error
          ? error.message
          : 'No se pudieron subir las fotos extra'
      )
    } finally {
      setIsUploadingImage(false)
    }
  }

  const removeExtraImage = (index: number) => {
    setForm((prev) => ({
      ...prev,
      extraImages: prev.extraImages.filter((_, i) => i !== index),
    }))
  }

  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.title.trim() || !form.price || isUploadingImage) return

    setIsSaving(true)

    const payload = {
      title: form.title.trim(),
      category: form.category,
      price: Number(form.price),
      oldPrice: form.oldPrice ? Number(form.oldPrice) : null,
      description: form.description.trim(),
      details: form.details.trim(),
      variants: form.variants
        .split(',')
        .map((v) => v.trim())
        .filter(Boolean),
      badge: form.badge.trim() || null,
      inStock: form.inStock,
      mainImage: form.mainImage || '/images/hero.png',
      extraImages: form.extraImages,
    }

    try {
      const url = editingId ? `/api/products/${editingId}` : '/api/products'
      const method = editingId ? 'PUT' : 'POST'

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })

      if (!res.ok) {
        const err = await res.json().catch(() => ({}))
        throw new Error(err.error || 'Error al guardar en la base de datos')
      }

      await fetchProducts()
      setIsFormOpen(false)
      setEditingId(null)
      setForm(emptyForm)
    } catch (error) {
      alert(
        error instanceof Error
          ? error.message
          : 'No se pudo guardar el producto'
      )
    } finally {
      setIsSaving(false)
    }
  }

  const toggleStock = async (product: AdminProduct) => {
    const nextStock = !product.inStock
    setProducts((prev) =>
      prev.map((item) =>
        item.id === product.id ? { ...item, inStock: nextStock } : item
      )
    )

    try {
      const res = await fetch(`/api/products/${product.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...product,
          inStock: nextStock,
        }),
      })

      if (!res.ok) {
        throw new Error('No se pudo actualizar el stock')
      }
    } catch {
      setProducts((prev) =>
        prev.map((item) =>
          item.id === product.id ? { ...item, inStock: product.inStock } : item
        )
      )
      alert('No se pudo cambiar el estado de stock en la base de datos.')
    }
  }

  const handleDelete = async (id: string, title: string) => {
    if (!window.confirm(`¿Eliminar "${title}" del catálogo?`)) return

    try {
      const res = await fetch(`/api/products/${id}`, {
        method: 'DELETE',
      })

      if (!res.ok) {
        throw new Error('No se pudo eliminar')
      }

      setProducts((prev) => prev.filter((item) => item.id !== id))
    } catch {
      alert('No se pudo eliminar el producto de la base de datos.')
    }
  }

  // --- PANTALLA DE LOGIN ---
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md rounded-3xl border border-border bg-card p-8 shadow-xl">
          <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/15 text-primary">
            <Lock className="h-7 w-7" />
          </div>

          <h2 className="text-center font-serif text-2xl font-semibold text-foreground">
            Panel de Administración
          </h2>
          <p className="mt-1.5 text-center text-sm text-muted-foreground">
            Coquitas Accesorios · Gestión de catálogo
          </p>

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-foreground">
                Contraseña
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Ingresá tu clave"
                className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
              />
              {loginError && (
                <p className="mt-1.5 text-xs text-destructive">{loginError}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={isLoggingIn}
              className="btn-glow w-full rounded-xl bg-primary py-3 text-sm font-semibold text-primary-foreground disabled:opacity-60"
            >
              {isLoggingIn ? 'Verificando...' : 'Ingresar al panel'}
            </button>
          </form>

          <div className="mt-6 text-center">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs text-muted-foreground transition hover:text-primary"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Volver a la tienda
            </Link>
          </div>
        </div>
      </div>
    )
  }

  // --- PANEL PRINCIPAL ---
  return (
    <div className="min-h-screen pb-16">
      <header className="glass-soft sticky top-0 z-30">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-3">
            <img
              src="/images/coquitas-logo.jpg"
              alt="Coquitas Accesorios"
              className="h-10 w-10 rounded-[12px] object-cover border border-border"
            />
            <div>
              <h2 className="font-serif text-lg font-semibold leading-tight text-foreground">
                Coquitas Admin
              </h2>
              <p className="text-xs text-muted-foreground">
                {products.length} productos en catálogo
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-card px-3 py-2 text-xs font-medium text-foreground transition hover:border-primary/50"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Ver tienda</span>
            </Link>

            <button
              onClick={() => setIsAuthenticated(false)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-card px-3 py-2 text-xs font-medium text-muted-foreground transition hover:text-destructive"
              title="Cerrar sesión"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Salir</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 pt-6 sm:px-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <button
            onClick={openCreateForm}
            className="btn-glow inline-flex items-center justify-center gap-2 rounded-2xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground"
          >
            <Plus className="h-4 w-4" />
            Nuevo producto
          </button>

          <div className="relative w-full sm:w-80">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar producto..."
              className="w-full rounded-2xl border border-input bg-card py-2.5 pl-10 pr-4 text-sm text-foreground outline-none transition focus:border-primary"
            />
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          {['Todas', ...CATEGORIES].map((cat) => {
            const active = selectedCategory === cat
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-full px-4 py-1.5 text-xs font-medium transition ${
                  active
                    ? 'bg-primary text-primary-foreground shadow-sm'
                    : 'border border-border bg-card text-muted-foreground hover:text-foreground'
                }`}
              >
                {cat}
              </button>
            )
          })}
        </div>

        {isLoadingProducts ? (
          <div className="mt-10 flex items-center justify-center gap-2 py-12 text-sm text-muted-foreground">
            <Loader2 className="h-5 w-5 animate-spin text-primary" />
            Cargando productos desde la base de datos...
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="mt-10 rounded-3xl border border-dashed border-border bg-card/60 p-12 text-center">
            <Package className="mx-auto h-10 w-10 text-muted-foreground" />
            <p className="mt-3 font-medium text-foreground">
              No hay productos para mostrar
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              Probá cambiar el filtro o cargá tu primer artículo con el botón
              &ldquo;Nuevo producto&rdquo;.
            </p>
          </div>
        ) : (
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="card-interactive flex flex-col justify-between rounded-3xl p-4"
              >
                <div>
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-muted">
                    <img
                      src={product.mainImage}
                      alt={product.title}
                      className="h-full w-full object-cover"
                    />
                    <span className="absolute left-2.5 top-2.5 rounded-full bg-background/90 px-2.5 py-1 text-[11px] font-medium text-foreground backdrop-blur">
                      {product.category}
                    </span>
                    {product.badge && (
                      <span className="absolute right-2.5 top-2.5 inline-flex items-center gap-1 rounded-full bg-primary px-2.5 py-1 text-[11px] font-semibold text-primary-foreground">
                        <Sparkles className="h-3 w-3" />
                        {product.badge}
                      </span>
                    )}
                  </div>

                  <div className="mt-3.5">
                    <h3 className="font-serif text-base font-semibold text-foreground leading-snug">
                      {product.title}
                    </h3>

                    <div className="mt-1 flex items-baseline gap-2">
                      <span className="text-lg font-bold text-primary">
                        ${product.price.toLocaleString('es-AR')}
                      </span>
                      {product.oldPrice && (
                        <span className="text-xs text-muted-foreground line-through">
                          ${product.oldPrice.toLocaleString('es-AR')}
                        </span>
                      )}
                    </div>

                    <p className="mt-1.5 line-clamp-2 text-xs text-muted-foreground">
                      {product.description}
                    </p>

                    {product.variants.length > 0 && (
                      <div className="mt-2.5 flex flex-wrap gap-1">
                        {product.variants.map((v) => (
                          <span
                            key={v}
                            className="rounded-md bg-secondary px-2 py-0.5 text-[11px] text-secondary-foreground"
                          >
                            {v}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-border pt-3">
                  <button
                    onClick={() => toggleStock(product)}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium transition ${
                      product.inStock
                        ? 'bg-emerald-500/15 text-emerald-400 hover:bg-emerald-500/25'
                        : 'bg-rose-500/15 text-rose-400 hover:bg-rose-500/25'
                    }`}
                  >
                    <span
                      className={`h-2 w-2 rounded-full ${
                        product.inStock ? 'bg-emerald-400' : 'bg-rose-400'
                      }`}
                    />
                    {product.inStock ? 'En stock' : 'Sin stock'}
                  </button>

                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => openEditForm(product)}
                      className="rounded-xl border border-border bg-background p-2 text-foreground transition hover:border-primary hover:text-primary"
                      title="Editar producto"
                    >
                      <Pencil className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(product.id, product.title)}
                      className="rounded-xl border border-border bg-background p-2 text-muted-foreground transition hover:border-destructive hover:text-destructive"
                      title="Eliminar producto"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* MODAL FORMULARIO */}
      {isFormOpen && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-0 backdrop-blur-xs sm:items-center sm:p-4">
          <div className="max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-t-3xl border border-border bg-card p-6 shadow-2xl sm:rounded-3xl">
            <div className="flex items-center justify-between border-b border-border pb-4">
              <h3 className="font-serif text-xl font-semibold text-foreground">
                {editingId ? 'Editar producto' : 'Nuevo producto'}
              </h3>
              <button
                onClick={() => setIsFormOpen(false)}
                className="rounded-xl p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSaveProduct} className="mt-5 space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-medium text-foreground">
                  Foto principal *
                </label>
                <div className="flex items-center gap-4">
                  {form.mainImage ? (
                    <img
                      src={form.mainImage}
                      alt="Vista previa"
                      className="h-20 w-20 rounded-2xl border border-border object-cover"
                    />
                  ) : (
                    <div className="flex h-20 w-20 items-center justify-center rounded-2xl border border-dashed border-border bg-muted text-muted-foreground">
                      <ImagePlus className="h-6 w-6" />
                    </div>
                  )}
                  <label className="cursor-pointer rounded-xl border border-border bg-background px-4 py-2.5 text-xs font-medium text-foreground transition hover:border-primary">
                    {isUploadingImage
                      ? 'Subiendo foto...'
                      : 'Seleccionar foto principal'}
                    <input
                      type="file"
                      accept="image/*"
                      disabled={isUploadingImage}
                      onChange={handleMainImageChange}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-foreground">
                  Fotos extra (opcional)
                </label>
                <div className="flex flex-wrap items-center gap-2.5">
                  {form.extraImages.map((img, idx) => (
                    <div key={idx} className="relative h-16 w-16">
                      <img
                        src={img}
                        alt={`Extra ${idx + 1}`}
                        className="h-full w-full rounded-xl border border-border object-cover"
                      />
                      <button
                        type="button"
                        onClick={() => removeExtraImage(idx)}
                        className="absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-destructive text-white shadow"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </div>
                  ))}
                  <label className="flex h-16 w-16 cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-border bg-muted/60 text-muted-foreground transition hover:border-primary hover:text-primary">
                    <Plus className="h-5 w-5" />
                    <span className="text-[10px]">Agregar</span>
                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      disabled={isUploadingImage}
                      onChange={handleExtraImagesChange}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-foreground">
                    Título del producto *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.title}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, title: e.target.value }))
                    }
                    placeholder="Ej: Scrunchie de Satén Lila"
                    className="w-full rounded-xl border border-input bg-background px-3.5 py-2.5 text-sm text-foreground outline-none focus:border-primary"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-foreground">
                    Categoría *
                  </label>
                  <select
                    value={form.category}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        category: e.target.value as Category,
                      }))
                    }
                    className="w-full rounded-xl border border-input bg-background px-3.5 py-2.5 text-sm text-foreground outline-none focus:border-primary"
                  >
                    {CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-foreground">
                    Precio en pesos (ARS) *
                  </label>
                  <input
                    type="number"
                    required
                    min={0}
                    value={form.price}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, price: e.target.value }))
                    }
                    placeholder="4500"
                    className="w-full rounded-xl border border-input bg-background px-3.5 py-2.5 text-sm text-foreground outline-none focus:border-primary"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-foreground">
                    Precio anterior (opcional, para promo)
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={form.oldPrice}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, oldPrice: e.target.value }))
                    }
                    placeholder="5500"
                    className="w-full rounded-xl border border-input bg-background px-3.5 py-2.5 text-sm text-foreground outline-none focus:border-primary"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-foreground">
                  Descripción corta *
                </label>
                <textarea
                  rows={2}
                  required
                  value={form.description}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      description: e.target.value,
                    }))
                  }
                  placeholder="Ej: Cosida a máquina en tela suave, ideal para uso diario."
                  className="w-full rounded-xl border border-input bg-background px-3.5 py-2.5 text-sm text-foreground outline-none focus:border-primary"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-foreground">
                  Detalles, medidas o materiales
                </label>
                <input
                  type="text"
                  value={form.details}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, details: e.target.value }))
                  }
                  placeholder="Ej: Diámetro 11 cm. Tela 100% algodón."
                  className="w-full rounded-xl border border-input bg-background px-3.5 py-2.5 text-sm text-foreground outline-none focus:border-primary"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-foreground">
                    Colores / Variantes (separados por coma)
                  </label>
                  <input
                    type="text"
                    value={form.variants}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, variants: e.target.value }))
                    }
                    placeholder="Rosa, Lila, Crudo"
                    className="w-full rounded-xl border border-input bg-background px-3.5 py-2.5 text-sm text-foreground outline-none focus:border-primary"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-foreground">
                    Etiqueta destacada (opcional)
                  </label>
                  <input
                    type="text"
                    value={form.badge}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, badge: e.target.value }))
                    }
                    placeholder="Nuevo / Más vendido"
                    className="w-full rounded-xl border border-input bg-background px-3.5 py-2.5 text-sm text-foreground outline-none focus:border-primary"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between rounded-2xl border border-border bg-background px-4 py-3">
                <div>
                  <p className="text-sm font-medium text-foreground">
                    Disponible en stock
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Si lo desactivás, aparece como agotado en la tienda
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setForm((prev) => ({ ...prev, inStock: !prev.inStock }))
                  }
                  className={`relative h-7 w-12 rounded-full transition ${
                    form.inStock ? 'bg-primary' : 'bg-muted'
                  }`}
                >
                  <span
                    className={`absolute top-1 h-5 w-5 rounded-full bg-white transition-all ${
                      form.inStock ? 'left-6' : 'left-1'
                    }`}
                  />
                </button>
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setIsFormOpen(false)}
                  className="rounded-xl border border-border px-4 py-2.5 text-sm font-medium text-muted-foreground hover:text-foreground"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={isSaving || isUploadingImage}
                  className="btn-glow inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground disabled:opacity-60"
                >
                  <Check className="h-4 w-4" />
                  {isSaving
                    ? 'Guardando...'
                    : editingId
                      ? 'Guardar cambios'
                      : 'Publicar producto'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}