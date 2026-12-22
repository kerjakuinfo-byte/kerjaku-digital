import { Search } from 'lucide-react'
import { useState } from 'react'
import { useSearchParams } from 'react-router'
import ProductCard from '@/components/ProductCard'
import { styles } from '@/components/ui'
import { categories, categoryName, products, type Product } from '@/data/products'

const sorts: Record<string, { label: string; fn: (a: Product, b: Product) => number }> = {
  unggulan: { label: 'Unggulan', fn: (a, b) => Number(!!b.featured) - Number(!!a.featured) },
  terbaru: { label: 'Terbaru', fn: (a, b) => b.updatedAt.localeCompare(a.updatedAt) },
  termurah: { label: 'Harga terendah', fn: (a, b) => a.price - b.price },
  termahal: { label: 'Harga tertinggi', fn: (a, b) => b.price - a.price },
  nama: { label: 'Nama A–Z', fn: (a, b) => a.name.localeCompare(b.name, 'id') },
}

const searchable = (p: Product) =>
  [p.name, p.summary, p.format, ...p.description, ...p.contents, ...p.audience, ...p.categories.map(categoryName)].join(' ').toLowerCase()

export default function Catalog() {
  const [params, setParams] = useSearchParams()
  // Disimpan lokal supaya ketikan cepat tidak ada huruf yang hilang; URL mengikuti.
  const [q, setQ] = useState(params.get('q') ?? '')
  const cat = categories.find((c) => c.id === params.get('kategori'))?.id
  const sort = sorts[params.get('urut') ?? ''] ? params.get('urut')! : 'unggulan'
  const set = (key: string, value: string) =>
    setParams((prev) => { const n = new URLSearchParams(prev); if (value) n.set(key, value); else n.delete(key); return n }, { replace: true, preventScrollReset: true })

  const words = q.toLowerCase().split(/\s+/).filter(Boolean)
  const list = products
    .filter((p) => (!cat || p.categories.includes(cat)) && words.every((w) => searchable(p).includes(w)))
    .sort(sorts[sort].fn)
  const chip = (on: boolean) => `min-h-11 shrink-0 rounded-xl border px-4 text-[0.95rem] font-semibold transition-colors ${on ? 'border-navy bg-navy text-white' : 'border-line bg-white text-ink hover:border-navy'}`

  return (
    <div className="wrap py-10 md:py-16">
      <h1 className="text-4xl font-extrabold md:text-5xl">Katalog produk</h1>
      <p className="mt-3 max-w-2xl text-lg text-muted">Toolkit, ebook, dan template Kerjaku. Pembelian dilanjutkan di toko resmi Lynk.id.</p>
      <div className="mt-8 grid gap-3 sm:grid-cols-[1fr_auto]">
        <label className="relative block">
          <span className="sr-only">Cari produk</span>
          <Search className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted" aria-hidden="true" />
          <input type="search" value={q} onChange={(e) => { setQ(e.target.value); set('q', e.target.value) }} placeholder="Cari produk, misalnya CV atau CPNS" className="h-13 w-full rounded-xl border border-[#8d98b8] bg-white pl-12 pr-4 text-base placeholder:text-muted" />
        </label>
        <label className="flex items-center gap-3 font-semibold">
          <span className="shrink-0">Urutkan</span>
          <select value={sort} onChange={(e) => set('urut', e.target.value === 'unggulan' ? '' : e.target.value)} className="h-13 w-full rounded-xl border border-[#8d98b8] bg-white px-4 text-base font-medium">
            {Object.entries(sorts).map(([k, s]) => <option key={k} value={k}>{s.label}</option>)}
          </select>
        </label>
      </div>
      <div role="group" aria-label="Filter kategori" className="mt-5 flex flex-wrap gap-2">
        <button type="button" aria-pressed={!cat} className={chip(!cat)} onClick={() => set('kategori', '')}>Semua</button>
        {categories.map((c) => <button key={c.id} type="button" aria-pressed={cat === c.id} className={chip(cat === c.id)} onClick={() => set('kategori', c.id)}>{c.name}</button>)}
      </div>
      <p className="mb-5 mt-8 font-semibold text-muted" aria-live="polite">{list.length} produk</p>
      {list.length > 0 ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">{list.map((p) => <ProductCard key={p.slug} product={p} />)}</div>
      ) : (
        <div className="rounded-2xl bg-mist p-8 md:p-12">
          <h2 className="text-2xl font-extrabold">{q ? `Tidak ada produk yang cocok dengan “${q}”` : `Belum ada produk ${cat ? categoryName(cat) : ''}`}</h2>
          <p className="mt-2 text-muted">{q ? 'Coba kata yang lebih umum, seperti CV, interview, atau CPNS.' : 'Produk untuk kategori ini belum tersedia di toko. Lihat kategori lain dulu.'}</p>
          <button type="button" className={`${styles.primary} mt-6`} onClick={() => { setQ(''); setParams({}, { replace: true }) }}>Tampilkan semua produk</button>
        </div>
      )}
    </div>
  )
}
