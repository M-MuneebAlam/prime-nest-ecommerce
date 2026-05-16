'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, Star } from 'lucide-react'
import { testimonials } from '@/data/collections'
import AnimatedSection from '@/components/ui/AnimatedSection'

export default function Testimonials() {
  const [current, setCurrent] = useState(0)

  const prev = () => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length)
  const next = () => setCurrent((c) => (c + 1) % testimonials.length)

  const testimonial = testimonials[current]

  return (
    <section className="bg-ivory py-20 lg:py-28 overflow-hidden">
      <div className="max-w-screen-2xl mx-auto px-6 lg:px-16">
        <div className="max-w-3xl mx-auto text-center">
          <AnimatedSection>
            <p className="section-label text-gold/80 mb-5">What Our Clients Say</p>
          </AnimatedSection>

          {/* Stars */}
          <AnimatedSection delay={0.1}>
            <div className="flex justify-center gap-1 mb-10">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-gold text-gold" />
              ))}
            </div>
          </AnimatedSection>

          {/* Testimonial text */}
          <div className="relative min-h-[140px] flex items-center justify-center mb-10">
            <AnimatePresence mode="wait">
              <motion.blockquote
                key={current}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
                className="font-serif text-text-primary text-xl lg:text-2xl xl:text-3xl font-light leading-relaxed italic"
              >
                &ldquo;{testimonial.text}&rdquo;
              </motion.blockquote>
            </AnimatePresence>
          </div>

          {/* Author */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`author-${current}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="mb-12"
            >
              <p className="font-sans text-text-primary font-medium text-sm">{testimonial.name}</p>
              <p className="font-sans text-text-primary/40 text-[0.625rem] tracking-widest uppercase mt-1">
                {testimonial.location} &middot; {testimonial.product}
              </p>
            </motion.div>
          </AnimatePresence>

          {/* Controls */}
          <div className="flex items-center justify-center gap-6">
            <button
              onClick={prev}
              className="w-10 h-10 border border-text-primary/15 flex items-center justify-center text-text-primary/40 hover:border-gold hover:text-gold transition-all duration-300"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            {/* Dots */}
            <div className="flex items-center gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`transition-all duration-300 ${
                    i === current ? 'w-8 h-0.5 bg-gold' : 'w-2 h-0.5 bg-text-primary/20'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="w-10 h-10 border border-text-primary/15 flex items-center justify-center text-text-primary/40 hover:border-gold hover:text-gold transition-all duration-300"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
