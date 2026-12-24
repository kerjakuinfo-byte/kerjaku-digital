import { Link } from 'react-router'
import Faq from '@/components/Faq'
import ProductCard from '@/components/ProductCard'
import StageChecklist from '@/components/StageChecklist'
import { BuyButton, ButtonLink, Cover, Heading } from '@/components/ui'
import { bestSellerSlugs, formatPrice, getProduct, newest, pick, products, recommendations } from '@/data/products'
import { faqs, steps } from '@/data/site'

const bundle = getProduct('fresh-graduate-career-bundle')
const Grid = ({ items }: { items: typeof products }) => (
  <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{items.map((p) => <ProductCard key={p.slug} product={p} />)}</div>
)

function Hero() {
  return (
    <section className="on-navy relative overflow-hidden bg-navy">
      {/* Centang logo dalam skala besar */}
      <svg viewBox="0 0 600 500" className="pointer-events-none absolute -bottom-24 left-[22%] w-[52rem] max-w-none" fill="none" stroke="var(--color-navy-soft)" strokeWidth="96" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M60 250 220 400 540 70" /></svg>
      <div className="wrap relative grid items-center gap-10 py-12 md:py-16 lg:grid-cols-[1.15fr_1fr] lg:gap-16 lg:py-24">
        <div>
          <h1 className="text-[2.5rem] font-extrabold leading-[1.08] text-white sm:text-6xl lg:text-[4rem]">Upgrade Skill, Bangun Karier, Raih Peluang Lebih Besar.</h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/85">Temukan berbagai toolkit digital, ebook, template, dan panduan praktis untuk meningkatkan produktivitas dan mengembangkan karier Anda.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink to="/katalog">Jelajahi Produk</ButtonLink>
            <ButtonLink to="/katalog?urut=terbaru" variant="ghost">Lihat Koleksi Terbaru</ButtonLink>
          </div>
        </div>
        <StageChecklist />
      </div>
    </section>
  )
}

function SkbBand() {
  const items = products.filter((p) => p.skb)
  return (
    <section className="on-navy border-t border-white/12 bg-navy text-white">
      <div className="wrap grid items-center gap-8 py-14 lg:grid-cols-[1.05fr_1fr] lg:gap-14">
        <div>
          <h2 className="text-3xl font-extrabold leading-tight text-white md:text-[2.6rem]">Baru: persiapan SKB CPNS 2026 per formasi</h2>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-white/85">Ebook materi, bank soal, tryout CAT, dan pembahasan. Mulai {formatPrice(Math.min(...items.map((p) => p.price)))} untuk satu formasi.</p>
          <ul className="mt-6 grid border-t border-white/20 sm:grid-cols-2 sm:gap-x-8">
            {items.map((p) => <li key={p.slug} className="border-b border-white/20"><Link to={`/produk/${p.slug}`} className="flex min-h-12 items-center font-semibold hover:underline">{p.skb!.formation}</Link></li>)}
          </ul>
          <ButtonLink to="/skb-cpns-2026" className="mt-7 bg-gold! text-navy! hover:bg-white!">Lihat Produk SKB</ButtonLink>
        </div>
        <img src="/skb/hero.webp" srcSet="/skb/hero-700.webp 700w, /skb/hero.webp 1200w" sizes="(min-width: 1024px) 560px, 92vw" width={1200} height={960} loading="lazy" decoding="async" alt="Sampul ebook SKB CPNS 2026 Kerjaku" className="w-full" />
      </div>
    </section>
  )
}

