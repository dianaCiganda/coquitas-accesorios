import { CartDrawer } from '@/components/store/CartDrawer'
import { CartProvider } from '@/components/store/CartProvider'
import { Catalog } from '@/components/store/Catalog'
import { Footer } from '@/components/store/Footer'
import { Hero } from '@/components/store/Hero'
import { HowToBuy } from '@/components/store/HowToBuy'
import { Navbar } from '@/components/store/Navbar'
import { WhyUs } from '@/components/store/WhyUs'

export default function Page() {
  return (
    <CartProvider>
      <div className="flex min-h-dvh flex-col">
        <Navbar />
        <main className="flex-1">
          <Hero />
          <Catalog />
          <WhyUs />
          <HowToBuy />
        </main>
        <Footer />
      </div>
      <CartDrawer />
    </CartProvider>
  )
}
