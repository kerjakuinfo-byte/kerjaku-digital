import { ButtonLink } from '@/components/ui'
import { site } from '@/data/site'

const principles = [
  { title: 'Praktis, langsung dipakai', text: 'Template, tracker, dan lembar latihan bisa dibuka di HP maupun laptop dengan aplikasi yang umum dipakai.' },
  { title: 'Jujur soal batasnya', text: 'Tidak ada janji pasti diterima kerja atau pasti lulus. Setiap produk mencantumkan catatan tentang apa yang tidak bisa dijaminnya.' },
  { title: 'Contoh yang diberi label', text: 'Contoh CV, portofolio, dan data memakai nama fiktif yang ditandai jelas, supaya kamu menulis pengalamanmu sendiri.' },
]

export default function About() {
  return (
    <>
      <section className="on-navy bg-navy">
        <div className="wrap py-14 md:py-24">
          <h1 className="text-4xl font-extrabold text-white md:text-5xl">Tentang Kerjaku</h1>
          <p className="mt-7 max-w-4xl text-xl font-medium leading-relaxed text-white/90 md:text-[1.7rem] md:leading-[1.5]">{site.narrative}</p>
        </div>
      </section>
      <section className="wrap band">
        <h2 className="text-3xl font-extrabold md:text-[2.6rem]">Cara kami membuat produk</h2>
        <dl className="mt-8 border-t border-line">
          {principles.map((p) => <div key={p.title} className="grid gap-2 border-b border-line py-7 md:grid-cols-[1fr_1.6fr] md:gap-10"><dt className="text-xl font-extrabold text-navy">{p.title}</dt><dd className="max-w-[65ch] text-lg leading-relaxed text-muted">{p.text}</dd></div>)}
        </dl>
        <p className="mt-10 max-w-[65ch] text-lg leading-relaxed">Produk Kerjaku dibuat untuk pelajar dan mahasiswa, fresh graduate, pencari kerja, profesional, kreator digital, dan peserta seleksi CPNS. Kerjaku berbasis di {site.location}.</p>
        <div className="mt-8 flex flex-wrap gap-3"><ButtonLink to="/katalog">Jelajahi Produk</ButtonLink><ButtonLink to="/kontak" variant="outline">Hubungi Kerjaku</ButtonLink></div>
      </section>
    </>
  )
}