function Bundle() {
  if (!bundle) return null
  const items = pick(bundle.includes ?? [])
  const total = items.reduce((n, p) => n + p.price, 0)
  return (
    <section className="on-navy bg-violet text-white">
      <div className="wrap band grid items-center gap-10 lg:grid-cols-[0.85fr_1fr] lg:gap-16">
        <Cover product={bundle} className="rounded-3xl shadow-sheet" sizes="(min-width: 1024px) 520px, 92vw" />
        <div>
          <h2 className="text-3xl font-extrabold leading-tight text-white md:text-[2.6rem]">Paket premium: enam toolkit, satu rencana 30 hari</h2>
          <p className="mt-4 text-lg leading-relaxed text-white/90">{bundle.description[1]}</p>
          <ul className="mt-6 border-t border-white/25">
            {items.map((p) => (
              <li key={p.slug} className="border-b border-white/25">
                <Link to={`/produk/${p.slug}`} className="flex min-h-12 items-center justify-between gap-4 py-2.5 font-semibold hover:underline"><span>{p.name}</span><span className="shrink-0 text-white/85">{formatPrice(p.price)}</span></Link>
              </li>
            ))}
          </ul>
          <p className="mt-6 flex flex-wrap items-baseline gap-x-4 gap-y-1"><span className="text-4xl font-extrabold">{formatPrice(bundle.price)}</span><span className="text-white/90">Harga satuannya berjumlah {formatPrice(total)}</span></p>
          <div className="mt-6 flex flex-wrap gap-3">
            <BuyButton product={bundle} variant="light" />
            <ButtonLink to={`/produk/${bundle.slug}`} variant="ghost">Detail produk</ButtonLink>
          </div>
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  const best = pick(bestSellerSlugs)
  return (
    <>
      <Hero />
      <SkbBand />
      {best.length > 0 && <section className="wrap band pb-0!"><Heading title="Produk terlaris" /><Grid items={best} /></section>}
      <section className="wrap band">
        <Heading title="Produk unggulan" text="Empat toolkit yang menemani proses melamar kerja, dari CV sampai interview."><ButtonLink to="/katalog" variant="outline">Lihat semua produk</ButtonLink></Heading>
        <Grid items={products.filter((p) => p.featured && !p.includes)} />
      </section>
      <Bundle />
      <section className="wrap band">
        <Heading title="Produk terbaru" text="Yang baru ditambahkan atau diperbarui di toko." />
        <Grid items={newest().slice(0, 4)} />
      </section>
      <section className="bg-mist">
        <div className="wrap band">
          <Heading title="Rekomendasi sesuai kebutuhanmu" />
          <ul className="border-t border-line">
            {recommendations.map((r) => (
              <li key={r.audience} className="grid gap-4 border-b border-line py-6 lg:grid-cols-[1fr_1.6fr] lg:items-center lg:gap-10">
                <div><h3 className="text-xl font-extrabold">{r.audience}</h3><p className="mt-1 text-muted">{r.reason}</p></div>
                <div className="grid gap-3 sm:grid-cols-2">
                  {pick(r.slugs).map((p) => (
                    <Link key={p.slug} to={`/produk/${p.slug}`} className="group flex items-center gap-3.5 rounded-2xl bg-white p-2.5">
                      <Cover product={p} sizes="72px" className="w-18! shrink-0 rounded-xl" />
                      <span><span className="block font-bold leading-snug text-navy group-hover:underline">{p.name}</span><span className="mt-1 block font-semibold text-blue">{formatPrice(p.price)}</span></span>
                    </Link>
                  ))}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="wrap band">
        <Heading title="Cara membeli" text="Pembayaran dan unduhan ditangani sepenuhnya oleh Lynk.id." />
        <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.title}><span className="grid size-11 place-items-center rounded-xl bg-lilac text-lg font-extrabold text-violet">{i + 1}</span><h3 className="mt-4 text-lg font-bold">{s.title}</h3><p className="mt-1.5 leading-relaxed text-muted">{s.text}</p></li>
          ))}
        </ol>
      </section>
      <section className="wrap grid gap-8 pb-20 md:pb-28 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
        <div>
          <h2 className="text-3xl font-extrabold leading-tight md:text-[2.6rem]">Pertanyaan yang sering muncul</h2>
          <ButtonLink to="/faq" variant="outline" className="mt-6">Buka semua FAQ</ButtonLink>
        </div>
        <Faq items={faqs.slice(0, 5)} />
      </section>
    </>
  )
}
