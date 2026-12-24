/**
 * PRODUK SKB CPNS 2026
 * --------------------
 * Semua angka dihitung dari file paket (diperiksa 24 Desember 2026).
 * `lynkId` diisi dengan kode asli dari URL produk di Lynk.id.
 */
import type { Product } from './products'

export interface SkbInfo {
  formation: string
  field: 'Statistik' | 'Pengawasan' | 'Hukum' | 'Kehutanan'
  institution: string
  /** Jumlah soal yang dihitung dari bank soal. */
  questions: number
  /** Angka utama isi paket. */
  facts: [string, string][]
  topics: string[]
  seoTitle: string
  seoDescription: string
}

export const skbFields: SkbInfo['field'][] = ['Statistik', 'Pengawasan', 'Hukum', 'Kehutanan']

export const skbUsage = [
  'Unduh ZIP dari Member Area Lynk.id, lalu ekstrak seluruh isinya ke satu folder.',
  'Buka file dengan password yang ada di pesan email pembelian.',
  'Kerjakan satu paket tryout di simulator sebagai tes awal.',
  'Baca bab yang nilainya paling rendah, lalu ulangi dengan paket lain.',
]

export const skbDevices = [
  'PDF: HP, tablet, atau laptop dengan aplikasi pembaca PDF yang mendukung password',
  'Excel: Microsoft Excel atau WPS Office',
  'Simulator CAT: Chrome atau Edge versi terbaru, bisa tanpa internet',
  'Simulator belum diuji di iPhone. Gunakan laptop atau Android bila memungkinkan',
]

export const skbTerms = [
  'Lisensi pribadi untuk satu pembeli. Boleh dicetak untuk dipakai sendiri',
  'Dilarang membagikan file atau password, mengunggah ulang, atau menjual kembali',
  'PDF dan Excel dikunci password. Fitur salin dan edit di PDF dinonaktifkan',
  'Produk digital tidak termasuk kategori yang bisa diajukan pengembalian dana',
]

export const skbFaqs = [
  {
    q: 'Apakah materinya sudah mengikuti materi pokok SKB 2026?',
    a: 'Belum. Sampai 24 Desember 2026 kami belum menemukan materi pokok SKB 2026 yang resmi terbit. Paket ini mengacu pada materi pokok SKB 2024 (Surat Menteri PANRB B/5457/M.SM.01.00/2024), dengan regulasi yang diperbarui sebatas yang tertulis di halaman tiap produk. Cocokkan dengan pengumuman resmi saat terbit.',
  },
  {
    q: 'Apa yang saya terima setelah membeli?',
    a: 'Satu file ZIP berisi ebook dan pembahasan PDF, bank soal Excel, serta simulator CAT yang dibuka di browser. Rincian isi berbeda di tiap formasi dan tercantum di halaman produknya.',
  },
  {
    q: 'Apakah lima paket tryout berisi soal yang berbeda dari bank soal?',
    a: 'Tidak. Lima paket berisi 100 soal itu disusun dari bank 500 soal yang sama. Paket yang mencantumkan 50 soal HOTS memilikinya sebagai tambahan.',
  },
  {
    q: 'Kenapa filenya memakai password?',
    a: 'Untuk melindungi hak cipta. Password dikirim bersama email pembelian dari Lynk.id. Jika belum menemukannya, hubungi WhatsApp Kerjaku dengan menyertakan email pembelian.',
  },
  {
    q: 'Apakah paket ini menjamin lolos SKB?',
    a: 'Tidak. Paket ini membantu kamu belajar lebih terarah, tetapi hasil ujian bergantung pada banyak hal. Soalnya adalah latihan buatan Kerjaku, bukan bocoran.',
  },
]

const base = {
  categories: ['skb', 'cpns', 'ebook'] as Product['categories'],
  format: 'PDF, XLSX, dan simulator CAT (HTML) dalam satu ZIP',
  previews: 3,
  isNew: true,
  updatedAt: '2026-12-24',
}
const independent = 'Materi belajar independen, bukan terbitan BKN, Kementerian PANRB, atau instansi mana pun. Soal adalah latihan, bukan bocoran, dan tidak ada jaminan kelulusan.'
const basis = 'Mengacu pada materi pokok SKB 2024 karena materi pokok 2026 belum terbit saat paket ini disusun.'
const simulator = 'Simulator CAT 5 paket × 100 soal, lengkap dengan penghitung waktu dan nilai per materi'

