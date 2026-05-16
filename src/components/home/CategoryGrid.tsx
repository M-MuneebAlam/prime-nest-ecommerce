'use client'
import Link from 'next/link'
import { motion } from 'framer-motion'
import AnimatedSection from '@/components/ui/AnimatedSection'

const categories = [
  {
    name: 'Perfumes',
    slug: 'perfumes',
    icon: (
      <svg viewBox="0 0 40 48" fill="none" stroke="currentColor" strokeWidth="1" className="w-10 h-12">
        <rect x="12" y="18" width="16" height="26" rx="1" />
        <rect x="15" y="12" width="10" height="6" rx="0.5" />
        <rect x="17" y="8" width="6" height="4" rx="0.5" />
        <line x1="17" y1="8" x2="17" y2="6" />
        <circle cx="17" cy="5.5" r="1.5" />
        <line x1="20" y1="24" x2="20" y2="38" strokeWidth="0.5" strokeOpacity="0.5" />
      </svg>
    ),
  },
  {
    name: 'Candles',
    slug: 'candles',
    icon: (
      <svg viewBox="0 0 40 48" fill="none" stroke="currentColor" strokeWidth="1" className="w-10 h-12">
        <rect x="12" y="22" width="16" height="22" rx="1" />
        <line x1="20" y1="22" x2="20" y2="14" />
        <path d="M17 16 Q20 10 23 16 Q20 14 17 16Z" fill="currentColor" opacity="0.6" />
        <ellipse cx="20" cy="44" rx="8" ry="1" strokeOpacity="0.3" />
      </svg>
    ),
  },
  {
    name: 'Body Care',
    slug: 'body-care',
    icon: (
      <svg viewBox="0 0 40 48" fill="none" stroke="currentColor" strokeWidth="1" className="w-10 h-12">
        <ellipse cx="20" cy="30" rx="9" ry="13" />
        <rect x="16" y="12" width="8" height="8" rx="1" />
        <path d="M16 16 Q20 13 24 16" />
        <line x1="20" y1="20" x2="20" y2="24" strokeWidth="0.5" />
      </svg>
    ),
  },
  {
    name: 'Home Fragrance',
    slug: 'home-fragrance',
    icon: (
      <svg viewBox="0 0 40 48" fill="none" stroke="currentColor" strokeWidth="1" className="w-10 h-12">
        <rect x="14" y="32" width="12" height="12" rx="1" />
        <rect x="17" y="26" width="6" height="6" />
        <line x1="20" y1="26" x2="20" y2="10" />
        <line x1="15" y1="26" x2="15" y2="14" />
        <line x1="25" y1="26" x2="25" y2="14" />
        <path d="M20 10 Q20 6 20 10" />
        <path d="M20 8 Q21 5 20 8" strokeWidth="0.8" />
        <path d="M15 12 Q16 9 15 12" strokeWidth="0.8" />
        <path d="M25 12 Q26 9 25 12" strokeWidth="0.8" />
      </svg>
    ),
  },
  {
    name: 'Gift Sets',
    slug: 'gift-sets',
    icon: (
      <svg viewBox="0 0 40 48" fill="none" stroke="currentColor" strokeWidth="1" className="w-10 h-12">
        <rect x="10" y="22" width="20" height="20" rx="1" />
        <rect x="9" y="16" width="22" height="6" rx="0.5" />
        <line x1="20" y1="16" x2="20" y2="42" />
        <path d="M20 16 Q16 12 13 14 Q11 16 14 17 Q17 18 20 16Z" />
        <path d="M20 16 Q24 12 27 14 Q29 16 26 17 Q23 18 20 16Z" />
      </svg>
    ),
  },
  {
    name: 'Accessories',
    slug: 'accessories',
    icon: (
      <svg viewBox="0 0 40 48" fill="none" stroke="currentColor" strokeWidth="1" className="w-10 h-12">
        <rect x="8" y="20" width="24" height="16" rx="2" />
        <path d="M15 20 L15 17 Q15 14 18 14 L22 14 Q25 14 25 17 L25 20" />
        <rect x="18" y="26" width="4" height="3" rx="1" />
        <line x1="8" y1="24" x2="32" y2="24" strokeOpacity="0.4" />
      </svg>
    ),
  },
]

const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.08,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] } },
}

export default function CategoryGrid() {
  return (
    <section className="bg-dark py-20 lg:py-28 border-y border-gold/8">
      <div className="max-w-screen-2xl mx-auto px-6 lg:px-16">
        {/* Header */}
        <AnimatedSection className="text-center mb-16 lg:mb-20">
          <p className="section-label mb-4">Our Maison</p>
          <h2 className="font-serif text-ivory text-3xl lg:text-4xl font-light tracking-wide">
            Explore Our Categories
          </h2>
        </AnimatedSection>

        {/* Categories grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-0"
        >
          {categories.map((cat, i) => (
            <motion.div key={cat.slug} variants={itemVariants}>
              <Link
                href={`/shop?category=${cat.slug}`}
                className="group flex flex-col items-center gap-5 py-10 px-4 border-r border-b lg:border-b-0 border-gold/8 last:border-r-0 hover:bg-white/[0.03] transition-all duration-400 relative overflow-hidden"
              >
                {/* Gold shimmer on hover */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                  <div className="absolute bottom-0 left-0 right-0 h-px bg-gold/30" />
                </div>

                {/* Icon */}
                <div className="text-ivory/30 group-hover:text-gold/80 transition-colors duration-400">
                  {cat.icon}
                </div>

                {/* Labels */}
                <div className="text-center">
                  <p className="font-sans text-ivory/70 text-[0.7rem] tracking-[0.18em] uppercase group-hover:text-ivory transition-colors duration-300">
                    {cat.name}
                  </p>
                  <p className="font-sans text-gold/50 text-[0.55rem] tracking-widest uppercase mt-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    Shop Now
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
