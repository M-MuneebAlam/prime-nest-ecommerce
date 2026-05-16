'use client'
import { cn } from '@/lib/utils'
import { ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { ButtonHTMLAttributes, ReactNode } from 'react'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'gold' | 'ghost' | 'dark'
  size?: 'sm' | 'md' | 'lg'
  href?: string
  showArrow?: boolean
  children: ReactNode
}

export default function Button({
  variant = 'gold',
  size = 'md',
  href,
  showArrow = false,
  children,
  className,
  ...props
}: ButtonProps) {
  const base =
    'inline-flex items-center gap-3 font-sans font-light uppercase tracking-luxury transition-all duration-300 cursor-pointer'

  const variants = {
    gold: 'border border-gold/60 text-ivory px-8 py-3.5 text-xs hover:bg-gold hover:text-dark hover:border-gold',
    ghost: 'text-ivory/70 text-xs hover:text-gold',
    dark: 'bg-dark border border-gold/30 text-ivory px-8 py-3.5 text-xs hover:border-gold',
  }

  const sizes = {
    sm: 'text-[0.625rem] px-6 py-2.5',
    md: 'text-xs px-8 py-3.5',
    lg: 'text-xs px-10 py-4',
  }

  const classes = cn(
    base,
    variants[variant],
    variant !== 'ghost' && sizes[size],
    className
  )

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
        {showArrow && <ArrowRight className="w-3.5 h-3.5" />}
      </Link>
    )
  }

  return (
    <button className={classes} {...props}>
      {children}
      {showArrow && <ArrowRight className="w-3.5 h-3.5" />}
    </button>
  )
}
