import ProductCard from '@/components/ProductCard'
import { ButtonLink } from '@/components/ui'
import { pick, products } from '@/data/products'

const skb = products.filter((p) => p.skb)

/** Halaman ringkas untuk menu SKD CPNS dan Tryout CAT. */
export const collections = {
  skd: {
    title: 'Persiapan SKD CPNS 2026',
    text: 'Materi TWK, TIU, dan TKP dengan tryout berpembahasan. Mulai dari sampel gratis kalau ingin melihat isinya dulu.',
    items: pick(['ebook-skd-cpns', 'tryout-skd-cpns-10-paket', 'sampel-gratis-skd-cpns']),
    next: { title: 'Sudah lolos SKD?', text: 'Lanjutkan ke materi jabatan sesuai formasi yang kamu pilih.', to: '/skb-cpns-2026', label: 'Lihat paket SKB CPNS 2026' },
  },
  tryout: {
    title: 'Tryout CAT CPNS',
    text: 'Untuk SKD tersedia 10 paket × 110 soal, dan tiap paket SKB berisi 5 paket × 100 soal. Simulatornya punya penghitung waktu dan nilai per materi, lalu dibuka di browser setelah file diunduh.',
    items: [...pick(['tryout-skd-cpns-10-paket']), ...skb, ...pick(['ebook-skd-cpns', 'sampel-gratis-skd-cpns'])],
    next: { title: 'Belum yakin formasinya cocok?', text: 'Bandingkan jumlah halaman, bab, dan soal di semua paket SKB.', to: '/skb-cpns-2026', label: 'Bandingkan paket SKB' },
  },
}

export default function Collection({ id }: { id: keyof typeof collections }) {
  const c = collections[id]
  return (
    <div className="wrap py-10 md:py-16">
      <h1 className="text-4xl font-extrabold md:text-5xl">{c.title}</h1>
      <p className="mt-3 max-w-2xl text-lg leading-relaxed text-muted">{c.text}</p>
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">{c.items.map((p) => <ProductCard key={p.slug} product={p} />)}</div>
      <section className="mt-14 grid items-center gap-6 rounded-3xl bg-mist p-7 md:grid-cols-[1.6fr_auto] md:p-10">
        <div><h2 className="text-2xl font-extrabold">{c.next.title}</h2><p className="mt-2 text-muted">{c.next.text}</p></div>
        <ButtonLink to={c.next.to}>{c.next.label}</ButtonLink>
      </section>
    </div>
  )
}
