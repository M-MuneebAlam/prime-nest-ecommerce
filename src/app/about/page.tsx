import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import AnimatedSection from '@/components/ui/AnimatedSection'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'About',
  description: 'Our story — the philosophy, craft, and heritage behind Prime Nest.',
}

const values = [
  {
    number: '01',
    title: 'Rare Ingredients',
    text: 'We source exclusively from the finest suppliers worldwide — oud from Assam, rose from Grasse, saffron from Iran, agar from Laos. Nothing synthetic crosses our threshold.',
  },
  {
    number: '02',
    title: 'Master Craftsmanship',
    text: 'Each fragrance is composed by perfumers with decades of experience, who understand that great scent is a conversation between ingredients — not a formula.',
  },
  {
    number: '03',
    title: 'Timeless Design',
    text: 'Our bottles are designed to be kept forever. Weighted glass, precision-machined caps, and minimal labels that age as beautifully as the fragrance inside.',
  },
  {
    number: '04',
    title: 'Ethical Sourcing',
    text: 'We are committed to sustainable and ethical sourcing. Every raw material is traced from its origin, ensuring fair treatment of farmers and protection of natural ecosystems.',
  },
]

export default function AboutPage() {
  return (
    <div className="min-h-screen pt-[88px]">
      {/* ── Hero — dark luxury ── */}
      <div className="relative h-[70vh] lg:h-[80vh] overflow-hidden flex items-end bg-[#0F0F0F]">
        <div className="absolute inset-0">
          <Image
            src="/products/product-01.jpeg"
            alt="Our Story"
            fill
            priority
            className="object-cover object-center"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0F0F0F] via-[#0F0F0F]/60 to-[#0F0F0F]/25" />
        </div>
        <div className="relative z-10 max-w-screen-2xl mx-auto px-6 lg:px-16 pb-16 lg:pb-24">
          <AnimatedSection>
            <p className="text-label text-gold mb-5">Est. 2018</p>
            <h1 className="font-serif text-ivory font-light text-5xl lg:text-7xl xl:text-8xl max-w-3xl leading-[1.02]">
              The Art of Rare Beauty
            </h1>
          </AnimatedSection>
        </div>
      </div>

      {/* ── Intro — ivory ── */}
      <div className="bg-ivory">
        <div className="max-w-screen-2xl mx-auto px-6 lg:px-16 py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
            <AnimatedSection>
              <h2 className="font-serif text-text-primary font-light text-4xl lg:text-5xl xl:text-6xl leading-tight">
                Born from a love of the extraordinary
              </h2>
            </AnimatedSection>
            <AnimatedSection delay={0.2}>
              <p className="font-sans text-text-primary/55 text-sm leading-relaxed mb-6">
                Prime Nest was founded with a singular purpose: to create fragrances that transcend trends and become part of who you are. We believe that scent is the most intimate form of self-expression — more personal than what you wear, more revealing than what you say.
              </p>
              <p className="font-sans text-text-primary/55 text-sm leading-relaxed">
                We began in a small atelier in Paris, driven by a conviction that the world needed fragrances that honored the full complexity of human emotion. Not safe. Not predictable. Exceptional.
              </p>
            </AnimatedSection>
          </div>
        </div>
      </div>

      {/* ── Values — ivory ── */}
      <div className="bg-ivory border-t border-black/6">
        <div className="max-w-screen-2xl mx-auto px-6 lg:px-16 py-16 lg:py-24">
          <AnimatedSection className="mb-14 lg:mb-16">
            <p className="text-label text-gold/80 mb-4">Our Philosophy</p>
            <h2 className="font-serif text-text-primary font-light text-4xl lg:text-5xl">
              What We Believe
            </h2>
          </AnimatedSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-0">
            {values.map((value, i) => (
              <AnimatedSection key={value.number} delay={i * 0.1}>
                <div className={`p-8 lg:p-12 border-b border-r border-black/6 ${
                  i % 2 === 1 ? 'border-r-0' : ''
                } ${i >= 2 ? 'border-b-0' : ''}`}>
                  <p className="font-serif text-gold/40 text-5xl font-light mb-6">{value.number}</p>
                  <h3 className="font-serif text-text-primary text-2xl lg:text-3xl font-light mb-4">
                    {value.title}
                  </h3>
                  <p className="font-sans text-text-primary/50 text-sm leading-relaxed">{value.text}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </div>

      {/* ── Quote — dark luxury band ── */}
      <div className="bg-[#0F0F0F] py-20 lg:py-28 px-6 lg:px-16 text-center">
        <AnimatedSection>
          <blockquote className="font-serif text-ivory/75 text-2xl lg:text-4xl xl:text-5xl font-light italic max-w-4xl mx-auto leading-relaxed">
            &ldquo;A great fragrance should feel like a memory you have not yet lived.&rdquo;
          </blockquote>
          <p className="font-sans text-gold text-[0.65rem] tracking-[0.25em] uppercase mt-8">
            — Founder, Prime Nest
          </p>
        </AnimatedSection>
      </div>

      {/* ── Craftsmanship — ivory ── */}
      <div className="bg-ivory grid grid-cols-1 lg:grid-cols-2 min-h-[500px]">
        <div className="relative h-72 lg:h-auto overflow-hidden">
          <Image
            src="/products/product-11.jpeg"
            alt="Craftsmanship"
            fill
            className="object-cover object-center"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
          <div className="absolute inset-0 bg-dark/15" />
        </div>
        <div className="flex items-center px-8 lg:px-16 xl:px-20 py-16 border-t border-l border-black/6">
          <div className="max-w-md">
            <AnimatedSection>
              <p className="text-label text-gold/80 mb-5">Craftsmanship</p>
              <h2 className="font-serif text-text-primary font-light text-4xl lg:text-5xl mb-6">
                Made to Endure
              </h2>
              <p className="font-sans text-text-primary/50 text-sm leading-relaxed mb-10">
                Every Prime Nest fragrance takes between 18 and 36 months to develop from concept to bottle. We never rush the process. Our master perfumers work in silence, guided by instinct and decades of training, until the composition is precisely what they imagined.
              </p>
              <Link
                href="/discover"
                className="inline-flex items-center gap-3 font-sans text-text-primary/45 text-[0.65rem] tracking-[0.2em] uppercase hover:text-gold transition-colors duration-300 group"
              >
                Read Our Stories
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </AnimatedSection>
          </div>
        </div>
      </div>
    </div>
  )
}
