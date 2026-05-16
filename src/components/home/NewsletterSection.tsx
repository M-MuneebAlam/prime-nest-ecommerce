'use client'
import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import AnimatedSection from '@/components/ui/AnimatedSection'

export default function NewsletterSection() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setSubmitted(true)
      setEmail('')
    }
  }

  return (
    <section className="bg-dark border-t border-gold/10 py-20 lg:py-28 relative overflow-hidden">
      {/* Decorative background text */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
        <span className="font-serif text-white/[0.02] text-[20vw] font-light select-none whitespace-nowrap">
          PRIME NEST
        </span>
      </div>

      <div className="relative z-10 max-w-screen-2xl mx-auto px-6 lg:px-16 text-center">
        <AnimatedSection>
          <p className="section-label text-gold mb-5">Inner Circle</p>
          <h2 className="font-serif text-ivory font-light text-4xl lg:text-5xl xl:text-6xl mb-6">
            The Art of Discovery
          </h2>
          <p className="font-sans text-ivory/40 text-sm leading-relaxed max-w-md mx-auto mb-12">
            Subscribe to receive exclusive access to new collections, fragrance notes from our master perfumers, and offers reserved for our most devoted clients.
          </p>
        </AnimatedSection>

        <AnimatedSection delay={0.2}>
          {!submitted ? (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row justify-center gap-0 max-w-md mx-auto">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                required
                className="flex-1 bg-transparent border border-gold/20 text-ivory/70 placeholder-ivory/25 font-sans text-sm px-6 py-4 focus:border-gold/50 transition-colors duration-300 outline-none"
              />
              <button
                type="submit"
                className="bg-gold text-dark font-sans text-[0.65rem] tracking-[0.2em] uppercase px-8 py-4 hover:bg-gold/90 transition-colors duration-300 flex items-center justify-center gap-2 whitespace-nowrap"
              >
                Subscribe
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </form>
          ) : (
            <div className="border border-gold/20 py-6 px-10 inline-block">
              <p className="font-serif text-ivory text-xl font-light">Thank you for joining.</p>
              <p className="font-sans text-ivory/40 text-xs tracking-widest uppercase mt-2">
                Welcome to the inner circle.
              </p>
            </div>
          )}

          <p className="font-sans text-ivory/20 text-[0.6rem] tracking-wider mt-5">
            No spam. Unsubscribe at any time. We respect your privacy.
          </p>
        </AnimatedSection>
      </div>
    </section>
  )
}
