'use client'
import { useState, useEffect, useCallback } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import Link from 'next/link'

const slides = [
  {
    id: 0,
    label: 'Extrait de Luxe',
    headline: ['Crafted for', 'Timeless', 'Elegance'],
    body: 'Each fragrance is a masterpiece, blended with the rarest ingredients for those who appreciate the exceptional.',
    cta: { text: 'Discover Our Collection', href: '/collections' },
    image: '/products/product-01.jpeg',
    product: 'Ombre Mystique',
  },
  {
    id: 1,
    label: 'Les Classiques',
    headline: ['The Art of', 'Pure', 'Luxury'],
    body: 'Timeless feminine elegance distilled into its purest form. Wear it like a second skin.',
    cta: { text: 'Explore Les Classiques', href: '/collections/les-classiques' },
    image: '/products/product-05.jpeg',
    product: 'Ivoire Précieux',
  },
  {
    id: 2,
    label: 'Signature Collection',
    headline: ['Discover the', 'Extra-', 'ordinary'],
    body: 'Rare ingredients. Masterful composition. Fragrances that command attention and leave a lasting impression.',
    cta: { text: 'Shop Signature', href: '/collections/signature' },
    image: '/products/product-11.jpeg',
    product: 'Oud Nomade',
  },
]

const textVariants = {
  enter: { opacity: 0, y: 25 },
  center: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },
}

const imageVariants = {
  enter: { opacity: 0, scale: 1.04 },
  center: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 0.97 },
}

export default function Hero() {
  const [current, setCurrent] = useState(0)
  const [isHovered, setIsHovered] = useState(false)

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % slides.length)
  }, [])

  useEffect(() => {
    if (isHovered) return
    const timer = setInterval(next, 5500)
    return () => clearInterval(timer)
  }, [next, isHovered])

  const slide = slides[current]

  return (
    <section
      className="relative w-full min-h-screen bg-dark overflow-hidden flex items-center"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Background image */}
      <AnimatePresence mode="sync">
        <motion.div
          key={`img-${current}`}
          variants={imageVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 1.2, ease: [0.25, 0.1, 0.25, 1] }}
          className="absolute inset-0 z-0"
        >
          <Image
            src={slide.image}
            alt={slide.product}
            fill
            priority
            className="object-cover object-center"
            sizes="100vw"
          />
          {/* Dark overlay */}
          <div className="absolute inset-0 bg-dark/70" />
          {/* Left gradient for text legibility */}
          <div className="absolute inset-0 hero-gradient" />
        </motion.div>
      </AnimatePresence>

      {/* Content */}
      <div className="relative z-10 max-w-screen-2xl mx-auto px-6 lg:px-16 w-full pt-24 pb-20 lg:pt-0 lg:pb-0">
        <div className="max-w-2xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={`content-${current}`}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
            >
              {/* Label */}
              <motion.p
                variants={textVariants}
                transition={{ duration: 0.6, delay: 0.05 }}
                className="text-label text-gold mb-6 lg:mb-8"
              >
                {slide.label}
              </motion.p>

              {/* Headline */}
              <div className="mb-6 lg:mb-8">
                {slide.headline.map((line, i) => (
                  <motion.h1
                    key={i}
                    variants={textVariants}
                    transition={{ duration: 0.7, delay: 0.12 + i * 0.08 }}
                    className="font-serif text-ivory font-light leading-[1.02] text-[3.2rem] lg:text-[5.5rem] xl:text-[6.5rem]"
                  >
                    {line}
                  </motion.h1>
                ))}
              </div>

              {/* Body */}
              <motion.p
                variants={textVariants}
                transition={{ duration: 0.6, delay: 0.38 }}
                className="font-sans text-ivory/55 text-sm leading-relaxed max-w-sm mb-10 lg:mb-12"
              >
                {slide.body}
              </motion.p>

              {/* CTA */}
              <motion.div
                variants={textVariants}
                transition={{ duration: 0.6, delay: 0.48 }}
              >
                <Link
                  href={slide.cta.href}
                  className="inline-flex items-center gap-4 border border-gold/50 text-ivory font-sans text-[0.65rem] tracking-[0.2em] uppercase px-8 py-4 hover:bg-gold hover:text-dark hover:border-gold transition-all duration-400 group"
                >
                  {slide.cta.text}
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-300" />
                </Link>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Slide counter — bottom left */}
      <div className="absolute bottom-10 left-6 lg:left-16 z-10 flex items-center gap-4">
        <span className="font-sans text-ivory/40 text-xs tracking-widest">
          {String(current + 1).padStart(2, '0')}
        </span>
        <div className="flex items-center gap-1.5">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`transition-all duration-500 ${
                i === current
                  ? 'w-10 h-px bg-gold'
                  : 'w-3 h-px bg-ivory/20 hover:bg-ivory/40'
              }`}
            />
          ))}
        </div>
        <span className="font-sans text-ivory/40 text-xs tracking-widest">
          {String(slides.length).padStart(2, '0')}
        </span>
      </div>

      {/* Progress bar — top of page */}
      <div className="absolute top-0 left-0 right-0 z-20 h-[2px] bg-transparent">
        <motion.div
          key={current}
          initial={{ width: '0%' }}
          animate={{ width: '100%' }}
          transition={{ duration: 5.5, ease: 'linear' }}
          className="h-full bg-gold/40"
        />
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 right-6 lg:right-16 z-10 flex flex-col items-center gap-2">
        <span className="font-sans text-ivory/30 text-[0.55rem] tracking-[0.25em] uppercase [writing-mode:vertical-rl]">
          Scroll to discover
        </span>
        <div className="w-px h-12 bg-gradient-to-b from-gold/40 to-transparent" />
      </div>
    </section>
  )
}
