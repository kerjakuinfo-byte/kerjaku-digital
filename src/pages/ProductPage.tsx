import { Check, ExternalLink } from 'lucide-react'
import { Link, useParams } from 'react-router'
import ProductCard from '@/components/ProductCard'
import { BuyButton, Cover, Heading } from '@/components/ui'
import { categoryName, formatPrice, getProduct, pick, products, type Product } from '@/data/products'
import { skbDevices, skbFaqs, skbTerms, skbUsage } from '@/data/skb'
import { site } from '@/data/site'
import Faq from '@/components/Faq'
import NotFound from './NotFound'

const List = ({ title, items }: { title: string; items: string[] }) => (
  <section className="border-t border-line py-8">
    <h2 className="text-2xl font-extrabold">{title}</h2>
    <ul className="mt-4 grid gap-3">
      {items.map((t) => <li key={t} className="flex gap-3 leading-relaxed"><Check className="mt-1 size-5 shrink-0 text-blue" strokeWidth={3} aria-hidden="true" /><span>{t}</span></li>)}
    </ul>
  </section>
)

const related = (p: Product) =>
  products.filter((x) => x.slug !== p.slug && !p.includes?.includes(x.slug))
    .sort((a, b) => Number(b.categories[0] === p.categories[0]) - Number(a.categories[0] === p.categories[0])).slice(0, 4)

export default function ProductPage() {
  const p = getProduct(useParams().slug)
  if (!p) return <NotFound />
  const included = pick(p.includes ?? [])
  return (
    <div>
      <div className="wrap pt-6 md:pt-10">
        <nav aria-label="Lokasi halaman" className="text-[0.95rem] text-muted"><Link to="/katalog" className="inline-block py-2 font-semibold text-blue hover:underline">Katalog</Link><span className="mx-2" aria-hidden="true">/</span><Link to={p.skb ? '/skb-cpns-2026' : `/katalog?kategori=${p.categories[0]}`} className="inline-block py-2 font-semibold text-blue hover:underline">{categoryName(p.categories[0])}</Link></nav>
        <div className="mt-4 grid gap-8 lg:grid-cols-[1fr_1fr] lg:gap-14">
          <Cover key={p.slug} product={p} eager className="rounded-3xl border border-line" sizes="(min-width: 1024px) 560px, 92vw" />
          <div className="lg:py-4">
            <h1 className="text-3xl font-extrabold leading-tight md:text-[2.75rem]">{p.name}</h1>
            {p.description.map((d) => <p key={d} className="mt-4 text-lg leading-relaxed text-muted">{d}</p>)}
            {p.skb && (
              <dl className="mt-6 grid grid-cols-2 gap-x-6 border-t border-line sm:grid-cols-4 lg:grid-cols-2">
                {p.skb.facts.map(([n, t]) => <div key={t} className="flex flex-col-reverse border-b border-line py-3"><dt className="text-[0.95rem] text-muted">{t}</dt><dd className="text-2xl font-extrabold text-navy">{n}</dd></div>)}
              </dl>
            )}
            <p className="mt-7 text-4xl font-extrabold text-navy">{formatPrice(p.price)}</p>
            {p.flexiblePrice && <p className="mt-1.5 text-muted">Nominal pembayaran kamu isi sendiri di halaman Lynk.id.</p>}
            <BuyButton product={p} className="mt-5 min-h-14! w-full text-lg! sm:w-auto sm:px-10!" />
            <p className="mt-3 flex items-start gap-2 text-[0.95rem] text-muted"><ExternalLink className="mt-0.5 size-4 shrink-0" aria-hidden="true" />Dilanjutkan di Lynk.id, toko resmi Kerjaku. File diunduh lewat Member Area.</p>
            <p className="mt-5 font-semibold">Format: {p.format}</p>
          </div>
        </div>
        <div className="mt-12 grid gap-x-14 lg:grid-cols-[1.5fr_1fr]">
          <div>
            <List title="Isi produk" items={p.contents} />
            {p.skb && (
              <section className="border-t border-line py-8">
                <h2 className="text-2xl font-extrabold">Daftar isi ebook</h2>
                <ol className="mt-4 grid gap-x-8 sm:grid-cols-2">{p.skb.topics.map((t, i) => <li key={t} className="flex gap-3 border-b border-line py-2.5"><span className="w-6 shrink-0 font-extrabold text-violet tabular-nums">{i + 1}</span><span>{t}</span></li>)}</ol>
              </section>
            )}
            {p.skb && <List title="Cara memakai" items={skbUsage} />}
            {included.length > 0 && (
              <section className="border-t border-line py-8"><h2 className="text-2xl font-extrabold">Toolkit di dalam paket</h2>
                <ul className="mt-4 grid gap-3 sm:grid-cols-2">{included.map((x) => <li key={x.slug}><Link to={`/produk/${x.slug}`} className="group flex items-center gap-3 rounded-2xl bg-mist p-2.5"><Cover product={x} sizes="64px" className="w-16! shrink-0 rounded-xl" /><span className="font-bold leading-snug text-navy group-hover:underline">{x.name}</span></Link></li>)}</ul>
              </section>
            )}
          </div>
          <div>
            <List title="Manfaat" items={p.benefits} />
            <List title="Cocok untuk" items={p.audience} />
            <section className="mb-8 rounded-2xl bg-lilac p-6"><h2 className="text-xl font-extrabold">Catatan jujur</h2><p className="mt-2 leading-relaxed">{p.note}</p></section>
            {p.skb && <List title="Perangkat" items={skbDevices} />}
            {p.skb && <List title="Ketentuan pembelian dan akses" items={skbTerms} />}
          </div>
        </div>
        {p.previews > 0 && (
          <section className="border-t border-line py-10">
            <h2 className="text-2xl font-extrabold">Preview isi</h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: p.previews }, (_, i) => <a key={i} href={`/produk/${p.slug}-${i + 2}.webp`} target="_blank" rel="noopener"><img src={`/produk/${p.slug}-${i + 2}.webp`} alt={`Preview ${i + 1} ${p.name}`} width={718} height={718} loading="lazy" decoding="async" className="aspect-square w-full rounded-2xl border border-line object-cover" /></a>)}
            </div>
          </section>
        )}
        {p.skb && <section className="border-t border-line py-10"><h2 className="mb-5 text-2xl font-extrabold">Pertanyaan tentang paket SKB</h2><Faq items={skbFaqs} /></section>}
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-line pt-8"><span className="text-2xl font-extrabold text-navy">{formatPrice(p.price)}</span><BuyButton product={p} className="w-full sm:w-auto" /></div>
        <p className="py-8 text-muted">Ada pertanyaan soal produk ini? <a className="font-bold text-blue underline" href={site.whatsapp} target="_blank" rel="noopener">Tanya lewat WhatsApp</a>. Lisensi untuk penggunaan pribadi satu pembeli.</p>
      </div>
      <section className="bg-mist"><div className="wrap band"><Heading title="Produk lainnya" /><div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{related(p).map((x) => <ProductCard key={x.slug} product={x} />)}</div></div></section>
    </div>
  )
}
