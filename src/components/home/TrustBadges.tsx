import { Package, Gift, Sparkles, Shield } from 'lucide-react'
import AnimatedSection from '@/components/ui/AnimatedSection'

const badges = [
  {
    Icon: Package,
    title: 'Complimentary Shipping',
    subtitle: 'On all orders over $200',
  },
  {
    Icon: Gift,
    title: 'Luxury Packaging',
    subtitle: 'Timeless & Elegant',
  },
  {
    Icon: Sparkles,
    title: 'Exclusive Ingredients',
    subtitle: 'Sourced Worldwide',
  },
  {
    Icon: Shield,
    title: 'Secure Payments',
    subtitle: 'Safe & Encrypted',
  },
]

export default function TrustBadges() {
  return (
    <section className="bg-[#080808] border-t border-gold/10 py-10 lg:py-12">
      <div className="max-w-screen-2xl mx-auto px-6 lg:px-16">
        <AnimatedSection>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0">
            {badges.map((badge, i) => (
              <div
                key={badge.title}
                className={`flex items-center gap-4 ${
                  i < badges.length - 1
                    ? 'lg:border-r lg:border-gold/10 lg:pr-8'
                    : ''
                } ${i > 0 ? 'lg:pl-8' : ''}`}
              >
                <badge.Icon className="w-6 h-6 text-gold/60 flex-shrink-0" strokeWidth={1} />
                <div>
                  <p className="font-sans text-ivory/70 text-[0.7rem] tracking-wider uppercase font-light">
                    {badge.title}
                  </p>
                  <p className="font-sans text-ivory/30 text-[0.6rem] tracking-wider mt-0.5">
                    {badge.subtitle}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
