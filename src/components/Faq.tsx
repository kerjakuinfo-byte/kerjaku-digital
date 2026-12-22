import { Plus } from 'lucide-react'
import { faqs } from '@/data/site'

export default function Faq({ items = faqs }: { items?: typeof faqs }) {
  return (
    <div className="border-t border-line">
      {items.map((f) => (
        <details key={f.q} className="group border-b border-line">
          <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-4 text-lg font-bold text-navy [&::-webkit-details-marker]:hidden">
            {f.q}<Plus className="size-5 shrink-0 text-blue transition-transform group-open:rotate-45" aria-hidden="true" />
          </summary>
          <p className="max-w-[68ch] pb-6 leading-relaxed text-muted">{f.a}</p>
        </details>
      ))}
    </div>
  )
}