export const skbProducts: Product[] = [
  {
    ...base,
    slug: 'skb-statistisi-ahli-pertama-bps',
    lynkId: '5oe476zm9zqm',
    name: 'Statistisi Ahli Pertama – SKB CPNS 2026',
    summary: 'Ebook 381 halaman, 550 soal berpembahasan, dan simulator CAT untuk formasi Statistisi BPS.',
    description: [
      'Materi Statistisi luas: dari statistik dasar, rancangan survei, sampai diseminasi. Paket ini menyusunnya menjadi 11 bab dengan urutan kerja yang sama seperti kegiatan statistik.',
      'Setelah membaca, kamu bisa langsung menguji diri dengan soal hitungan dan kasus kerja, lalu mempelajari pembahasannya.',
    ],
    price: 79000,
    contents: [
      'Ebook 381 halaman: 11 bab dan 15 studi kasus',
      'Bank 500 soal ditambah 50 soal HOTS, semuanya berpembahasan (PDF dan Excel)',
      simulator,
      'Tryout, kunci, dan pembahasan 264 halaman (PDF) serta 5 paket tryout versi Excel',
      'Ringkasan rumus statistik 10 halaman',
      '187 kartu flashcard dan daftar referensi regulasi',
    ],
    benefits: ['Tahu bab mana yang perlu diulang lewat nilai per kelompok materi', 'Rumus penting terkumpul di satu ringkasan', 'Terbiasa mengerjakan 100 soal dengan batas waktu'],
    audience: ['Pelamar Statistisi Ahli Pertama di BPS', 'Lulusan statistika, matematika, atau bidang terkait yang butuh materi terstruktur'],
    note: `${basis} Undang-undang statistik yang baru disetujui DPR pada 8 Desember 2026 belum dimasukkan karena naskah resminya masih ditunggu. ${independent}`,
    skb: {
      formation: 'Statistisi Ahli Pertama', field: 'Statistik', institution: 'Badan Pusat Statistik', questions: 550,
      facts: [['381', 'halaman ebook'], ['550', 'soal berpembahasan'], ['5 × 100', 'paket tryout CAT'], ['187', 'kartu flashcard']],
      topics: ['Pengenalan Profesi Statistisi Ahli Pertama', 'Statistik Dasar', 'Persiapan Kegiatan Statistik', 'Pengumpulan Data', 'Pengolahan Data', 'Analisis Data Statistik', 'Diseminasi Hasil Kegiatan Statistik', 'Sistem Statistik Nasional dan Satu Data Indonesia', 'Kualitas Data dan Etika Statistik', 'Studi Kasus Pekerjaan Statistisi', 'Rangkuman dan Peta Konsep'],
      seoTitle: 'Ebook SKB Statistisi BPS CPNS 2026 + Tryout CAT | KERJAKU',
      seoDescription: 'Ebook SKB Statistisi Ahli Pertama BPS 381 halaman, 550 soal dan pembahasan, 5 paket tryout CAT, ringkasan rumus, dan flashcard.',
    },
  },
  {
    ...base,
    slug: 'skb-auditor-ahli-pertama',
    lynkId: '5je8vzer9r83',
    name: 'Auditor Ahli Pertama – SKB CPNS 2026',
    summary: 'Ebook 291 halaman, 500 soal berpembahasan, dan simulator CAT untuk formasi Auditor.',
    description: [
      'Standar audit, risiko, pengendalian intern, dan bukti audit saling berkaitan. Kalau dihafal terpisah, soal kasus akan terasa membingungkan.',
      'Paket ini membahas alur pengawasan intern pemerintah dalam 15 bab, lalu melatihnya lewat studi kasus dan soal yang menjelaskan alasan setiap opsi.',
    ],
    price: 89000,
    contents: [
      'Ebook 291 halaman: 15 bab, 20 studi kasus, dan 114 flashcard',
      'Bank 500 soal berpembahasan (PDF dan Excel)',
      'Pembahasan lengkap 253 halaman: konsep yang diuji, alasan kunci, dan alasan opsi lain salah',
      simulator,
      'Ringkasan materi 19 halaman',
    ],
    benefits: ['Memahami hubungan antara risiko, pengendalian, dan prosedur audit', 'Belajar dari alasan jawaban, bukan hanya kuncinya', 'Terbiasa mengerjakan 100 soal dengan batas waktu'],
    audience: ['Pelamar Auditor Ahli Pertama di kementerian, lembaga, atau pemerintah daerah', 'Lulusan akuntansi, hukum, manajemen, atau bidang lain yang baru mengenal pengawasan intern'],
    note: `${basis} Standar audit intern (SAIPI 2021) yang dibahas sedang dalam proses revisi, jadi pantau versi resminya. ${independent}`,
    skb: {
      formation: 'Auditor Ahli Pertama', field: 'Pengawasan', institution: 'Pengawasan intern pemerintah', questions: 500,
      facts: [['291', 'halaman ebook'], ['500', 'soal berpembahasan'], ['5 × 100', 'paket tryout CAT'], ['20', 'studi kasus']],
      topics: ['Pengantar Audit Internal Pemerintah', 'Standar Audit', 'Kode Etik dan Pedoman Perilaku Auditor', 'Peran Internal Audit: Assurance dan Consulting', 'Audit Universe dan Audit Plan', 'Audit Program', 'Governance, Risk, and Control', 'Sistem Pengendalian Intern Pemerintah', 'Risiko Fraud', 'Identifikasi Proses Bisnis dan Risiko', 'Metodologi Pengawasan dan Pelaksanaan Audit', 'Bukti Audit dan Kertas Kerja Audit', 'Temuan Audit dan Laporan Hasil Audit', 'Audit Berbasis Risiko dan Perubahan Metodologi', 'Studi Kasus Auditor Ahli Pertama'],
      seoTitle: 'Ebook SKB Auditor Ahli Pertama CPNS 2026 + Tryout | KERJAKU',
      seoDescription: 'Ebook SKB Auditor Ahli Pertama 291 halaman, 500 soal SKB CPNS dan pembahasan, 5 paket tryout CAT, serta 20 studi kasus audit.',
    },
  },
  {
    ...base,
    slug: 'skb-analis-perkara-peradilan',
    lynkId: 'd5qmwkqkl3wo',
    name: 'Analis Perkara Peradilan (Calon Hakim) – SKB CPNS 2026',
    summary: 'Ebook 583 halaman, 550 soal berpembahasan, dan simulator CAT untuk formasi di Mahkamah Agung.',
    description: [
      'KUHP nasional sudah berlaku dan banyak aturan acara ikut berubah. Belajar dari catatan lama berisiko membuatmu menghafal pasal yang tidak dipakai lagi.',
      'Paket ini merangkum perubahan itu di bagian awal, lalu membahas 18 bab dari sistem peradilan, hukum pidana dan perdata, sampai analisis yuridis.',
    ],
    price: 79000,
    contents: [
      'Ebook 583 halaman: 18 bab dan 20 studi kasus',
      'Bank 500 soal ditambah 50 soal HOTS, semuanya berpembahasan (PDF dan Excel)',
      'Kunci dan pembahasan 220 halaman',
      simulator,
      '5 paket tryout versi Excel yang menghitung nilai per submateri',
      'Ringkasan hukum 29 halaman, rangkuman kilat, 100 kartu flashcard, dan daftar sumber',
    ],
    benefits: ['Melihat perubahan hukum pidana dan acara dalam satu tempat', 'Melatih analisis yuridis lewat studi kasus', 'Tahu submateri yang paling lemah setelah tiap tryout'],
    audience: ['Pelamar Analis Perkara Peradilan (Calon Hakim) di Mahkamah Agung', 'Lulusan hukum yang ingin memperbarui pemahaman aturan'],
    note: `${basis} Selalu cek kembali pasal pada naskah peraturan resmi. ${independent}`,
    skb: {
      formation: 'Analis Perkara Peradilan', field: 'Hukum', institution: 'Mahkamah Agung', questions: 550,
      facts: [['583', 'halaman ebook'], ['550', 'soal berpembahasan'], ['5 × 100', 'paket tryout CAT'], ['100', 'kartu flashcard']],
      topics: ['Pengantar Hukum dan Sistem Peradilan Indonesia', 'UUD 1945 dan Kekuasaan Kehakiman', 'Mahkamah Agung Republik Indonesia', 'Lingkungan Peradilan di Indonesia', 'Dasar-Dasar Hukum Pidana', 'KUHP Nasional: UU 1/2023 dan Penyesuaiannya', 'Hukum Acara Pidana', 'Hukum Acara Perdata', 'Pembuktian dalam Perkara Pidana dan Perdata', 'Sistem Peradilan Pidana Anak', 'Pengadilan Khusus dan Hukum Acara Khusus', 'Upaya Hukum di Mahkamah Agung', 'Grasi, Amnesti, Abolisi, dan Rehabilitasi', 'Bantuan Hukum dan Posbakum', 'Administrasi Perkara dan Persidangan Elektronik', 'Asas Hukum dan Sumber Hukum Nasional', 'Undang-Undang Pidana dan Perdata Khusus', 'Analisis Yuridis dan Studi Kasus'],
      seoTitle: 'Ebook SKB Analis Perkara Peradilan (Cakim) 2026 | KERJAKU',
      seoDescription: 'Ebook SKB Analis Perkara Peradilan (Calon Hakim) 583 halaman, 550 soal dan pembahasan, 5 paket tryout CAT, dan 100 flashcard hukum.',
    },
  },
  {
    ...base,
    slug: 'skb-manggala-agni-terampil',
    lynkId: 'z6xl499e15lo',
    name: 'Manggala Agni Terampil – SKB CPNS 2026',
    summary: 'Ebook 129 halaman, 550 soal berpembahasan, dan simulator CAT tentang pengendalian karhutla.',
    description: [
      'Soal Manggala Agni tidak berhenti di teori api. Ada patroli, groundcheck hotspot, pemadaman darat, dukungan udara, sampai evakuasi korban.',
      'Paket ini menyusun semuanya dalam 16 bab ringkas yang cepat dibaca, lalu melatihnya lewat 550 soal berpembahasan.',
    ],
    price: 49000,
    contents: [
      'Ebook 129 halaman: 16 bab, termasuk 50 soal HOTS dan studi kasus',
      'Bank 500 soal ditambah 50 soal HOTS, semuanya berpembahasan (PDF dan Excel)',
      'Tryout 112 halaman serta kunci dan pembahasan 168 halaman',
      simulator,
      'Rangkuman 100 poin penting dan 50 kartu flashcard',
      'Daftar referensi regulasi',
    ],
    benefits: ['Materi lapangan dan regulasi tersusun dalam satu alur', 'Bab pendek, cocok dicicil setiap hari', 'Punya rangkuman untuk hari-hari terakhir sebelum ujian'],
    audience: ['Pelamar Manggala Agni Terampil di Kementerian Kehutanan', 'Peserta yang ingin memahami tugas pengendalian kebakaran hutan dan lahan'],
    note: `${basis} ${independent}`,
    skb: {
      formation: 'Manggala Agni Terampil', field: 'Kehutanan', institution: 'Kementerian Kehutanan', questions: 550,
      facts: [['129', 'halaman ebook'], ['550', 'soal berpembahasan'], ['5 × 100', 'paket tryout CAT'], ['50', 'kartu flashcard']],
      topics: ['Mengenal Manggala Agni', 'Dasar-Dasar Kebakaran Hutan dan Lahan', 'Wawasan Lingkungan Hidup dan Kehutanan', 'Regulasi Lingkungan Hidup dan Kehutanan', 'Regulasi Pengendalian Karhutla', 'Jabatan Fungsional Manggala Agni', 'Pendampingan Pencegahan Karhutla', 'Pemeliharaan Infrastruktur Pengendalian Kebakaran', 'Penyadartahuan Pencegahan Karhutla', 'Sistem Peringatan dan Deteksi Dini', 'Patroli Pencegahan Karhutla', 'Groundcheck Hotspot', 'Penatalaksanaan Pemadaman Darat', 'Dukungan Pemadaman Udara', 'Evakuasi dan Penyelamatan Korban Karhutla', 'Inventarisasi Areal Bekas Kebakaran dan Inovasi'],
      seoTitle: 'Ebook SKB Manggala Agni Terampil CPNS 2026 | KERJAKU',
      seoDescription: 'Ebook SKB Manggala Agni Terampil 129 halaman, 550 soal dan pembahasan, 5 paket tryout CAT, dan rangkuman 100 poin karhutla.',
    },
  },
  {
    ...base,
    slug: 'skb-polisi-kehutanan-terampil',
    lynkId: '79exw8829jyz',
    name: 'Polisi Kehutanan Terampil – SKB CPNS 2026',
    summary: 'Ebook 84 halaman, 550 soal berpembahasan, dan simulator CAT untuk Polhut jenjang Terampil.',
    description: [
      'Materi pokok Polhut Terampil berbeda dari Pemula: ada patroli, penjagaan kawasan, kesamaptaan, dan peredaran hasil hutan.',
      'Ebooknya sengaja padat, 15 bab dalam 84 halaman, supaya waktumu lebih banyak untuk latihan soal dan membaca pembahasan.',
    ],
    price: 49000,
    contents: [
      'Ebook 84 halaman: 15 bab, kamus istilah, dan jadwal belajar',
      'Bank 500 soal ditambah 50 soal HOTS, semuanya berpembahasan (PDF dan Excel)',
      'Tryout 107 halaman serta kunci dan pembahasan 167 halaman',
      simulator,
      'Rangkuman 100 poin penting dan 40 kartu flashcard',
      'Daftar referensi regulasi',
    ],
    benefits: ['Materi padat yang bisa selesai lebih cepat', 'Porsi latihan dan pembahasan lebih banyak daripada teori', 'Regulasi kehutanan diringkas dan dibandingkan'],
    audience: ['Pelamar Polisi Kehutanan Terampil di Kementerian Kehutanan', 'Peserta yang ingin banyak berlatih soal'],
    note: `${basis} Angka ancaman pidana dalam UU 32/2024 disalin dari naskah pindaian, jadi cek kembali pada naskah resmi. ${independent}`,
    skb: {
      formation: 'Polisi Kehutanan Terampil', field: 'Kehutanan', institution: 'Kementerian Kehutanan', questions: 550,
      facts: [['84', 'halaman ebook'], ['550', 'soal berpembahasan'], ['5 × 100', 'paket tryout CAT'], ['167', 'halaman pembahasan']],
      topics: ['Mengenal Polisi Kehutanan Terampil', 'Undang-Undang ASN', 'Wawasan Kehutanan', 'Pengetahuan Umum', 'Undang-Undang Kehutanan', 'Penyelenggaraan Kehutanan', 'Konservasi Sumber Daya Alam Hayati', 'Pencegahan dan Pemberantasan Perusakan Hutan', 'Polisi Kehutanan dan Kepolisian Khusus', 'Operasi Pengamanan Hutan dan Peredaran Hasil Hutan', 'Kesamaptaan', 'Penanganan Kebakaran Hutan', 'Penjagaan Kawasan Hutan', 'Patroli Kehutanan', 'Keterampilan Teknis Polisi Kehutanan'],
      seoTitle: 'Ebook SKB Polisi Kehutanan Terampil CPNS 2026 | KERJAKU',
      seoDescription: 'Ebook SKB Polhut Terampil 84 halaman, 550 soal dan pembahasan, 5 paket tryout CAT, serta rangkuman 100 poin regulasi kehutanan.',
    },
  },
  {
    ...base,
    slug: 'skb-polisi-kehutanan-pemula',
    lynkId: 'yyxn3rkmd0o3',
    name: 'Polisi Kehutanan Pemula – SKB CPNS 2026',
    summary: 'Ebook 357 halaman, 500 soal berpembahasan, dan simulator CAT untuk Polhut jenjang Pemula.',
    description: [
      'Banyak undang-undang kehutanan yang mirip istilahnya, dan soal suka menguji perbedaannya. Membaca naskah aslinya satu per satu butuh waktu lama.',
      'Paket ini menjelaskan aturan itu dengan bahasa sederhana dalam 12 bab, dilengkapi tabel, contoh kasus, dan 500 soal berpembahasan.',
    ],
    price: 49000,
    contents: [
      'Ebook 357 halaman: 12 bab, 30 studi kasus, dan 500 soal berpembahasan',
      'Tryout 5 paket × 100 soal beserta pembahasan, 277 halaman',
      simulator,
      'Bank soal versi Excel',
      'Ringkasan 100 poin penting dan flashcard',
    ],
    benefits: ['Undang-undang dijelaskan dengan bahasa sederhana', 'Studi kasus membantu memahami tugas di lapangan', 'Terbiasa mengerjakan 100 soal dengan batas waktu'],
    audience: ['Pelamar Polisi Kehutanan Pemula di Kementerian Kehutanan', 'Lulusan SMA/SMK yang baru pertama kali belajar regulasi kehutanan'],
    note: `${basis} ${independent}`,
    skb: {
      formation: 'Polisi Kehutanan Pemula', field: 'Kehutanan', institution: 'Kementerian Kehutanan', questions: 500,
      facts: [['357', 'halaman ebook'], ['500', 'soal berpembahasan'], ['5 × 100', 'paket tryout CAT'], ['30', 'studi kasus']],
      topics: ['Mengenal Formasi Polisi Kehutanan', 'Undang-Undang ASN', 'Undang-Undang Kehutanan', 'Konservasi Sumber Daya Alam Hayati dan Ekosistemnya', 'Pengetahuan Umum dan Teknis Kehutanan', 'Pencegahan dan Pemberantasan Perusakan Hutan', 'Polisi Kehutanan', 'Penyelenggaraan Kehutanan', 'Kepolisian Khusus', 'Teknik Operasional Polisi Kehutanan', 'Kebakaran Hutan dan Lahan', 'Rangkuman dan Hafalan Cepat'],
      seoTitle: 'Ebook SKB Polisi Kehutanan Pemula CPNS 2026 | KERJAKU',
      seoDescription: 'Ebook SKB Polhut Pemula 357 halaman, 500 soal SKB CPNS dan pembahasan, 5 paket tryout CAT, dan 30 studi kasus kehutanan.',
    },
  },
]
