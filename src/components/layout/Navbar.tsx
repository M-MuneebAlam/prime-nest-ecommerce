'use client'
import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Search, User, ShoppingBag, Menu, X, ChevronDown } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { cn } from '@/lib/utils'

const shopCategories = [
  { name: 'All Products', href: '/shop' },
  { name: 'Perfumes', href: '/shop?category=perfumes' },
  { name: 'Candles', href: '/shop?category=candles' },
  { name: 'Body Care', href: '/shop?category=body-care' },
  { name: 'Home Fragrance', href: '/shop?category=home-fragrance' },
  { name: 'Gift Sets', href: '/shop?category=gift-sets' },
  { name: 'Accessories', href: '/shop?category=accessories' },
]

const navLinks = [
  { name: 'Collections', href: '/collections' },
  { name: 'About', href: '/about' },
  { name: 'Discover', href: '/discover' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [shopOpen, setShopOpen] = useState(false)
  const [cartCount] = useState(0)
  const pathname = usePathname()
  const shopRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
    setShopOpen(false)
  }, [pathname])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  /* ---------- scroll-aware colour tokens ---------- */
  const linkColor   = scrolled ? 'text-text-primary/65 hover:text-gold' : 'text-ivory/75 hover:text-gold'
  const iconColor   = scrolled ? 'text-text-primary/50 hover:text-gold' : 'text-ivory/60 hover:text-gold'
  const logoColor   = scrolled ? 'text-text-primary' : 'text-ivory'
  const logoSub     = scrolled ? 'text-text-primary/40' : 'text-ivory/45'
  const navBg       = scrolled
    ? 'bg-ivory/96 backdrop-blur-md border-b border-black/8 shadow-sm'
    : 'bg-transparent'
  const dropBg      = scrolled ? 'bg-ivory border border-black/8' : 'bg-dark border border-gold/15'
  const dropLinkCol = scrolled
    ? 'text-text-primary/60 hover:text-gold hover:bg-black/[0.03]'
    : 'text-ivory/60 hover:text-gold hover:bg-white/[0.03]'
  /* ------------------------------------------------ */

  return (
    <>
      <nav className={cn('fixed top-0 left-0 right-0 z-50 transition-all duration-500', navBg)}>
        <div className="max-w-screen-2xl mx-auto px-6 lg:px-16">
          <div className="flex items-center h-[72px] lg:h-[88px]">

            {/* ── Left nav (desktop) ── */}
            <div className="hidden lg:flex items-center gap-10 flex-1">
              <div
                ref={shopRef}
                className="relative"
                onMouseEnter={() => setShopOpen(true)}
                onMouseLeave={() => setShopOpen(false)}
              >
                <button className={cn('flex items-center gap-1.5 text-nav transition-colors duration-300', linkColor)}>
                  Shop
                  <ChevronDown className={cn('w-3 h-3 transition-transform duration-300', shopOpen && 'rotate-180')} />
                </button>

                <AnimatePresence>
                  {shopOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.2 }}
                      className={cn('absolute top-full left-0 mt-4 min-w-[200px] shadow-2xl', dropBg)}
                    >
                      {shopCategories.map((cat) => (
                        <Link
                          key={cat.name}
                          href={cat.href}
                          className={cn(
                            'block px-6 py-3 text-nav transition-colors duration-200 border-b border-white/5 last:border-0',
                            dropLinkCol
                          )}
                        >
                          {cat.name}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className={cn(
                    'text-nav transition-colors duration-300',
                    pathname === link.href ? 'text-gold' : linkColor
                  )}
                >
                  {link.name}
                </Link>
              ))}
            </div>

            {/* ── Centre logo ── */}
            <div className="flex-1 lg:flex-none flex justify-center">
              <Link href="/" className="flex flex-col items-center group">
                <span className={cn(
                  'font-serif text-[1.55rem] lg:text-[1.9rem] tracking-[0.28em] font-light leading-none transition-colors duration-500 group-hover:text-gold/80',
                  logoColor
                )}>
                  PRIME
                </span>
                <span className={cn(
                  'font-sans text-[0.48rem] tracking-[0.5em] uppercase mt-0.5 transition-colors duration-500',
                  logoSub
                )}>
                  NEST
                </span>
              </Link>
            </div>

            {/* ── Right icons ── */}
            <div className="flex items-center gap-5 flex-1 justify-end">
              <button aria-label="Search" className={cn('transition-colors duration-300', iconColor)}>
                <Search className="w-[18px] h-[18px]" />
              </button>

              <Link href="/account" aria-label="Account" className={cn('hidden lg:block transition-colors duration-300', iconColor)}>
                <User className="w-[18px] h-[18px]" />
              </Link>

              <button aria-label="Shopping bag" className={cn('relative transition-colors duration-300', iconColor)}>
                <ShoppingBag className="w-[18px] h-[18px]" />
                {cartCount > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 bg-gold text-dark text-[9px] font-medium w-4 h-4 rounded-full flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </button>

              <button
                aria-label="Menu"
                onClick={() => setMobileOpen(true)}
                className={cn('lg:hidden transition-colors duration-300 ml-1', iconColor)}
              >
                <Menu className="w-[22px] h-[22px]" />
              </button>
            </div>
          </div>
        </div>

        {/* Subtle bottom line when scrolled */}
        <div className={cn(
          'absolute bottom-0 left-0 right-0 h-px transition-opacity duration-500',
          scrolled ? 'opacity-100 bg-gold/15' : 'opacity-0'
        )} />
      </nav>

      {/* ── Mobile overlay ── */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[60] lg:hidden"
          >
            <div className="absolute inset-0 bg-dark/70 backdrop-blur-sm" onClick={() => setMobileOpen(false)} />

            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
              className="absolute right-0 top-0 bottom-0 w-[80vw] max-w-sm bg-ivory border-l border-black/8 flex flex-col"
            >
              {/* Header */}
              <div className="flex items-center justify-between px-8 py-6 border-b border-black/6">
                <Link href="/" className="flex flex-col" onClick={() => setMobileOpen(false)}>
                  <span className="font-serif text-text-primary text-2xl tracking-[0.28em] font-light">PRIME</span>
                  <span className="font-sans text-text-primary/35 text-[0.48rem] tracking-[0.5em] uppercase">NEST</span>
                </Link>
                <button onClick={() => setMobileOpen(false)} className="text-text-primary/40 hover:text-gold transition-colors">
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Links */}
              <div className="flex-1 overflow-y-auto px-8 py-8">
                <div className="space-y-1">
                  <p className="text-label text-gold/70 mb-4">Shop</p>
                  {shopCategories.map((cat, i) => (
                    <motion.div
                      key={cat.name}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05 + 0.1 }}
                    >
                      <Link
                        href={cat.href}
                        className="block py-2.5 text-text-primary/60 font-sans text-sm tracking-wider hover:text-gold transition-colors"
                        onClick={() => setMobileOpen(false)}
                      >
                        {cat.name}
                      </Link>
                    </motion.div>
                  ))}
                </div>

                <div className="h-px bg-black/6 my-6" />

                <div className="space-y-1">
                  {navLinks.map((link, i) => (
                    <motion.div
                      key={link.name}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05 + 0.4 }}
                    >
                      <Link
                        href={link.href}
                        className="block py-2.5 font-serif text-text-primary text-2xl font-light hover:text-gold transition-colors"
                        onClick={() => setMobileOpen(false)}
                      >
                        {link.name}
                      </Link>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Footer */}
              <div className="px-8 py-6 border-t border-black/6">
                <div className="flex items-center gap-4">
                  <Link href="/account" className="text-text-primary/35 hover:text-gold transition-colors">
                    <User className="w-5 h-5" />
                  </Link>
                  <button className="text-text-primary/35 hover:text-gold transition-colors">
                    <Search className="w-5 h-5" />
                  </button>
                  <button className="text-text-primary/35 hover:text-gold transition-colors">
                    <ShoppingBag className="w-5 h-5" />
                  </button>
                </div>
                <p className="text-text-primary/25 text-[0.625rem] tracking-widest uppercase mt-4">
                  Free shipping on orders over $200
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
