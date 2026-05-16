import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { bestSellers } from '@/data/products'
import ProductCard from '@/components/product/ProductCard'
import AnimatedSection from '@/components/ui/AnimatedSection'

export default function BestSellers() {
  const displayProducts = bestSellers.slice(0, 4)

  return (
    <section className="bg-ivory py-20 lg:py-28">
      <div className="max-w-screen-2xl mx-auto px-6 lg:px-16">
        {/* Header */}
        <AnimatedSection className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-12 lg:mb-16 gap-5">
          <div>
            <p className="text-label text-gold/80 mb-4">Most Loved</p>
            <h2 className="font-serif text-text-primary font-light text-4xl lg:text-5xl">
              Best Sellers
            </h2>
          </div>
          <Link
            href="/shop"
            className="inline-flex items-center gap-3 font-sans text-text-primary/40 text-[0.65rem] tracking-[0.2em] uppercase hover:text-gold transition-colors duration-300 group"
          >
            View All Products
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-300" />
          </Link>
        </AnimatedSection>

        {/* Product grid — dark cards on ivory: intentional luxury contrast */}
        <AnimatedSection delay={0.15}>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
            {displayProducts.map((product) => (
              <ProductCard key={product.id} product={product} variant="dark" />
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
