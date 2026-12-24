import { useEffect } from 'react'
import { buyUrl, getProduct, products, type Product } from '@/data/products'
import { faqs, site } from '@/data/site'
import { skbFaqs } from '@/data/skb'

export interface Seo { title: string; description: string; image: string; jsonLd: object[]; noindex?: boolean }

export const routes = ['/', '/skb-cpns-2026', '/skd-cpns', '/tryout-cat', '/katalog', '/tentang', '/faq', '/kontak', ...products.map((p) => `/produk/${p.slug}`)]

const org = (o: string) => ({
  '@context': 'https://schema.org', '@type': 'Organization', name: 'Kerjaku', slogan: site.tagline, url: `${o}/`,
  logo: `${o}/apple-touch-icon.png`, email: site.email, description: site.narrative,
  sameAs: [site.instagram, site.tiktok, site.youtube, site.store],
})

const crumbs = (o: string, items: [string, string][]) => ({
  '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: `${o}${path}` })),
})

const list = (o: string, items: Product[]) => ({
  '@context': 'https://schema.org', '@type': 'ItemList',
  itemListElement: items.map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: p.name, url: `${o}/produk/${p.slug}` })),
})

const faqLd = (items: typeof faqs) => ({
  '@context': 'https://schema.org', '@type': 'FAQPage',
  mainEntity: items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
})

const productLd = (o: string, p: Product) => ({
  '@context': 'https://schema.org', '@type': 'Product', name: p.name, description: p.summary,
  image: `${o}/produk/${p.slug}.webp`, brand: { '@type': 'Brand', name: 'Kerjaku' },
  offers: { '@type': 'Offer', price: p.price, priceCurrency: 'IDR', availability: 'https://schema.org/InStock', url: buyUrl(p) },
})

