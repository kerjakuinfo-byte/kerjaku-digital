import { Search } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router'
import Faq from '@/components/Faq'
import ProductCard from '@/components/ProductCard'
import { ButtonLink, Heading, styles } from '@/components/ui'
import { formatPrice, products } from '@/data/products'
import { skbFaqs, skbFields } from '@/data/skb'
import { site } from '@/data/site'

const items = products.filter((p) => p.skb)

const sorts: Record<string, string> = { terbaru: 'Terbaru', termurah: 'Harga terendah', soal: 'Soal terbanyak', nama: 'Nama A–Z' }

const start = [
  { title: 'Cocokkan nama jabatan', text: 'Lihat formasi di akun SSCASN. Terampil dan Pemula punya materi pokok yang berbeda.' },
  { title: 'Kerjakan tryout pertama', text: 'Satu paket berisi 100 soal. Nilai per materi menunjukkan bab yang perlu didahulukan.' },
  { title: 'Baca bab terlemah', text: 'Pelajari materinya, lalu baca alasan setiap opsi di pembahasan.' },
  { title: 'Ulangi dengan paket lain', text: 'Bandingkan nilainya. Lanjutkan sampai tidak ada bab yang tertinggal jauh.' },
]

function Hero() {
  return (
    <section className="on-navy overflow-hidden bg-navy">
      <div className="wrap grid items-center gap-8 pb-12 pt-12 md:pt-16 lg:grid-cols-[1.05fr_1fr] lg:gap-10 lg:py-16">
        <div>
          <h1 className="text-[2.4rem] font-extrabold leading-[1.08] text-white sm:text-5xl lg:text-[3.5rem]">Persiapkan SKB CPNS 2026 Lebih Terarah Bersama Kerjaku</h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/85">Belajar lebih fokus dengan ebook materi, bank soal, tryout CAT, dan pembahasan berdasarkan formasi yang Anda pilih.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#produk" className={`${styles.primary} bg-gold! text-navy! hover:bg-white!`}>Lihat Produk SKB</a>
            <a href="#mulai" className={styles.ghost}>Mulai Persiapan</a>
          </div>
        </div>
        <img src="/skb/hero.webp" srcSet="/skb/hero-700.webp 700w, /skb/hero.webp 1200w" sizes="(min-width: 1024px) 560px, 92vw" width={1200} height={960} fetchPriority="high"
          alt="Sampul ebook SKB CPNS 2026 Kerjaku dan tampilan simulator CAT di ponsel" className="w-full" />
      </div>
    </section>
  )
}

function Catalogue() {
  const [q, setQ] = useState('')
  const [field, setField] = useState('')
  const [slug, setSlug] = useState('')
  const [sort, setSort] = useState('terbaru')
  const words = q.toLowerCase().split(/\s+/).filter(Boolean)
  const list = items
    .filter((p) => (!field || p.skb!.field === field) && (!slug || p.slug === slug) && words.every((w) => [p.name, p.summary, p.skb!.institution, p.skb!.field, ...p.skb!.topics].join(' ').toLowerCase().includes(w)))
    .sort((a, b) => sort === 'termurah' ? a.price - b.price : sort === 'soal' ? b.skb!.questions - a.skb!.questions : sort === 'nama' ? a.name.localeCompare(b.name, 'id') : b.updatedAt.localeCompare(a.updatedAt))
  const reset = () => { setQ(''); setField(''); setSlug('') }
  const chip = (on: boolean) => `min-h-11 rounded-xl border px-4 text-[0.95rem] font-semibold transition-colors ${on ? 'border-navy bg-navy text-white' : 'border-line bg-white text-ink hover:border-navy'}`
  const box = 'h-13 w-full rounded-xl border border-[#8d98b8] bg-white text-base'
  return (
    <section id="produk" className="wrap band scroll-mt-18">
      <Heading title="Pilih sesuai formasimu" text="Setiap paket dibuat untuk satu jabatan. Buka detailnya untuk melihat daftar isi dan contoh halaman." />
      <div className="grid gap-3 md:grid-cols-[1.4fr_1fr_1fr]">
        <label className="relative block">
          <span className="mb-1.5 block font-semibold">Cari</span>
          <Search className="pointer-events-none absolute bottom-4 left-4 size-5 text-muted" aria-hidden="true" />
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Misalnya BPS, audit, atau patroli" className={`${box} pl-12 pr-4 placeholder:text-muted`} />
        </label>
        <label className="block">
          <span className="mb-1.5 block font-semibold">Formasi</span>
          <select value={slug} onChange={(e) => { setSlug(e.target.value); setField('') }} className={`${box} px-4 font-medium`}>
            <option value="">Semua formasi</option>
            {items.map((p) => <option key={p.slug} value={p.slug}>{p.skb!.formation}</option>)}
          </select>
        </label>
        <label className="block">
          <span className="mb-1.5 block font-semibold">Urutkan</span>
          <select value={sort} onChange={(e) => setSort(e.target.value)} className={`${box} px-4 font-medium`}>
            {Object.entries(sorts).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
          </select>
        </label>
      </div>
      <div role="group" aria-label="Filter bidang" className="mt-4 flex flex-wrap gap-2">
        <button type="button" aria-pressed={!field} className={chip(!field)} onClick={() => setField('')}>Semua bidang</button>
        {skbFields.map((f) => <button key={f} type="button" aria-pressed={field === f} className={chip(field === f)} onClick={() => { setField(f); setSlug('') }}>{f}</button>)}
      </div>
      <p className="mb-5 mt-7 font-semibold text-muted" aria-live="polite">{list.length} produk</p>
      {list.length ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{list.map((p) => <ProductCard key={p.slug} product={p} />)}</div>
      ) : (
        <div className="rounded-2xl bg-mist p-8">
          <h3 className="text-2xl font-extrabold">Formasi itu belum tersedia</h3>
          <p className="mt-2 text-muted">Saat ini ada {items.length} formasi. Kamu bisa memberi tahu kami formasi yang dibutuhkan lewat WhatsApp.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <button type="button" className={styles.primary} onClick={reset}>Tampilkan semua formasi</button>
            <a className={styles.outline} href={site.whatsapp} target="_blank" rel="noopener">Usulkan formasi</a>
          </div>
        </div>
      )}
    </section>
  )
}

