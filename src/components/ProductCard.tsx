import { Link } from 'react-router'
import { categoryName, formatPrice, type Product } from '@/data/products'
import { BuyButton, Cover, styles } from './ui'

/** Mendatar di HP supaya daftar tetap ringkas, tegak di layar yang lebih lebar. */
export default function ProductCard({ product: p }: { product: Product }) {
  return (
    <article className="grid h-full grid-cols-[7rem_1fr] gap-x-4 rounded-2xl border border-line bg-white p-4 shadow-card sm:flex sm:flex-col sm:overflow-hidden sm:p-0">
      <Link to={`/produk/${p.slug}`} className="block" tabIndex={-1} aria-hidden="true">
        <Cover product={p} className="rounded-xl sm:rounded-none" sizes="(min-width: 1024px) 280px, (min-width: 640px) 45vw, 112px" />
      </Link>
      <div className="contents sm:flex sm:flex-1 sm:flex-col sm:p-5">
        <div>
          <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm font-semibold text-violet">
            {categoryName(p.categories[0])}
            {p.isNew && <span className="rounded-md bg-gold px-2 py-0.5 text-xs font-bold text-navy">Baru</span>}
            {p.featured && <span className="rounded-md bg-lilac px-2 py-0.5 text-xs font-bold">Unggulan</span>}
          </p>
          <h3 className="mt-1.5 text-base font-bold leading-snug sm:text-lg"><Link to={`/produk/${p.slug}`} className="hover:underline">{p.name}</Link></h3>
          <p className="mt-1.5 text-sm leading-relaxed text-muted sm:mt-2 sm:text-[0.95rem]">{p.summary}</p>
          {p.skb && (
            <ul className="mt-3 flex flex-wrap gap-1.5 text-xs font-bold text-navy" aria-label="Isi paket">
              {['Ebook', 'Tryout CAT', `${p.skb.questions} soal`, 'Pembahasan'].map((t) => <li key={t} className="rounded-md bg-mist px-2 py-1">{t}</li>)}
            </ul>
          )}
        </div>
        <div className="col-span-2 mt-4 sm:mt-auto sm:pt-5">
          <p className="text-xl font-extrabold text-navy">{formatPrice(p.price)}</p>
          <div className="mt-3 grid grid-cols-2 gap-2 sm:mt-4 sm:grid-cols-1">
            <BuyButton product={p} className="px-3!" />
            <Link to={`/produk/${p.slug}`} className={`${styles.outline} px-3!`}>Detail produk<span className="sr-only">: {p.name}</span></Link>
          </div>
        </div>
      </div>
    </article>
  )
}
