'use client'
import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import AnimatedSection from '@/components/ui/AnimatedSection'

export default function SignatureCollection() {
  return (
    <section className="bg-dark overflow-hidden">
      <div className="max-w-screen-2xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[600px] lg:min-h-[700px]">
          {/* Image side */}
          <div className="relative overflow-hidden order-2 lg:order-1 h-[50vh] lg:h-auto">
            <motion.div
              initial={{ scale: 1.08 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.4, ease: [0.25, 0.1, 0.25, 1] }}
              className="absolute inset-0"
            >
              <Image
                src="/products/product-08.jpeg"
                alt="The Signature Collection"
                fill
                className="object-cover object-center"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </motion.div>
            {/* Right-side gradient */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-dark/60 hidden lg:block" />
            {/* Bottom gradient for mobile */}
            <div className="absolute inset-0 bg-gradient-to-t from-dark to-transparent lg:hidden" />
          </div>

          {/* Text side */}
          <div className="order-1 lg:order-2 flex items-center px-6 lg:px-16 xl:px-20 py-16 lg:py-0">
            <div className="max-w-md">
              <AnimatedSection delay={0.1}>
                <p className="section-label text-gold mb-5">The Signature Collection</p>
              </AnimatedSection>

              <AnimatedSection delay={0.2}>
                <h2 className="font-serif text-ivory font-light text-[2.8rem] lg:text-[3.8rem] xl:text-[4.5rem] leading-[1.05] mb-6">
                  Where Art<br />Meets Emotion
                </h2>
              </AnimatedSection>

              <AnimatedSection delay={0.3}>
                <p className="font-sans text-ivory/50 text-sm leading-relaxed mb-10">
                  A collection that captures the essence of sophistication and leaves a lasting impression. Each fragrance in the Signature line is a work of art — composed by master perfumers using ingredients that cannot be found elsewhere.
                </p>
              </AnimatedSection>

              <AnimatedSection delay={0.4}>
                <div className="flex items-center gap-8">
                  <Link
                    href="/collections/signature"
                    className="inline-flex items-center gap-4 border border-gold/50 text-ivory font-sans text-[0.65rem] tracking-[0.2em] uppercase px-8 py-4 hover:bg-gold hover:text-dark hover:border-gold transition-all duration-400 group"
                  >
                    Explore Collection
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-300" />
                  </Link>

                  <Link
                    href="/shop"
                    className="font-sans text-ivory/40 text-[0.65rem] tracking-[0.2em] uppercase hover:text-gold transition-colors duration-300"
                  >
                    Shop All
                  </Link>
                </div>
              </AnimatedSection>

              {/* Stats */}
              <AnimatedSection delay={0.5}>
                <div className="flex items-center gap-10 mt-14 pt-10 border-t border-gold/10">
                  {[
                    { value: '3', label: 'Fragrances' },
                    { value: '50+', label: 'Rare Ingredients' },
                    { value: '12h+', label: 'Longevity' },
                  ].map((stat) => (
                    <div key={stat.label}>
                      <p className="font-serif text-gold text-3xl font-light">{stat.value}</p>
                      <p className="font-sans text-ivory/35 text-[0.6rem] tracking-widest uppercase mt-1">
                        {stat.label}
                      </p>
                    </div>
                  ))}
                </div>
              </AnimatedSection>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
