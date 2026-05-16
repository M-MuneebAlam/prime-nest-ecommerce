import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { articles } from '@/data/collections'
import AnimatedSection from '@/components/ui/AnimatedSection'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Discover',
  description: 'Stories, guides, and perspectives from the world of Prime Nest.',
}

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

export default function DiscoverPage() {
  const [featured, ...rest] = articles

  return (
    <div className="min-h-screen pt-[88px]">
      {/* ── Header — dark luxury ── */}
      <div className="bg-[#0F0F0F] border-b border-gold/10 py-14 lg:py-20 px-6 lg:px-16 text-center">
        <AnimatedSection>
          <p className="text-label text-gold mb-4">Maison Prime Nest</p>
          <h1 className="font-serif text-ivory font-light text-5xl lg:text-7xl">Discover</h1>
          <p className="font-sans text-ivory/35 text-sm mt-4 max-w-md mx-auto leading-relaxed">
            Stories, guides, and perspectives from within the world of rare fragrance.
          </p>
        </AnimatedSection>
      </div>

      {/* ── Content — warm ivory ── */}
      <div className="bg-ivory">
        <div className="max-w-screen-2xl mx-auto px-6 lg:px-16 py-14 lg:py-20">
          {/* Featured article */}
          <AnimatedSection className="mb-14 lg:mb-20">
            <Link
              href={`/discover/${featured.slug}`}
              className="group grid grid-cols-1 lg:grid-cols-2 min-h-[480px] overflow-hidden bg-white/60 border border-black/8 hover:border-gold/25 hover:shadow-lg transition-all duration-500"
            >
              <div className="relative h-72 lg:h-auto overflow-hidden">
                <Image
                  src={featured.image}
                  alt={featured.title}
                  fill
                  className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              <div className="flex flex-col justify-center px-8 lg:px-14 py-12">
                <div className="flex items-center gap-4 mb-6">
                  <span className="text-label text-gold/80">{featured.category}</span>
                  <span className="font-sans text-text-primary/20 text-[0.6rem]">·</span>
                  <span className="font-sans text-text-primary/30 text-[0.6rem] tracking-wider">
                    {featured.readTime} min read
                  </span>
                </div>
                <h2 className="font-serif text-text-primary font-light text-4xl lg:text-5xl mb-4 leading-tight group-hover:text-gold transition-colors duration-500">
                  {featured.title}
                </h2>
                <p className="font-sans text-text-primary/40 text-[0.65rem] tracking-wider uppercase mb-6">
                  {featured.subtitle}
                </p>
                <p className="font-sans text-text-primary/50 text-sm leading-relaxed mb-8 max-w-md">
                  {featured.excerpt}
                </p>
                <span className="inline-flex items-center gap-2 font-sans text-gold text-[0.65rem] tracking-[0.2em] uppercase group-hover:gap-3 transition-all duration-300">
                  Read Article <ArrowRight className="w-3 h-3" />
                </span>
                <p className="font-sans text-text-primary/25 text-[0.6rem] mt-8">
                  {formatDate(featured.date)}
                </p>
              </div>
            </Link>
          </AnimatedSection>

          {/* Article grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
            {rest.map((article, i) => (
              <AnimatedSection key={article.id} delay={i * 0.1}>
                <Link
                  href={`/discover/${article.slug}`}
                  className="group block bg-white/60 border border-black/8 hover:border-gold/25 hover:shadow-md transition-all duration-400 overflow-hidden"
                >
                  <div className="relative aspect-[16/9] overflow-hidden">
                    <Image
                      src={article.image}
                      alt={article.title}
                      fill
                      className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <span className="text-label text-gold/70">{article.category}</span>
                      <span className="font-sans text-text-primary/20 text-[0.6rem]">·</span>
                      <span className="font-sans text-text-primary/30 text-[0.6rem] tracking-wider">
                        {article.readTime} min
                      </span>
                    </div>
                    <h3 className="font-serif text-text-primary text-2xl font-light mb-2 leading-tight group-hover:text-gold transition-colors duration-300">
                      {article.title}
                    </h3>
                    <p className="font-sans text-text-primary/35 text-[0.65rem] tracking-wider uppercase mb-4">
                      {article.subtitle}
                    </p>
                    <p className="font-sans text-text-primary/45 text-sm leading-relaxed mb-6 line-clamp-2">
                      {article.excerpt}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="font-sans text-gold text-[0.6rem] tracking-widest uppercase group-hover:text-gold/70 transition-colors">
                        Read More →
                      </span>
                      <span className="font-sans text-text-primary/25 text-[0.6rem]">
                        {formatDate(article.date)}
                      </span>
                    </div>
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
