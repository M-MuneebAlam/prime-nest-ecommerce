import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { articles } from '@/data/collections'
import AnimatedSection from '@/components/ui/AnimatedSection'

export default function DiscoverTeaser() {
  const featured = articles[0]
  const secondary = articles.slice(1, 3)

  return (
    <section className="bg-dark py-20 lg:py-28 border-t border-gold/8">
      <div className="max-w-screen-2xl mx-auto px-6 lg:px-16">
        {/* Header */}
        <AnimatedSection className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-12 gap-5">
          <div>
            <p className="section-label text-gold mb-4">Maison Prime Nest</p>
            <h2 className="font-serif text-ivory font-light text-4xl lg:text-5xl">
              Discover
            </h2>
          </div>
          <Link
            href="/discover"
            className="inline-flex items-center gap-3 font-sans text-ivory/50 text-[0.65rem] tracking-[0.2em] uppercase hover:text-gold transition-colors duration-300 group"
          >
            All Stories
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-300" />
          </Link>
        </AnimatedSection>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 lg:gap-6">
          {/* Featured article */}
          <AnimatedSection delay={0.1} className="lg:col-span-2">
            <Link href={`/discover/${featured.slug}`} className="group block relative overflow-hidden bg-card-dark border border-gold/10 h-full min-h-[400px]">
              <div className="relative h-72 lg:h-full min-h-[300px] overflow-hidden">
                <Image
                  src={featured.image}
                  alt={featured.title}
                  fill
                  className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 66vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark/90 via-dark/30 to-transparent" />
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-8">
                <p className="section-label text-gold mb-3">{featured.category}</p>
                <h3 className="font-serif text-ivory text-3xl lg:text-4xl font-light mb-3 group-hover:text-gold/90 transition-colors duration-300">
                  {featured.title}
                </h3>
                <p className="font-sans text-ivory/50 text-sm leading-relaxed mb-4 max-w-lg">
                  {featured.excerpt}
                </p>
                <span className="inline-flex items-center gap-2 font-sans text-gold text-[0.65rem] tracking-[0.2em] uppercase group-hover:gap-3 transition-all duration-300">
                  Read More <ArrowRight className="w-3 h-3" />
                </span>
              </div>
            </Link>
          </AnimatedSection>

          {/* Secondary articles */}
          <div className="flex flex-col gap-5 lg:gap-6">
            {secondary.map((article, i) => (
              <AnimatedSection key={article.id} delay={0.2 + i * 0.1} className="flex-1">
                <Link
                  href={`/discover/${article.slug}`}
                  className="group block relative overflow-hidden bg-card-dark border border-gold/10 h-full min-h-[185px]"
                >
                  <div className="relative h-48 overflow-hidden">
                    <Image
                      src={article.image}
                      alt={article.title}
                      fill
                      className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 1024px) 100vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-dark/80 to-transparent" />
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-5">
                    <p className="section-label text-gold/70 mb-1.5">{article.category}</p>
                    <h3 className="font-serif text-ivory text-xl font-light leading-tight group-hover:text-gold/90 transition-colors duration-300">
                      {article.title}
                    </h3>
                  </div>
                </Link>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
