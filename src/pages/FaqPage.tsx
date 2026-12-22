import Faq from '@/components/Faq'
import { styles } from '@/components/ui'
import { site } from '@/data/site'

export default function FaqPage() {
  return (
    <div className="wrap grid gap-10 py-12 md:py-20 lg:grid-cols-[1fr_1.7fr] lg:gap-16">
      <div>
        <h1 className="text-4xl font-extrabold md:text-5xl">Pertanyaan umum</h1>
        <p className="mt-4 text-lg leading-relaxed text-muted">Belum menemukan jawabannya? Tim Kerjaku paling cepat membalas di WhatsApp.</p>
        <a className={`${styles.primary} mt-6`} href={site.whatsapp} target="_blank" rel="noopener">Tanya lewat WhatsApp</a>
      </div>
      <Faq />
    </div>
  )
}
