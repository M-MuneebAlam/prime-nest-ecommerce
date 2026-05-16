'use client'
import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Plus, Eye } from 'lucide-react'
import { Product } from '@/types'
import { formatPrice } from '@/lib/utils'

interface ProductCardProps {
  product: Product
  variant?: 'dark' | 'light'
  showQuickView?: boolean
}

export default function ProductCard({
  product,
  variant = 'dark',
  showQuickView = true,
}: ProductCardProps) {
  const isDark = variant === 'dark'

  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ duration: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
      className={`group relative flex flex-col ${
        isDark ? 'bg-card-dark border border-gold/10' : 'bg-white/60 border border-black/8'
      } overflow-hidden`}
    >
      {/* Image container */}
      <Link href={`/product/${product.slug}`} className="relative overflow-hidden aspect-square block">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.25,0.1,0.25,1)] group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        />

        {/* Overlay on hover */}
        <div className="absolute inset-0 bg-dark/50 opacity-0 group-hover:opacity-100 transition-opacity duration-400 flex items-center justify-center gap-4">
          {showQuickView && (
            <motion.button
              initial={{ scale: 0.8, opacity: 0 }}
              whileHover={{ scale: 1.05 }}
              className="bg-dark/80 border border-gold/30 text-ivory font-sans text-[0.6rem] tracking-widest uppercase px-5 py-2.5 hover:border-gold hover:text-gold transition-all duration-300 flex items-center gap-2 backdrop-blur-sm"
              onClick={(e) => {
                e.preventDefault()
              }}
            >
              <Eye className="w-3 h-3" />
              Quick View
            </motion.button>
          )}
        </div>

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {product.isNew && (
            <span className="bg-gold text-dark font-sans text-[0.5rem] tracking-widest uppercase px-2.5 py-1 font-medium">
              New
            </span>
          )}
          {product.bestSeller && !product.isNew && (
            <span className="bg-dark/80 border border-gold/30 text-gold font-sans text-[0.5rem] tracking-widest uppercase px-2.5 py-1 backdrop-blur-sm">
              Best Seller
            </span>
          )}
        </div>

        {/* Gold border on hover */}
        <div className="absolute inset-0 border border-gold/0 group-hover:border-gold/25 transition-all duration-500 pointer-events-none" />
      </Link>

      {/* Product info */}
      <div className={`p-5 flex items-end justify-between flex-1 ${isDark ? '' : ''}`}>
        <div className="flex-1 min-w-0">
          <Link href={`/product/${product.slug}`}>
            <h3
              className={`font-serif font-light text-lg leading-tight mb-0.5 hover:text-gold transition-colors duration-300 truncate ${
                isDark ? 'text-ivory' : 'text-text-primary'
              }`}
            >
              {product.name}
            </h3>
          </Link>
          <p
            className={`font-sans text-[0.6rem] tracking-widest uppercase ${
              isDark ? 'text-ivory/35' : 'text-text-primary/40'
            }`}
          >
            {product.subtitle}
          </p>
          <p
            className={`font-serif text-lg mt-3 font-light ${
              isDark ? 'text-gold' : 'text-text-primary'
            }`}
          >
            {formatPrice(product.price)}
          </p>
        </div>

        <button
          className={`w-9 h-9 flex items-center justify-center border transition-all duration-300 flex-shrink-0 ml-4 hover:scale-105 ${
            isDark
              ? 'border-gold/20 text-ivory/50 hover:border-gold hover:text-gold hover:bg-gold/10'
              : 'border-black/15 text-text-primary/40 hover:border-gold hover:text-gold'
          }`}
          aria-label={`Add ${product.name} to bag`}
        >
          <Plus className="w-3.5 h-3.5" />
        </button>
      </div>
    </motion.article>
  )
}
