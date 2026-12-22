import { ExternalLink } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { buyUrl, type Product } from '@/data/products'
import { trackBuy } from '@/lib/analytics'

const base = 'inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-5 text-[0.95rem] font-bold transition-colors'
export const styles = {
  primary: `${base} bg-blue text-white hover:bg-blue-dark`,
  light: `${base} bg-white text-navy hover:bg-lilac`,
  outline: `${base} border border-line bg-white text-navy hover:border-navy`,
  ghost: `${base} border border-white/35 text-white hover:border-white hover:bg-white/10`,
}

export function ButtonLink({ to, variant = 'primary', className = '', children }: { to: string; variant?: keyof typeof styles; className?: string; children: ReactNode }) {
  return <Link to={to} className={`${styles[variant]} ${className}`}>{children}</Link>
}

export function BuyButton({ product, variant = 'primary', className = '' }: { product: Product; variant?: keyof typeof styles; className?: string }) {
  return (
    <a href={buyUrl(product)} target="_blank" rel="noopener" className={`${styles[variant]} ${className}`}
      onClick={() => trackBuy(product.slug, product.name, product.price)}>
      {product.price === 0 ? 'Ambil gratis' : 'Beli sekarang'}
      <ExternalLink size={16} aria-hidden="true" />
      <span className="sr-only">: {product.name}, buka di Lynk.id</span>
    </a>
  )
}

export function Cover({ product, eager, className = '', sizes = '(min-width: 1024px) 280px, (min-width: 640px) 45vw, 92vw' }: { product: Product; eager?: boolean; className?: string; sizes?: string }) {
  return (
    <img src={`/produk/${product.slug}.webp`} srcSet={`/produk/${product.slug}-400.webp 400w, /produk/${product.slug}.webp 718w`} sizes={sizes}
      width={718} height={718} alt={`Sampul ${product.name}`} loading={eager ? 'eager' : 'lazy'} decoding="async"
      className={`aspect-square w-full object-cover ${className}`} />
  )
}

export function Heading({ title, text, children }: { title: string; text?: string; children?: ReactNode }) {
  return (
    <div className="mb-9 flex flex-wrap items-end justify-between gap-x-8 gap-y-4 md:mb-12">
      <div className="max-w-2xl">
        <h2 className="text-3xl font-extrabold leading-tight md:text-[2.6rem]">{title}</h2>
        {text && <p className="mt-3 text-lg text-muted">{text}</p>}
      </div>
      {children}
    </div>
  )
}
