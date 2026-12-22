# KERJAKU Digital Platform

Website katalog untuk [toko Kerjaku di Lynk.id](https://lynk.id/kerjaku_info). Semua transaksi terjadi di Lynk.id; website ini tidak memproses pembayaran.

React, Vite, TypeScript, Tailwind CSS, dan Lucide Icons.

## Menjalankan di komputer

Butuh Node.js 22.12 atau lebih baru.

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # hasil di folder dist
npm run preview   # mencoba hasil build
```

## Memperbarui katalog

Semua produk ada di **`src/data/products.ts`**. File ini bisa diedit langsung di GitHub (ikon pensil); setelah disimpan ke branch `main`, Netlify membangun ulang website.

| Kebutuhan | Yang diubah |
| --- | --- |
| Harga | `price`, angka tanpa titik. `0` tampil sebagai Gratis |
| Produk baru | Salin satu blok produk, ganti isinya. `lynkId` adalah bagian terakhir URL produk di Lynk.id |
| Gambar | `public/produk/<slug>.webp` (sekitar 720×720) dan `public/produk/<slug>-400.webp` (400×400) |
| Preview | `public/produk/<slug>-2.webp`, `-3.webp`, dan seterusnya, lalu isi `previews` dengan jumlahnya |
| Label unggulan | `featured: true` |
| Produk terbaru | Mengikuti `updatedAt` |
| Produk terlaris | Isi `bestSellerSlugs` dengan slug dari data penjualan asli. Selama kosong, section ini tidak tampil |

Harga di website **tidak** tersinkron otomatis dengan Lynk.id. Setiap kali harga di toko berubah, ubah juga di sini.

Kontak, media sosial, langkah pembelian, dan FAQ ada di `src/data/site.ts`.

## Deploy di Netlify

Pengaturan sudah ada di `netlify.toml`: build `npm run build`, publish `dist`. Di Netlify pilih **Add new project > Import an existing project > GitHub > kerjaku-digital**. Setiap push ke `main` akan ter-deploy otomatis, dan HTTPS aktif bawaan.

Setiap halaman dibuat sebagai file HTML sendiri saat build, jadi semua URL bisa dibuka langsung dan terbaca mesin pencari.

## Environment variables (opsional)

| Nama | Fungsi |
| --- | --- |
| `VITE_GA4_ID` | Google Analytics 4 |
| `VITE_META_PIXEL_ID` | Meta Pixel |
| `VITE_TIKTOK_PIXEL_ID` | TikTok Pixel |
| `SITE_URL` | Alamat utama untuk canonical dan sitemap. Di Netlify terisi otomatis |

Pixel yang ID-nya kosong tidak dimuat. Klik tombol beli dicatat sebagai `begin_checkout` / `InitiateCheckout`; pembayaran selesai hanya bisa dilihat di Lynk.id.

## Struktur

```
src/data/         katalog, kontak, FAQ
src/components/   komponen bersama
src/pages/        satu file per halaman
src/lib/          SEO dan analytics
scripts/          pembuat HTML statis, sitemap, robots
```

Hak cipta konten, sampul, dan logo © KERJAKU Digital.
