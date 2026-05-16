import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { getCollectionBySlug, collections } from '@/data/collections'
import { getProductsByCollection } from '@/data/products'
import ProductGrid from '@/components/product/ProductGrid'
import AnimatedSection from '@/components/ui/AnimatedSection'
import type { Metadata } from 'next'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return collections.map((c) => ({ slug: c.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const collection = getCollectionBySlug(slug)
  if (!collection) return { title: 'Not Found' }
  return { title: collection.name, description: collection.description }
}

export default async function CollectionDetailPage({ params }: Props) {
  const { slug } = await params
  const collection = getCollectionBySlug(slug)
  if (!collection) notFound()

  const collectionProducts = getProductsByCollection(slug)

  return (
    <div className="min-h-screen pt-[88px]">
      {/* ── Hero — dark ── */}
      <div className="relative overflow-hidden h-[55vh] lg:h-[65vh] flex items-end bg-[#0F0F0F]">
        <div className="absolute inset-0">
          <Image
            src={collection.coverImage}
            alt={collection.name}
            fill
            priority
            className="object-cover object-center"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0F0F0F] via-[#0F0F0F]/50 to-[#0F0F0F]/10" />
        </div>

        <div className="relative z-10 max-w-screen-2xl mx-auto px-6 lg:px-16 pb-14 lg:pb-20 w-full">
          <Link
            href="/collections"
            className="inline-flex items-center gap-2 font-sans text-ivory/40 text-[0.65rem] tracking-wider uppercase hover:text-gold transition-colors duration-300 mb-8"
          >
            <ArrowLeft className="w-3 h-3" /> All Collections
          </Link>

          <AnimatedSection>
            <p className="text-label text-gold mb-4">{collection.tagline}</p>
            <h1 className="font-serif text-ivory font-light text-5xl lg:text-7xl xl:text-8xl">
              {collection.name}
            </h1>
          </AnimatedSection>
        </div>
      </div>

      {/* ── Products section — ivory ── */}
      <div className="bg-ivory">
        <div className="max-w-screen-2xl mx-auto px-6 lg:px-16 py-14 lg:py-20">
          <AnimatedSection>
            <div className="flex flex-col lg:flex-row items-start justify-between gap-8 mb-14 lg:mb-20 pb-10 border-b border-black/8">
              <p className="font-sans text-text-primary/50 text-sm leading-relaxed max-w-xl">
                {collection.description}
              </p>
              <p className="font-sans text-text-primary/25 text-xs tracking-widest uppercase whitespace-nowrap">
                {collection.productCount} Fragrances
              </p>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.1}>
            <ProductGrid products={collectionProducts} variant="dark" columns={3} />
          </AnimatedSection>
        </div>
      </div>

      {/* ── Other collections — ivory ── */}
      <div className="bg-ivory border-t border-black/6 py-14 lg:py-20 px-6 lg:px-16">
        <div className="max-w-screen-2xl mx-auto">
          <AnimatedSection>
            <h2 className="font-serif text-text-primary font-light text-3xl lg:text-4xl mb-10 lg:mb-12">
              Other Collections
            </h2>
          </AnimatedSection>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {collections
              .filter((c) => c.slug !== slug)
              .slice(0, 3)
              .map((col, i) => (
                <AnimatedSection key={col.id} delay={i * 0.1}>
                  <Link
                    href={`/collections/${col.slug}`}
                    className="group relative block overflow-hidden aspect-[4/3] border border-black/8 hover:border-gold/25 hover:shadow-lg transition-all duration-500"
                  >
                    <Image
                      src={col.image}
                      alt={col.name}
                      fill
                      className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 640px) 100vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-dark/40 group-hover:bg-dark/25 transition-colors duration-500" />
                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <p className="font-serif text-ivory text-2xl font-light group-hover:text-gold/90 transition-colors duration-300">
                        {col.name}
                      </p>
                      <p className="font-sans text-ivory/50 text-[0.6rem] tracking-widest uppercase mt-1">
                        {col.productCount} Fragrances
                      </p>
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
