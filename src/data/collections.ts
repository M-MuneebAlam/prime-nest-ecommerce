import { Collection, Article, Testimonial } from '@/types'

export const collections: Collection[] = [
  {
    id: '1',
    slug: 'signature',
    name: 'Signature',
    tagline: 'The Art of Masterful Composition',
    description:
      'Our most iconic creations — each one a statement of who you are. The Signature Collection represents the pinnacle of our craft, reserved for those who demand nothing less than extraordinary.',
    image: '/products/product-01.jpeg',
    coverImage: '/products/product-11.jpeg',
    productCount: 3,
    featured: true,
  },
  {
    id: '2',
    slug: 'les-classiques',
    name: 'Les Classiques',
    tagline: 'Timeless Feminine Elegance',
    description:
      'Inspired by the great feminine traditions of French perfumery, Les Classiques celebrates grace, purity, and the enduring power of flowers. These are fragrances for every chapter of a woman\'s story.',
    image: '/products/product-05.jpeg',
    coverImage: '/products/product-06.jpeg',
    productCount: 2,
  },
  {
    id: '3',
    slug: 'jardin-secret',
    name: 'Jardin Secret',
    tagline: 'Where Nature Grows Wild',
    description:
      'A verdant world of forbidden gardens and ancient forests. The Jardin Secret collection draws from the living world — crushed leaves, rain-soaked earth, and night-blooming flowers.',
    image: '/products/product-08.jpeg',
    coverImage: '/products/product-07.jpeg',
    productCount: 3,
  },
  {
    id: '4',
    slug: 'escape',
    name: 'Escape',
    tagline: 'Journeys Without Destination',
    description:
      'For those who carry wanderlust in their soul. The Escape collection captures the sensation of faraway places — golden shores, open skies, and the freedom of having nowhere to be.',
    image: '/products/product-02.jpeg',
    coverImage: '/products/product-04.jpeg',
    productCount: 3,
  },
]

export function getCollectionBySlug(slug: string): Collection | undefined {
  return collections.find((c) => c.slug === slug)
}

export const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Isabelle M.',
    location: 'Paris, France',
    rating: 5,
    text: 'Ombre Mystique is unlike anything I have ever encountered. It is dark, complex, and utterly addictive. I receive compliments every single time I wear it. This is a fragrance for life.',
    product: 'Ombre Mystique',
  },
  {
    id: '2',
    name: 'Sophia L.',
    location: 'New York, USA',
    rating: 5,
    text: 'Ivoire Précieux is the most elegant fragrance I own. It is clean and sophisticated without being cold — there is a warmth to it that feels like a second skin. Absolutely exquisite.',
    product: 'Ivoire Précieux',
  },
  {
    id: '3',
    name: 'Amir K.',
    location: 'Dubai, UAE',
    rating: 5,
    text: 'Oud Nomade captures the soul of the Middle East with unparalleled authenticity. The saffron and aged oud are perfectly balanced. This is true luxury — not a single false note.',
    product: 'Oud Nomade',
  },
]

export const articles: Article[] = [
  {
    id: '1',
    slug: 'the-art-of-oud',
    title: 'The Art of Oud',
    subtitle: 'A Journey Through the Ancient Wood',
    category: 'Ingredients',
    date: '2026-04-15',
    image: '/products/product-01.jpeg',
    excerpt:
      'Oud — or agarwood — is one of the most precious and complex raw materials in all of perfumery. We trace its journey from the forests of Assam to the heart of our Signature collection.',
    readTime: 8,
  },
  {
    id: '2',
    slug: 'the-language-of-flowers',
    title: 'The Language of Flowers',
    subtitle: 'How Floral Absolutes Shape Modern Perfumery',
    category: 'Craft',
    date: '2026-03-28',
    image: '/products/product-06.jpeg',
    excerpt:
      'From the rose fields of Grasse to the jasmine harvest in Egypt, we explore the botanical world that underpins the greatest fragrances ever created.',
    readTime: 6,
  },
  {
    id: '3',
    slug: 'scent-memory',
    title: 'Scent and Memory',
    subtitle: 'Why Fragrance Is the Most Powerful Sense',
    category: 'Philosophy',
    date: '2026-03-10',
    image: '/products/product-08.jpeg',
    excerpt:
      'The olfactory system is uniquely connected to the limbic brain — the seat of emotion and memory. We explore why a single scent can transport you to a moment decades past.',
    readTime: 5,
  },
  {
    id: '4',
    slug: 'guide-to-concentration',
    title: 'Eau de Parfum vs Extrait',
    subtitle: 'A Guide to Fragrance Concentration',
    category: 'Guide',
    date: '2026-02-20',
    image: '/products/product-11.jpeg',
    excerpt:
      'Understanding the difference between fragrance concentrations is essential to choosing the right scent for the right occasion. Our experts explain everything you need to know.',
    readTime: 4,
  },
]
