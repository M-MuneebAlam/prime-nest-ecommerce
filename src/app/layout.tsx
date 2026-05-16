import type { Metadata } from 'next'
import { Cormorant_Garamond, Jost } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
})

const jost = Jost({
  subsets: ['latin'],
  weight: ['200', '300', '400', '500', '600'],
  variable: '--font-jost',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'PRIME NEST | Luxury Fragrances',
    template: '%s | PRIME NEST',
  },
  description:
    'Crafted for timeless elegance. Each fragrance is a masterpiece, blended with the rarest ingredients for those who appreciate the exceptional.',
  keywords: ['luxury perfume', 'fragrance', 'extrait de parfum', 'niche perfume', 'oud', 'designer perfume'],
  openGraph: {
    title: 'PRIME NEST | Luxury Fragrances',
    description: 'Crafted for timeless elegance.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${jost.variable}`}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <body className="bg-ivory text-text-primary font-sans antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
