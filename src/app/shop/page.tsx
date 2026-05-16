'use client'
import { useState, useMemo } from 'react'
import { SlidersHorizontal, X, ChevronDown } from 'lucide-react'
import { products } from '@/data/products'
import { collections } from '@/data/collections'
import ProductCard from '@/components/product/ProductCard'
import AnimatedSection from '@/components/ui/AnimatedSection'

const sortOptions = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'newest', label: 'Newest' },
]

const concentrations = ['All', 'Extrait de Parfum', 'Eau de Parfum']

export default function ShopPage() {
  const [sort, setSort] = useState('featured')
  const [selectedCollection, setSelectedCollection] = useState('all')
  const [selectedConcentration, setSelectedConcentration] = useState('All')
  const [filtersOpen, setFiltersOpen] = useState(false)

  const filtered = useMemo(() => {
    let result = [...products]
    if (selectedCollection !== 'all') {
      result = result.filter((p) => p.collection === selectedCollection)
    }
    if (selectedConcentration !== 'All') {
      result = result.filter((p) => p.concentration === selectedConcentration)
    }
    switch (sort) {
      case 'price-asc':  result.sort((a, b) => a.price - b.price); break
      case 'price-desc': result.sort((a, b) => b.price - a.price); break
      case 'newest':     result.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0)); break
      default:           result.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0))
    }
    return result
  }, [sort, selectedCollection, selectedConcentration])

  const hasActiveFilters = selectedCollection !== 'all' || selectedConcentration !== 'All'

  return (
    <div className="min-h-screen pt-[88px]">
      {/* ── Page header — dark luxury band ── */}
      <div className="bg-[#0F0F0F] border-b border-gold/10 py-14 lg:py-20 px-6 lg:px-16 text-center">
        <AnimatedSection>
          <p className="text-label text-gold mb-4">Explore</p>
          <h1 className="font-serif text-ivory font-light text-5xl lg:text-7xl">
            All Fragrances
          </h1>
          <p className="font-sans text-ivory/35 text-sm mt-4">
            {products.length} exclusive fragrances
          </p>
        </AnimatedSection>
      </div>

      {/* ── Main content — warm ivory ── */}
      <div className="bg-ivory">
        <div className="max-w-screen-2xl mx-auto px-6 lg:px-16 py-10 lg:py-14">
          {/* Filter bar */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 mb-10 lg:mb-12 pb-8 border-b border-black/8">
            <div className="flex items-center gap-4 flex-wrap">
              <button
                onClick={() => setFiltersOpen(!filtersOpen)}
                className="flex items-center gap-2 border border-black/15 text-text-primary/60 font-sans text-[0.65rem] tracking-[0.15em] uppercase px-5 py-2.5 hover:border-gold/50 hover:text-gold transition-all duration-300"
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
                Filters
              </button>

              {hasActiveFilters && (
                <button
                  onClick={() => { setSelectedCollection('all'); setSelectedConcentration('All') }}
                  className="flex items-center gap-1.5 text-gold font-sans text-[0.6rem] tracking-wider uppercase hover:text-gold/70 transition-colors"
                >
                  <X className="w-3 h-3" /> Clear All
                </button>
              )}

              {selectedCollection !== 'all' && (
                <span className="border border-gold/40 text-gold font-sans text-[0.6rem] tracking-wider uppercase px-3 py-1 flex items-center gap-2">
                  {collections.find((c) => c.slug === selectedCollection)?.name}
                  <button onClick={() => setSelectedCollection('all')}><X className="w-2.5 h-2.5" /></button>
                </span>
              )}

              <span className="font-sans text-text-primary/30 text-xs">
                {filtered.length} result{filtered.length !== 1 ? 's' : ''}
              </span>
            </div>

            {/* Sort */}
            <div className="flex items-center gap-3">
              <span className="font-sans text-text-primary/35 text-[0.65rem] tracking-wider uppercase">Sort:</span>
              <div className="relative">
                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                  className="appearance-none bg-transparent border border-black/12 text-text-primary/60 font-sans text-[0.65rem] tracking-wider uppercase pl-4 pr-8 py-2.5 focus:outline-none focus:border-gold/40 cursor-pointer hover:text-text-primary transition-colors duration-300"
                >
                  {sortOptions.map((opt) => (
                    <option key={opt.value} value={opt.value} className="bg-ivory text-text-primary">
                      {opt.label}
                    </option>
                  ))}
                </select>
                <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-3 h-3 text-text-primary/30 pointer-events-none" />
              </div>
            </div>
          </div>

          {/* Expanded filters */}
          {filtersOpen && (
            <div className="mb-10 p-6 border border-black/8 bg-white/50">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                <div>
                  <h4 className="text-label text-gold/80 mb-4">Collection</h4>
                  <div className="space-y-2.5">
                    {[{ slug: 'all', name: 'All Collections' }, ...collections].map((col) => (
                      <button
                        key={col.slug}
                        onClick={() => setSelectedCollection(col.slug)}
                        className={`block font-sans text-sm transition-colors duration-200 ${
                          selectedCollection === col.slug
                            ? 'text-gold'
                            : 'text-text-primary/45 hover:text-text-primary/80'
                        }`}
                      >
                        {col.name}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-label text-gold/80 mb-4">Concentration</h4>
                  <div className="space-y-2.5">
                    {concentrations.map((conc) => (
                      <button
                        key={conc}
                        onClick={() => setSelectedConcentration(conc)}
                        className={`block font-sans text-sm transition-colors duration-200 ${
                          selectedConcentration === conc
                            ? 'text-gold'
                            : 'text-text-primary/45 hover:text-text-primary/80'
                        }`}
                      >
                        {conc}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-label text-gold/80 mb-4">Price Range</h4>
                  <p className="font-sans text-text-primary/40 text-sm">$230 — $310</p>
                  <div className="mt-4 space-y-2.5">
                    {[
                      { label: 'Under $250' },
                      { label: '$250 — $280' },
                      { label: 'Over $280' },
                    ].map((range) => (
                      <button
                        key={range.label}
                        className="block font-sans text-sm text-text-primary/45 hover:text-text-primary/80 transition-colors duration-200"
                      >
                        {range.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Products grid */}
          {filtered.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 lg:gap-6">
              {filtered.map((product) => (
                <ProductCard key={product.id} product={product} variant="dark" />
              ))}
            </div>
          ) : (
            <div className="text-center py-24">
              <p className="font-serif text-text-primary/40 text-2xl font-light mb-4">No fragrances found</p>
              <button
                onClick={() => { setSelectedCollection('all'); setSelectedConcentration('All') }}
                className="font-sans text-gold text-[0.65rem] tracking-[0.2em] uppercase hover:text-gold/70 transition-colors"
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
