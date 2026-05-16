import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { collections } from '@/data/collections'
import AnimatedSection from '@/components/ui/AnimatedSection'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Collections',
  description: 'Explore our curated fragrance collections.',
}

export default function CollectionsPage() {
  return (
    <div className="min-h-screen pt-[88px]">
      {/* ── Dark hero header ── */}
      <div className="bg-[#0F0F0F] border-b border-gold/10 py-14 lg:py-20 px-6 lg:px-16 text-center">
        <AnimatedSection>
          <p className="text-label text-gold mb-4">Our World</p>
          <h1 className="font-serif text-ivory font-light text-5xl lg:text-7xl">Collections</h1>
          <p className="font-sans text-ivory/35 text-sm mt-4 max-w-md mx-auto leading-relaxed">
            Each collection is a universe — a distinct world of scent with its own character, palette, and soul.
          </p>
        </AnimatedSection>
      </div>

      {/* ── Collection cards — ivory ── */}
      <div className="bg-ivory">
        <div className="max-w-screen-2xl mx-auto px-6 lg:px-16 py-14 lg:py-20">
          <div className="space-y-5 lg:space-y-6">
            {collections.map((collection, i) => (
              <AnimatedSection key={collection.id} delay={i * 0.1}>
                <Link
                  href={`/collections/${collection.slug}`}
                  className="group grid grid-cols-1 lg:grid-cols-2 min-h-[400px] lg:min-h-[460px] overflow-hidden border border-black/8 hover:border-gold/25 hover:shadow-xl transition-all duration-500 bg-white/60"
                >
                  {/* Image */}
                  <div className={`relative overflow-hidden h-64 lg:h-auto ${i % 2 === 0 ? 'order-1' : 'order-1 lg:order-2'}`}>
                    <Image
                      src={collection.coverImage}
                      alt={collection.name}
                      fill
                      className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                    />
                    <div className="absolute inset-0 bg-dark/10 group-hover:bg-dark/0 transition-colors duration-500" />
                  </div>

                  {/* Content */}
                  <div className={`flex flex-col justify-center px-8 lg:px-14 xl:px-20 py-12 lg:py-16 ${i % 2 === 0 ? 'order-2' : 'order-2 lg:order-1'}`}>
                    <p className="text-label text-gold/70 mb-5">
                      {String(i + 1).padStart(2, '0')}
                    </p>

                    <h2 className="font-serif text-text-primary font-light text-4xl lg:text-5xl xl:text-6xl mb-3 group-hover:text-gold transition-colors duration-500">
                      {collection.name}
                    </h2>

                    <p className="font-sans text-gold/70 text-[0.65rem] tracking-[0.2em] uppercase mb-8">
                      {collection.tagline}
                    </p>

                    <p className="font-sans text-text-primary/50 text-sm leading-relaxed max-w-sm mb-10">
                      {collection.description}
                    </p>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3 font-sans text-text-primary/45 text-[0.65rem] tracking-[0.2em] uppercase group-hover:text-gold transition-colors duration-300">
                        Explore Collection
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-2 transition-transform duration-400" />
                      </div>
                      <span className="font-sans text-text-primary/25 text-xs">
                        {collection.productCount} Fragrances
                      </span>
                    </div>
                  </div>
                </Link>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