export function seoFor(path: string, origin: string): Seo {
  const image = `${origin}/og.png`
  if (path === '/')
    return { title: 'KERJAKU | Toolkit Karier, Template Kerja & Persiapan CPNS',
      description: 'Produk digital untuk karier dan produktivitas: template CV ATS, portofolio, workbook interview, tracker lamaran, dan ebook persiapan CPNS.',
      image, jsonLd: [org(origin), { '@context': 'https://schema.org', '@type': 'WebSite', name: 'KERJAKU', url: `${origin}/`, inLanguage: 'id' }] }
  if (path === '/skb-cpns-2026')
    return { title: 'Ebook & Tryout SKB CPNS 2026 per Formasi | KERJAKU',
      description: 'Persiapan SKB CPNS berdasarkan formasi: ebook, soal SKB CPNS dan pembahasan, serta tryout CAT untuk Statistisi BPS, Auditor, Polhut, dan lainnya.',
      image: `${origin}/skb/og.png`, jsonLd: [crumbs(origin, [['Beranda', '/'], ['SKB CPNS 2026', path]]), list(origin, products.filter((p) => p.skb)), faqLd(skbFaqs)] }
  if (path === '/skd-cpns')
    return { title: 'Ebook & Tryout SKD CPNS 2026 | KERJAKU',
      description: 'Belajar TWK, TIU, dan TKP dengan ebook SKD CPNS 237 halaman, tryout SKD 10 paket berisi 1.100 soal, dan sampel gratis.',
      image: `${origin}/produk/ebook-skd-cpns.webp`, jsonLd: [crumbs(origin, [['Beranda', '/'], ['SKD CPNS', path]]), list(origin, products.filter((p) => p.categories[0] === 'cpns'))] }
  if (path === '/tryout-cat')
    return { title: 'Tryout CAT CPNS 2026: SKD & SKB | KERJAKU',
      description: 'Simulator CAT SKD 10 paket × 110 soal dan tryout SKB 5 paket × 100 soal untuk enam formasi, lengkap dengan nilai dan pembahasan.',
      image: `${origin}/skb/og.png`, jsonLd: [crumbs(origin, [['Beranda', '/'], ['Tryout CAT', path]]), list(origin, products.filter((p) => p.skb || p.slug === 'tryout-skd-cpns-10-paket'))] }
  if (path === '/katalog')
    return { title: 'Katalog Produk Digital: Ebook, Template & Toolkit Karier | KERJAKU',
      description: 'Cari ebook pengembangan karier, template kerja, dan materi persiapan CPNS. Lengkap dengan isi, format, dan harga setiap produk.',
      image, jsonLd: [crumbs(origin, [['Beranda', '/'], ['Katalog', '/katalog']]), {
        '@context': 'https://schema.org', '@type': 'ItemList',
        itemListElement: products.map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: p.name, url: `${origin}/produk/${p.slug}` })) }] }
  if (path === '/tentang')
    return { title: 'Tentang Kerjaku, Platform Toolkit Karier Digital', description: 'Kerjaku membantu individu belajar lebih efektif, bekerja lebih produktif, dan mengembangkan karier lewat toolkit digital yang praktis.', image, jsonLd: [org(origin)] }
  if (path === '/faq')
    return { title: 'FAQ: Cara Beli dan Unduh Produk Digital | KERJAKU', description: 'Jawaban tentang cara membeli, mengunduh, mengedit file, produk gratis, lisensi, dan kontak Kerjaku.', image,
      jsonLd: [{ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }] }
  if (path === '/kontak')
    return { title: 'Kontak Kerjaku | WhatsApp, Email & Media Sosial', description: 'Hubungi Kerjaku lewat WhatsApp, email, Instagram, atau TikTok untuk pertanyaan produk dan kendala unduhan.', image, jsonLd: [org(origin)] }
  const p = getProduct(path.match(/^\/produk\/([^/]+)$/)?.[1])
  if (p)
    return { title: p.skb?.seoTitle ?? `${p.name} | KERJAKU`, description: p.skb?.seoDescription ?? `${p.summary} ${p.price ? '' : 'Gratis. '}Format ${p.format}. Beli dan unduh lewat toko resmi Kerjaku di Lynk.id.`,
      image: `${origin}/produk/${p.slug}.webp`, jsonLd: [productLd(origin, p), crumbs(origin, [['Beranda', '/'], p.skb ? ['SKB CPNS 2026', '/skb-cpns-2026'] : ['Katalog', '/katalog'], [p.name, path]]), ...(p.skb ? [faqLd(skbFaqs)] : [])] }
  return { title: 'Halaman tidak ditemukan | KERJAKU', description: 'Halaman yang kamu cari tidak tersedia.', image, jsonLd: [], noindex: true }
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

export function headHtml(path: string, origin: string) {
  const s = seoFor(path, origin)
  const url = `${origin}${path}`
  return [
    `<title>${esc(s.title)}</title>`,
    `<meta name="description" content="${esc(s.description)}" />`,
    s.noindex ? '<meta name="robots" content="noindex" />' : `<link rel="canonical" href="${url}" />`,
    `<meta property="og:site_name" content="KERJAKU" />`, `<meta property="og:locale" content="id_ID" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:title" content="${esc(s.title)}" />`, `<meta property="og:description" content="${esc(s.description)}" />`,
    `<meta property="og:url" content="${url}" />`, `<meta property="og:image" content="${s.image}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    ...s.jsonLd.map((j) => `<script type="application/ld+json">${JSON.stringify(j).replace(/</g, '\\u003c')}</script>`),
  ].join('\n    ')
}

/** Menjaga judul, deskripsi, dan canonical tetap benar saat berpindah halaman tanpa memuat ulang. */
export function useSeo(path: string) {
  useEffect(() => {
    const s = seoFor(path, location.origin)
    document.title = s.title
    const set = (sel: string, attr: string, v: string) => document.head.querySelector(sel)?.setAttribute(attr, v)
    set('meta[name="description"]', 'content', s.description)
    const canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (canonical) canonical.href = `${new URL(canonical.href).origin}${path}`
    set('meta[property="og:title"]', 'content', s.title)
    set('meta[property="og:description"]', 'content', s.description)
  }, [path])
}
