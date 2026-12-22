// Membuat satu file HTML per halaman, sitemap.xml, dan robots.txt di folder dist.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname } from 'node:path'
import { headHtml, render, routes } from '../dist-ssr/entry-server.js'

const origin = (process.env.SITE_URL || process.env.URL || 'https://kerjaku-digital.netlify.app').replace(/\/$/, '')
const template = await readFile('dist/index.html', 'utf8')
const page = (path) => template.replace('<!--head-->', () => headHtml(path, origin)).replace('<!--app-->', () => render(path))
const write = async (file, data) => { await mkdir(dirname(file), { recursive: true }); await writeFile(file, data) }

for (const path of routes) await write(`dist${path === '/' ? '/index' : path}.html`, page(path))
await write('dist/404.html', page('/404'))

const today = new Date().toISOString().slice(0, 10)
await write('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes.map((r) => `  <url><loc>${origin}${r}</loc><lastmod>${today}</lastmod></url>`).join('\n')}
</urlset>
`)
await write('dist/robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${origin}/sitemap.xml\n`)
await rm('dist-ssr', { recursive: true })
console.log(`Prerender: ${routes.length} halaman + 404, origin ${origin}`)
