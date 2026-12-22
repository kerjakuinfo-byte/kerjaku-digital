import { site } from '@/data/site'

const rows = [
  { label: 'WhatsApp', value: site.whatsappLabel, href: site.whatsapp, note: 'Respons tercepat, untuk pertanyaan produk dan kendala unduhan.' },
  { label: 'Email', value: site.email, href: `mailto:${site.email}`, note: 'Sertakan email yang dipakai saat checkout bila menanyakan pesanan.' },
  { label: 'Instagram', value: site.handle, href: site.instagram, note: 'DM terbuka.' },
  { label: 'TikTok', value: site.handle, href: site.tiktok, note: 'DM terbuka.' },
  { label: 'Toko resmi', value: 'lynk.id/kerjaku_info', href: site.store, note: 'Semua pembayaran hanya lewat halaman ini.' },
]

export default function Contact() {
  return (
    <div className="wrap py-12 md:py-20">
      <h1 className="text-4xl font-extrabold md:text-5xl">Hubungi Kerjaku</h1>
      <p className="mt-4 max-w-2xl text-lg text-muted">Pilih kanal yang paling nyaman buatmu. Kerjaku berbasis di {site.location}.</p>
      <ul className="mt-10 border-t border-line">
        {rows.map((r) => (
          <li key={r.label} className="grid gap-1 border-b border-line py-6 md:grid-cols-[10rem_1.2fr_1.4fr] md:items-baseline md:gap-8">
            <span className="font-bold text-navy">{r.label}</span>
            <a href={r.href} target="_blank" rel="noopener" className="text-xl font-extrabold text-blue hover:underline md:text-2xl [overflow-wrap:anywhere]">{r.value}</a>
            <span className="text-muted">{r.note}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
