import { STORE_URL } from './products'

/** Identitas dan kontak Kerjaku. Ubah di sini, berlaku di seluruh website. */
export const site = {
  name: 'KERJAKU',
  tagline: 'Toolkit Karier Digital',
  store: STORE_URL,
  narrative:
    'Kerjaku hadir sebagai platform produk digital yang membantu individu belajar lebih efektif, bekerja lebih produktif, dan mengembangkan karier melalui berbagai toolkit digital yang praktis, relevan, dan mudah digunakan.',
  instagram: 'https://www.instagram.com/kerjaku.digital',
  tiktok: 'https://www.tiktok.com/@kerjaku.digital',
  youtube: 'https://www.youtube.com/@kerjaku.digital',
  handle: '@kerjaku.digital',
  whatsapp: 'https://wa.me/6281252077424',
  whatsappLabel: '+62 812-5207-7424',
  email: 'kerjaku.info@gmail.com',
  location: 'Rembang, Jawa Tengah',
}

export const nav = [
  { to: '/', label: 'Beranda' },
  { to: '/skd-cpns', label: 'SKD CPNS' },
  { to: '/skb-cpns-2026', label: 'SKB CPNS 2026' },
  { to: '/katalog', label: 'Ebook & Toolkit' },
  { to: '/tryout-cat', label: 'Tryout CAT' },
  { to: '/tentang', label: 'Tentang Kerjaku' },
]

/** Halaman bantuan, tampil di footer dan menu HP. */
export const helpNav = [
  { to: '/faq', label: 'FAQ' },
  { to: '/kontak', label: 'Kontak' },
]

export const steps = [
  { title: 'Pilih produk', text: 'Buka katalog dan baca isi, format, serta catatan setiap produk.' },
  { title: 'Lanjut ke Lynk.id', text: 'Tombol Beli sekarang membuka halaman produk itu di toko resmi Kerjaku.' },
  { title: 'Bayar', text: 'Isi email aktif, lalu pilih metode pembayaran yang tersedia di Lynk.id.' },
  { title: 'Unduh file', text: 'Masuk ke Member Area Lynk.id dengan email yang sama dan unduh filenya.' },
]

export const faqs = [
  {
    q: 'Apa itu Kerjaku?',
    a: 'Kerjaku adalah penyedia produk digital untuk karier, pendidikan, dan produktivitas: template CV, portofolio, workbook interview, tracker lamaran, hingga ebook persiapan CPNS. Semua transaksi dilakukan di toko resmi Kerjaku di Lynk.id.',
  },
  {
    q: 'Bagaimana cara membeli produk?',
    a: 'Pilih produk di katalog, lalu tekan Beli sekarang. Kamu akan diarahkan ke halaman produk tersebut di Lynk.id untuk mengisi email dan menyelesaikan pembayaran. Website ini tidak memproses pembayaran apa pun.',
  },
  {
    q: 'Bagaimana cara mendapatkan produk digital?',
    a: 'Setelah pembayaran berhasil, unduh file lewat Member Area Lynk.id menggunakan email yang kamu pakai saat checkout. Pastikan emailnya aktif dan ditulis dengan benar.',
  },
  {
    q: 'Apakah tersedia produk gratis?',
    a: 'Ya. Sampel 30 halaman Ebook SKD CPNS dengan mini tryout 17 soal bisa diambil tanpa biaya. Handbook Civil Engineer tersedia dengan skema kontribusi apresiasi, jadi kamu menentukan sendiri nilainya.',
  },
  {
    q: 'Bagaimana cara menghubungi Kerjaku?',
    a: 'Cara tercepat adalah WhatsApp ke +62 812-5207-7424. Kamu juga bisa mengirim email ke kerjaku.info@gmail.com atau DM Instagram dan TikTok @kerjaku.digital.',
  },
  {
    q: 'Apakah file bisa diedit?',
    a: 'File DOCX, PPTX, dan XLSX bisa diedit di Microsoft Office, Google Workspace, atau WPS Office, termasuk dari HP. File PDF untuk dibaca dan dicetak.',
  },
  {
    q: 'Kenapa file SKB dan Tryout SKD meminta password?',
    a: 'Paket SKB CPNS 2026 dan Tryout SKD 10 Paket dikunci untuk melindungi hak cipta. Password dikirim bersama email pembelian dari Lynk.id. PDF di paket ini bisa dibaca dan dicetak, tetapi tidak bisa disalin atau diedit.',
  },
  {
    q: 'Apakah file boleh dibagikan ke orang lain?',
    a: 'Setiap pembelian berlaku untuk penggunaan pribadi satu pembeli. Mohon tidak membagikan, mengunggah ulang, atau menjual kembali file. Pengecualiannya adalah produk gratis yang di deskripsinya tertulis boleh dibagikan.',
  },
  {
    q: 'Apakah pembelian bisa dikembalikan?',
    a: 'Mengikuti Kebijakan Retur Dana toko, produk digital tidak termasuk kategori yang bisa diajukan pengembalian dana. Baca isi produk dan catatannya sebelum membeli.',
  },
]
