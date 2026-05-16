import Hero from '@/components/home/Hero'
import CategoryGrid from '@/components/home/CategoryGrid'
import SignatureCollection from '@/components/home/SignatureCollection'
import BestSellers from '@/components/home/BestSellers'
import Testimonials from '@/components/home/Testimonials'
import NewsletterSection from '@/components/home/NewsletterSection'
import TrustBadges from '@/components/home/TrustBadges'
import DiscoverTeaser from '@/components/home/DiscoverTeaser'

export default function HomePage() {
  return (
    <>
      <Hero />
      <CategoryGrid />
      <SignatureCollection />
      <BestSellers />
      <DiscoverTeaser />
      <Testimonials />
      <NewsletterSection />
      <TrustBadges />
    </>
  )
}
