'use client'
import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { notFound, useParams } from 'next/navigation'
import { Plus, Minus, ChevronDown, ChevronUp, Star, Share2 } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { getProductBySlug, products } from '@/data/products'
import { formatPrice } from '@/lib/utils'
import ProductCard from '@/components/product/ProductCard'

function AccordionItem({
  title,
  children,
  defaultOpen = false,
}: {
  title: string
  children: React.ReactNode
  defaultOpen?: boolean
}) {
  const [open, setOpen] = useState(defaultOpen)
  return (
    <div className="border-b border-black/8">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between py-5 text-left"
      >
        <span className="font-sans text-text-primary/60 text-[0.7rem] tracking-[0.18em] uppercase">
          {title}
        </span>
        {open
          ? <ChevronUp className="w-3.5 h-3.5 text-gold/70" />
          : <ChevronDown className="w-3.5 h-3.5 text-text-primary/25" />
        }
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
            className="overflow-hidden"
          >
            <div className="pb-6">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function ProductDetailPage() {
  const params = useParams<{ slug: string }>()
  const product = getProductBySlug(params.slug)
  if (!product) notFound()

  const [selectedImage, setSelectedImage] = useState(0)
  const [quantity, setQuantity] = useState(1)

  const related = products
    .filter((p) => p.collection === product.collection && p.id !== product.id)
    .slice(0, 4)

  return (
    <div className="bg-ivory min-h-screen pt-[88px]">
      {/* ── Breadcrumb ── */}
      <div className="border-b border-black/6 py-4 px-6 lg:px-16">
        <div className="max-w-screen-2xl mx-auto flex items-center gap-3 font-sans text-[0.6rem] tracking-widest uppercase">
          <Link href="/" className="text-text-primary/35 hover:text-gold transition-colors">Home</Link>
          <span className="text-text-primary/20">/</span>
          <Link href="/shop" className="text-text-primary/35 hover:text-gold transition-colors">Shop</Link>
          <span className="text-text-primary/20">/</span>
          <span className="text-text-primary/60">{product.name}</span>
        </div>
      </div>

      {/* ── Main product section ── */}
      <div className="max-w-screen-2xl mx-auto px-6 lg:px-16 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 xl:gap-20">

          {/* Image gallery */}
          <div className="flex gap-4">
            {product.images.length > 1 && (
              <div className="hidden lg:flex flex-col gap-3 w-20">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedImage(i)}
                    className={`relative aspect-square overflow-hidden border transition-all duration-300 ${
                      i === selectedImage
                        ? 'border-gold/60'
                        : 'border-black/12 hover:border-gold/30'
                    }`}
                  >
                    <Image src={img} alt={`${product.name} ${i + 1}`} fill className="object-cover" sizes="80px" />
                  </button>
                ))}
              </div>
            )}

            <div className="flex-1 relative aspect-square overflow-hidden bg-white/70 border border-black/6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedImage}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4 }}
                  className="absolute inset-0"
                >
                  <Image
                    src={product.images[selectedImage]}
                    alt={product.name}
                    fill
                    priority
                    className="object-cover object-center"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </motion.div>
              </AnimatePresence>

              {product.isNew && (
                <div className="absolute top-4 left-4">
                  <span className="bg-gold text-dark font-sans text-[0.55rem] tracking-widest uppercase px-3 py-1.5 font-medium">
                    New Arrival
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Product info */}
          <div className="flex flex-col">
            <Link
              href={`/collections/${product.collection}`}
              className="font-sans text-gold text-[0.6rem] tracking-widest uppercase hover:text-gold/70 transition-colors mb-2"
            >
              {product.collection.replace(/-/g, ' ')}
            </Link>

            <h1 className="font-serif text-text-primary font-light text-4xl lg:text-5xl xl:text-6xl mb-1 leading-tight">
              {product.name}
            </h1>

            <p className="font-sans text-text-primary/40 text-[0.65rem] tracking-widest uppercase mb-6">
              {product.subtitle} · {product.size}
            </p>

            {/* Stars */}
            <div className="flex items-center gap-2 mb-6">
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3 h-3 fill-gold text-gold" />
                ))}
              </div>
              <span className="font-sans text-text-primary/30 text-xs">4.9 (127 reviews)</span>
            </div>

            {/* Price */}
            <p className="font-serif text-gold text-4xl font-light mb-8">
              {formatPrice(product.price)}
            </p>

            <p className="font-sans text-text-primary/55 text-sm leading-relaxed mb-10">
              {product.description}
            </p>

            {/* Quantity + Add to bag */}
            <div className="flex items-stretch gap-4 mb-8">
              <div className="flex items-center border border-black/12">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="w-11 h-12 flex items-center justify-center text-text-primary/40 hover:text-gold transition-colors"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="w-10 text-center font-sans text-text-primary text-sm">{quantity}</span>
                <button
                  onClick={() => setQuantity((q) => q + 1)}
                  className="w-11 h-12 flex items-center justify-center text-text-primary/40 hover:text-gold transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>

              <button className="flex-1 bg-[#111111] text-ivory font-sans text-[0.65rem] tracking-[0.2em] uppercase py-4 hover:bg-gold hover:text-dark transition-all duration-300">
                Add to Bag
              </button>

              <button className="w-12 border border-black/12 flex items-center justify-center text-text-primary/35 hover:border-gold/50 hover:text-gold transition-all duration-300">
                <Share2 className="w-4 h-4" />
              </button>
            </div>

            {/* Trust signals */}
            <div className="flex flex-wrap gap-5 mb-10 pb-10 border-b border-black/8">
              {['Free shipping over $200', 'Complimentary samples', 'Luxury gift wrap available'].map((item) => (
                <span key={item} className="font-sans text-text-primary/35 text-[0.6rem] tracking-wider">
                  ✦ {item}
                </span>
              ))}
            </div>

            {/* Accordions */}
            <div>
              <AccordionItem title="Description" defaultOpen>
                <p className="font-sans text-text-primary/55 text-sm leading-relaxed">
                  {product.longDescription || product.description}
                </p>
              </AccordionItem>

              <AccordionItem title="Fragrance Notes">
                <div className="space-y-4">
                  {[
                    { label: 'Top Notes', notes: product.notes.top },
                    { label: 'Heart Notes', notes: product.notes.heart },
                    { label: 'Base Notes', notes: product.notes.base },
                  ].map(({ label, notes }) => (
                    <div key={label}>
                      <p className="font-sans text-text-primary/35 text-[0.6rem] tracking-widest uppercase mb-2">{label}</p>
                      <div className="flex flex-wrap gap-2">
                        {notes.map((note) => (
                          <span key={note} className="border border-black/10 text-text-primary/55 font-sans text-[0.6rem] tracking-wider px-3 py-1 hover:border-gold/40 transition-colors">
                            {note}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </AccordionItem>

              <AccordionItem title="Details & Size">
                <div className="space-y-3">
                  {[
                    { label: 'Volume', value: product.size },
                    { label: 'Concentration', value: product.concentration },
                    { label: 'Collection', value: product.collection.replace(/-/g, ' ') },
                    { label: 'Longevity', value: '12–16 hours' },
                    { label: 'Sillage', value: 'Intense' },
                  ].map(({ label, value }) => (
                    <div key={label} className="flex items-center justify-between">
                      <span className="font-sans text-text-primary/35 text-[0.65rem] tracking-wider uppercase">{label}</span>
                      <span className="font-sans text-text-primary/65 text-sm capitalize">{value}</span>
                    </div>
                  ))}
                </div>
              </AccordionItem>

              <AccordionItem title="Shipping & Returns">
                <div className="space-y-3 font-sans text-text-primary/50 text-sm leading-relaxed">
                  <p>Complimentary standard shipping on all orders over $200. Express delivery available at checkout.</p>
                  <p>All orders are packaged in our signature boxes with tissue, ribbon, and a wax seal.</p>
                  <p>Returns accepted within 30 days on unopened, unused items in original packaging.</p>
                </div>
              </AccordionItem>
            </div>
          </div>
        </div>

        {/* ── Related products ── */}
        {related.length > 0 && (
          <div className="mt-20 lg:mt-28 pt-14 border-t border-black/8">
            <h2 className="font-serif text-text-primary font-light text-3xl lg:text-4xl mb-10">
              From the Same Collection
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} variant="dark" />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
