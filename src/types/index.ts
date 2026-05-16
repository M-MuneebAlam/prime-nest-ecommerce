export interface Product {
  id: string
  slug: string
  name: string
  subtitle: string
  category: string
  collection: string
  price: number
  originalPrice?: number
  image: string
  images: string[]
  description: string
  longDescription?: string
  notes: {
    top: string[]
    heart: string[]
    base: string[]
  }
  size: string
  concentration: string
  featured?: boolean
  bestSeller?: boolean
  isNew?: boolean
  tags?: string[]
}

export interface Collection {
  id: string
  slug: string
  name: string
  tagline: string
  description: string
  image: string
  coverImage: string
  productCount: number
  featured?: boolean
}

export interface Category {
  id: string
  name: string
  slug: string
  icon: string
  description: string
}

export interface Testimonial {
  id: string
  name: string
  location: string
  rating: number
  text: string
  product: string
}

export interface Article {
  id: string
  slug: string
  title: string
  subtitle: string
  category: string
  date: string
  image: string
  excerpt: string
  readTime: number
}