export default function Skb() {
  return (
    <>
      <Hero />
      <Catalogue />
      <section id="mulai" className="scroll-mt-18 bg-mist">
        <div className="wrap band">
          <Heading title="Mulai dari sini" text="Urutan belajar yang bisa dipakai untuk semua formasi." />
          <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {start.map((s, i) => <li key={s.title}><span className="grid size-11 place-items-center rounded-xl bg-navy text-lg font-extrabold text-gold">{i + 1}</span><h3 className="mt-4 text-lg font-bold">{s.title}</h3><p className="mt-1.5 leading-relaxed text-muted">{s.text}</p></li>)}
          </ol>
        </div>
      </section>
      <section className="wrap band">
        <Heading title="Bandingkan isi paket" text="Angka dihitung dari file yang kamu terima." />
        <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="Tabel perbandingan paket SKB">
          <table className="w-full min-w-[44rem] text-left">
            <thead><tr className="border-b-2 border-navy text-navy">{['Formasi', 'Halaman ebook', 'Bab', 'Soal', 'Tryout', 'Harga'].map((h) => <th key={h} scope="col" className="py-3 pr-4 font-bold">{h}</th>)}</tr></thead>
            <tbody>{items.map((p) => (
              <tr key={p.slug} className="border-b border-line">
                <th scope="row" className="py-4 pr-4 font-bold text-navy"><Link to={`/produk/${p.slug}`} className="underline decoration-line underline-offset-4 hover:decoration-blue">{p.skb!.formation}</Link></th>
                <td className="py-4 pr-4 tabular-nums">{p.skb!.facts[0][0]}</td><td className="py-4 pr-4 tabular-nums">{p.skb!.topics.length}</td><td className="py-4 pr-4 tabular-nums">{p.skb!.questions}</td><td className="py-4 pr-4">5 × 100</td><td className="py-4 pr-4 font-bold tabular-nums">{formatPrice(p.price)}</td>
              </tr>))}</tbody>
          </table>
        </div>
      </section>
      <section className="on-navy bg-navy">
        <div className="wrap grid items-center gap-6 py-12 md:grid-cols-[1.6fr_auto] md:py-16">
          <div><h2 className="text-3xl font-extrabold leading-tight text-white">Masih di tahap SKD?</h2><p className="mt-3 max-w-2xl text-lg text-white/85">SKB baru diikuti setelah lolos SKD. Selesaikan dulu TWK, TIU, dan TKP, lalu kembali ke formasimu.</p></div>
          <ButtonLink to="/skd-cpns" variant="light">Buka persiapan SKD</ButtonLink>
        </div>
      </section>
      <section className="wrap band grid gap-8 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
        <h2 className="text-3xl font-extrabold leading-tight md:text-[2.6rem]">Sebelum membeli paket SKB</h2>
        <Faq items={skbFaqs} />
      </section>
    </>
  )
}
