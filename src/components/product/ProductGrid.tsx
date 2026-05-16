import { Product } from '@/types'
import ProductCard from './ProductCard'
import { cn } from '@/lib/utils'

interface ProductGridProps {
  products: Product[]
  variant?: 'dark' | 'light'
  columns?: 2 | 3 | 4
  className?: string
}

export default function ProductGrid({
  products,
  variant = 'dark',
  columns = 4,
  className,
}: ProductGridProps) {
  const colClass = {
    2: 'grid-cols-1 sm:grid-cols-2',
    3: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4',
  }[columns]

  return (
    <div className={cn(`grid gap-5 lg:gap-6 ${colClass}`, className)}>
      {products.map((product) => (
        <ProductCard key={product.id} product={product} variant={variant} />
      ))}
    </div>
  )
}
