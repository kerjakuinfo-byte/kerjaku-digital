/* eslint-disable @typescript-eslint/no-explicit-any */
const ga = import.meta.env.VITE_GA4_ID as string | undefined
const meta = import.meta.env.VITE_META_PIXEL_ID as string | undefined
const tiktok = import.meta.env.VITE_TIKTOK_PIXEL_ID as string | undefined

const w = () => window as any
const load = (src: string) => {
  const s = document.createElement('script')
  s.async = true
  s.src = src
  document.head.append(s)
}

/** Memuat hanya pixel yang ID-nya diisi lewat environment variables. */
export function initAnalytics() {
  if (ga) {
    w().dataLayer = w().dataLayer || []
    w().gtag = function () { w().dataLayer.push(arguments) }
    w().gtag('js', new Date())
    w().gtag('config', ga, { send_page_view: false })
    load(`https://www.googletagmanager.com/gtag/js?id=${ga}`)
  }
  if (meta) {
    const n: any = (w().fbq = function (...a: unknown[]) { n.callMethod ? n.callMethod(...a) : n.queue.push(a) })
    Object.assign(n, { push: n, loaded: true, version: '2.0', queue: [] })
    w()._fbq = n
    load('https://connect.facebook.net/en_US/fbevents.js')
    n('init', meta)
  }
  if (tiktok) {
    const t: any = (w().ttq = w().ttq || [])
    w().TiktokAnalyticsObject = 'ttq'
    t.methods = ['page', 'track', 'identify', 'instances', 'debug', 'on', 'off', 'once', 'ready', 'alias', 'group', 'enableCookie', 'disableCookie']
    for (const m of t.methods) t[m] = (...a: unknown[]) => t.push([m, ...a])
    const url = 'https://analytics.tiktok.com/i18n/pixel/events.js'
    t._i = { [tiktok]: Object.assign([], { _u: url }) }
    t._t = { [tiktok]: Date.now() }
    t._o = { [tiktok]: {} }
    load(`${url}?sdkid=${tiktok}&lib=ttq`)
  }
}

export function trackPage(path: string) {
  if (ga) w().gtag('event', 'page_view', { page_path: path, page_title: document.title })
  if (meta) w().fbq('track', 'PageView')
  if (tiktok) w().ttq.page()
}

/** Dipanggil saat pengunjung menekan tombol beli. Pembayaran sendiri terjadi di Lynk.id. */
export function trackBuy(id: string, name: string, value: number) {
  if (ga) w().gtag('event', 'begin_checkout', { currency: 'IDR', value, items: [{ item_id: id, item_name: name, price: value }] })
  if (meta) w().fbq('track', 'InitiateCheckout', { content_ids: [id], content_name: name, value, currency: 'IDR' })
  if (tiktok) w().ttq.track('InitiateCheckout', { contents: [{ content_id: id, content_name: name }], value, currency: 'IDR' })
}
