import { useRef, useState, type KeyboardEvent } from 'react'
import { Link } from 'react-router'
import { formatPrice, getProduct, stages } from '@/data/products'
import { Cover } from './ui'

/** Elemen khas beranda: lembar checklist. Pilih tahap, produk yang cocok muncul di bawahnya. */
export default function StageChecklist() {
  const [active, setActive] = useState(0)
  const refs = useRef<(HTMLButtonElement | null)[]>([])
  const product = getProduct(stages[active].slug)!
  const onKey = (e: KeyboardEvent) => {
    const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]
    if (!d) return
    e.preventDefault()
    const next = (active + d + stages.length) % stages.length
    setActive(next)
    refs.current[next]?.focus()
  }
  return (
    <div className="rounded-[1.75rem] bg-white p-5 text-ink shadow-sheet sm:p-7">
      <h2 id="tahap" className="text-xl font-extrabold tracking-tight sm:text-2xl">Kamu sedang di tahap mana?</h2>
      <div role="radiogroup" aria-labelledby="tahap" className="mt-3" onKeyDown={onKey}>
        {stages.map((s, i) => (
          <button key={s.id} ref={(el) => { refs.current[i] = el }} type="button" role="radio" aria-checked={i === active} tabIndex={i === active ? 0 : -1} onClick={() => setActive(i)}
            className={`flex min-h-12 w-full items-center gap-3.5 border-b border-line text-left text-base font-semibold transition-colors focus-visible:outline-violet! ${i === active ? 'text-navy' : 'text-muted hover:text-navy'}`}>
            <span className={`grid size-6 shrink-0 place-items-center rounded-md border-2 ${i === active ? 'border-blue bg-blue' : 'border-[#8d98b8] bg-white'}`}>
              <svg viewBox="0 0 24 24" className="tick size-4" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 12.5 10 18 20 6.5" /></svg>
            </span>
            {s.label}
          </button>
        ))}
      </div>
      <div aria-live="polite" className="mt-5">
        <Link key={product.slug} to={`/produk/${product.slug}`} className="swap group flex items-center gap-4 rounded-2xl bg-mist p-3 focus-visible:outline-violet!">
          <Cover product={product} eager sizes="112px" className="w-24! shrink-0 rounded-xl sm:w-28!" />
          <span className="min-w-0">
            <span className="block font-bold leading-snug text-navy group-hover:underline">{product.name}</span>
            <span className="mt-1.5 block text-lg font-extrabold text-blue">{formatPrice(product.price)}</span>
          </span>
        </Link>
      </div>
    </div>
  )
}
