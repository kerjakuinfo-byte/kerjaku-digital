import { Menu, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router'
import { helpNav, nav, site } from '@/data/site'
import { trackPage } from '@/lib/analytics'
import { useSeo } from '@/lib/seo'
import Social from './Social'
import { ButtonLink } from './ui'

function Brand() {
  return (
    <Link to="/" className="flex items-center gap-2.5" aria-label="KERJAKU, ke beranda">
      <img src="/logo.webp" alt="" width={44} height={44} className="size-11" />
      <span className="leading-none">
        <span className="block text-lg font-extrabold tracking-wide text-white">KERJAKU</span>
        <span className="mt-1 block text-xs font-medium text-white/75">{site.tagline}</span>
      </span>
    </Link>
  )
}

function Header() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const toggle = useRef<HTMLButtonElement>(null)
  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    if (!open) return
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') { setOpen(false); toggle.current?.focus() } }
    addEventListener('keydown', esc)
    return () => removeEventListener('keydown', esc)
  }, [open])

  return (
    <header className="on-navy sticky top-0 z-40 bg-navy">
      <div className="wrap flex h-18 items-center justify-between gap-6">
        <Brand />
        <nav aria-label="Navigasi utama" className="hidden items-center gap-0.5 xl:flex">
          {nav.map((n) => (
            <NavLink key={n.to} to={n.to} end className={({ isActive }) => `rounded-lg px-3 py-2.5 text-[0.95rem] font-semibold transition-colors ${isActive ? 'bg-white/12 text-white' : 'text-white/80 hover:text-white'}`}>{n.label}</NavLink>
          ))}
          <ButtonLink to="/katalog" variant="light" className="ml-3 min-h-11!">Jelajahi Produk</ButtonLink>
        </nav>
        <button ref={toggle} type="button" className="grid size-12 place-items-center rounded-xl text-white xl:hidden" aria-expanded={open} aria-controls="menu" aria-label={open ? 'Tutup menu' : 'Buka menu'} onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav id="menu" aria-label="Navigasi utama" className="absolute inset-x-0 border-t border-white/15 bg-navy pb-6 shadow-sheet xl:hidden">
          <div className="wrap grid pt-2">
            {[...nav, ...helpNav].map((n) => <NavLink key={n.to} to={n.to} end className={({ isActive }) => `border-b border-white/12 py-3.5 text-lg font-semibold ${isActive ? 'text-white' : 'text-white/80'}`}>{n.label}</NavLink>)}
            <ButtonLink to="/katalog" variant="light" className="mt-5">Jelajahi Produk</ButtonLink>
          </div>
        </nav>
      )}
    </header>
  )
}

function Footer() {
  return (
    <footer className="on-navy bg-navy text-white/80">
      <div className="wrap grid gap-10 py-14 md:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <Brand />
          <p className="mt-5 max-w-sm leading-relaxed">Produk digital praktis untuk karier, pendidikan, dan produktivitas.</p>
          <div className="mt-6"><Social /></div>
        </div>
        <nav aria-label="Navigasi footer">
          <h2 className="mb-3 text-base font-bold tracking-normal text-white">Halaman</h2>
          <ul>{[...nav, ...helpNav].map((n) => <li key={n.to}><Link to={n.to} className="inline-block py-1.5 hover:text-white hover:underline">{n.label}</Link></li>)}</ul>
        </nav>
        <div>
          <h2 className="mb-3 text-base font-bold tracking-normal text-white">Toko dan media sosial</h2>
          <ul>
            <li><a className="inline-block py-1.5 hover:text-white hover:underline" href={site.store} target="_blank" rel="noopener">Toko resmi di Lynk.id</a></li>
            <li><a className="inline-block py-1.5 hover:text-white hover:underline" href={site.instagram} target="_blank" rel="noopener">Instagram {site.handle}</a></li>
            <li><a className="inline-block py-1.5 hover:text-white hover:underline" href={site.tiktok} target="_blank" rel="noopener">TikTok {site.handle}</a></li>
            <li><a className="inline-block py-1.5 hover:text-white hover:underline" href={`mailto:${site.email}`}>{site.email}</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/12"><p className="wrap py-6 text-sm" suppressHydrationWarning>© {new Date().getFullYear()} KERJAKU Digital. Hak cipta dilindungi.</p></div>
    </footer>
  )
}

export default function Layout() {
  const { pathname } = useLocation()
  const path = pathname.length > 1 ? pathname.replace(/\/$/, '') : pathname
  const first = useRef(true)
  const main = useRef<HTMLElement>(null)
  useSeo(path)
  useEffect(() => {
    trackPage(path)
    if (first.current) { first.current = false; return }
    scrollTo({ top: 0, behavior: 'instant' })
    main.current?.focus({ preventScroll: true })
  }, [path])
  return (
    <>
      <a href="#isi" className="sr-only z-50 rounded-lg bg-white px-4 py-3 font-bold text-navy focus:not-sr-only focus:fixed focus:left-4 focus:top-4">Lewati ke isi</a>
      <Header />
      <main id="isi" ref={main} tabIndex={-1} className="outline-none!"><Outlet /></main>
      <Footer />
    </>
  )
}
