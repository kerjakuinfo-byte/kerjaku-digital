import { siInstagram, siTiktok, siYoutube } from 'simple-icons'
import { site } from '@/data/site'

const items = [
  { icon: siInstagram, label: 'Instagram', href: site.instagram },
  { icon: siTiktok, label: 'TikTok', href: site.tiktok },
  { icon: siYoutube, label: 'YouTube', href: site.youtube },
]

export default function Social() {
  return (
    <ul className="flex gap-2">
      {items.map(({ icon, label, href }) => (
        <li key={label}>
          <a href={href} target="_blank" rel="noopener" aria-label={`${label} Kerjaku`} className="grid size-12 place-items-center rounded-xl bg-white/10 text-white transition-colors hover:bg-white hover:text-navy">
            <svg viewBox="0 0 24 24" className="size-5" fill="currentColor" aria-hidden="true"><path d={icon.path} /></svg>
          </a>
        </li>
      ))}
    </ul>
  )
}
