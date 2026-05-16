import Link from 'next/link'
import { Instagram, Facebook, Youtube, Twitter } from 'lucide-react'

const shopLinks = [
  { name: 'All Fragrances', href: '/shop' },
  { name: 'Signature Collection', href: '/collections/signature' },
  { name: 'Les Classiques', href: '/collections/les-classiques' },
  { name: 'Jardin Secret', href: '/collections/jardin-secret' },
  { name: 'Escape', href: '/collections/escape' },
  { name: 'Gift Sets', href: '/shop?category=gift-sets' },
]

const infoLinks = [
  { name: 'Our Story', href: '/about' },
  { name: 'Discover', href: '/discover' },
  { name: 'Fragrance Guide', href: '/discover/guide-to-concentration' },
  { name: 'Sustainability', href: '/about#sustainability' },
  { name: 'Careers', href: '/about#careers' },
]

const serviceLinks = [
  { name: 'Contact Us', href: '/contact' },
  { name: 'Shipping & Returns', href: '/shipping' },
  { name: 'FAQ', href: '/faq' },
  { name: 'Store Locator', href: '/stores' },
  { name: 'Privacy Policy', href: '/privacy' },
]

export default function Footer() {
  return (
    <footer className="bg-[#080808] border-t border-gold/10">
      {/* Top strip */}
      <div className="border-b border-gold/10 py-5 px-6 lg:px-16">
        <div className="max-w-screen-2xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-label text-ivory/40">
            Complimentary shipping on orders over $200
          </p>
          <div className="flex items-center gap-8">
            <p className="text-label text-ivory/40">Free samples with every order</p>
            <p className="text-label text-ivory/40">Luxury gift packaging available</p>
          </div>
        </div>
      </div>

      {/* Main footer content */}
      <div className="max-w-screen-2xl mx-auto px-6 lg:px-16 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-8">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex flex-col mb-8">
              <span className="font-serif text-ivory text-4xl tracking-[0.28em] font-light leading-none">
                PRIME
              </span>
              <span className="font-sans text-ivory/40 text-[0.5rem] tracking-[0.5em] uppercase mt-1">
                NEST
              </span>
            </Link>

            <p className="font-sans text-ivory/40 text-sm leading-relaxed max-w-xs mb-8">
              Each fragrance is a masterpiece, blended with the rarest ingredients for those who appreciate the exceptional.
            </p>

            {/* Social icons */}
            <div className="flex items-center gap-5">
              {[
                { Icon: Instagram, href: '#' },
                { Icon: Facebook, href: '#' },
                { Icon: Youtube, href: '#' },
                { Icon: Twitter, href: '#' },
              ].map(({ Icon, href }, i) => (
                <Link
                  key={i}
                  href={href}
                  className="text-ivory/30 hover:text-gold transition-colors duration-300"
                >
                  <Icon className="w-[18px] h-[18px]" />
                </Link>
              ))}
            </div>
          </div>

          {/* Navigation columns */}
          <div>
            <h4 className="text-label text-gold/80 mb-6">Shop</h4>
            <ul className="space-y-3">
              {shopLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="font-sans text-ivory/40 text-sm hover:text-ivory/80 transition-colors duration-300"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-label text-gold/80 mb-6">Maison</h4>
            <ul className="space-y-3">
              {infoLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="font-sans text-ivory/40 text-sm hover:text-ivory/80 transition-colors duration-300"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-label text-gold/80 mb-6">Service</h4>
            <ul className="space-y-3">
              {serviceLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="font-sans text-ivory/40 text-sm hover:text-ivory/80 transition-colors duration-300"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Newsletter */}
        <div className="border-t border-gold/10 mt-16 pt-12">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div>
              <h4 className="font-serif text-ivory text-2xl font-light mb-2">
                Join the Inner Circle
              </h4>
              <p className="font-sans text-ivory/40 text-sm">
                Be the first to discover new collections and exclusive offers.
              </p>
            </div>
            <div className="flex w-full lg:w-auto">
              <input
                type="email"
                placeholder="Your email address"
                className="bg-transparent border border-gold/20 text-ivory/70 placeholder-ivory/25 font-sans text-sm px-5 py-3 flex-1 lg:w-72 focus:border-gold/50 transition-colors duration-300 outline-none"
              />
              <button className="bg-gold text-dark font-sans text-xs tracking-luxury uppercase px-6 py-3 hover:bg-gold/90 transition-colors duration-300 whitespace-nowrap">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gold/10 px-6 lg:px-16 py-5">
        <div className="max-w-screen-2xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-sans text-ivory/25 text-[0.625rem] tracking-widest uppercase">
            © 2026 Prime Nest. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {['Terms', 'Privacy', 'Cookies'].map((item) => (
              <Link
                key={item}
                href={`/${item.toLowerCase()}`}
                className="font-sans text-ivory/25 text-[0.625rem] tracking-widest uppercase hover:text-ivory/60 transition-colors"
              >
                {item}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
