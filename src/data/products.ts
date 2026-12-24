/**
 * KATALOG PRODUK KERJAKU
 * ----------------------
 * Satu-satunya file yang perlu diubah untuk memperbarui katalog.
 * Sumber data: https://lynk.id/kerjaku_info (diperiksa 22 Desember 2026).
 *
 * - Tambah produk : salin satu blok { ... }, ganti isinya, simpan gambar di
 *                   public/produk/<slug>.webp dan public/produk/<slug>-400.webp
 * - Produk SKB    : ada di src/data/skb.ts
 * - Ubah harga    : ganti `price` (angka rupiah tanpa titik, 0 = gratis)
 * - Sembunyikan   : hapus bloknya
 * - Terlaris      : isi `bestSellerSlugs` di bawah dengan data penjualan asli
 */

import { skbProducts, type SkbInfo } from './skb'

export const STORE_URL = 'https://lynk.id/kerjaku_info'

export const categories = [
  { id: 'cpns', name: 'CPNS & ASN' },
  { id: 'skb', name: 'SKB CPNS 2026' },
  { id: 'career', name: 'Career Development' },
  { id: 'productivity', name: 'Productivity Toolkit' },
  { id: 'education', name: 'Education & Learning' },
  { id: 'business', name: 'Digital Business' },
  { id: 'ebook', name: 'Ebook & Template' },
] as const

export type CategoryId = (typeof categories)[number]['id']

export interface Product {
  slug: string
  /** Kode produk di Lynk.id, bagian terakhir dari URL produk. */
  lynkId: string
  name: string
  /** Satu kalimat untuk kartu katalog. */
  summary: string
  /** Paragraf pembuka halaman detail. */
  description: string[]
  /** Kategori pertama adalah kategori utama. */
  categories: CategoryId[]
  /** Rupiah. 0 = gratis. */
  price: number
  /** true bila pembeli mengisi nominal sendiri di Lynk.id. */
  flexiblePrice?: boolean
  /** Format file, tampil sebagai fakta singkat. */
  format: string
  contents: string[]
  benefits: string[]
  audience: string[]
  /** Catatan jujur dari halaman produk. */
  note: string
  /** Jumlah gambar preview tambahan: <slug>-2.webp, <slug>-3.webp, dst. */
  previews: number
  featured?: boolean
  /** Menampilkan label "Baru" di kartu. */
  isNew?: boolean
  /** Tanggal tampil/diperbarui di toko, YYYY-MM-DD. */
  updatedAt: string
  /** Khusus paket: slug produk yang termasuk di dalamnya. */
  includes?: string[]
  /** Khusus produk SKB: formasi, jumlah soal, dan daftar isi. */
  skb?: SkbInfo
}

/** Kosong = section "Produk terlaris" tidak ditampilkan. Isi hanya dengan data penjualan asli. */
export const bestSellerSlugs: string[] = []

export const products: Product[] = [
  {
    slug: 'ats-cv-template-kit',
    lynkId: 'xkwq85wq4mk0',
    name: 'ATS-Friendly CV Template Kit',
    summary: '7 template CV satu kolom, 10 contoh terisi, dan panduan 77 halaman.',
    description: [
      'CV sudah dikirim ke banyak lowongan, tapi jarang dipanggil? Sering kali masalahnya ada di format yang sulit dibaca sistem rekrutmen (ATS), atau isi yang hanya berupa daftar tugas.',
      'Kit ini membantu kamu menyusun CV yang terstruktur, mudah dibaca Applicant Tracking System, dan relevan dengan lowongan yang dituju.',
    ],
    categories: ['career', 'ebook'],
    price: 29000,
    flexiblePrice: true,
    format: 'PDF, DOCX, XLSX',
    contents: [
      'Versi 2.0: panduan 77 halaman, 7 template CV satu kolom (DOCX), dan 10 contoh CV terisi',
      'Versi 1.0 ikut disertakan: panduan 72 halaman, 4 template, 7 contoh, dan 30 contoh kalimat sebelum–sesudah',
      'Worksheet Kata Kunci (XLSX) untuk mencocokkan CV dengan lowongan',
      'Checklist 25 butir sebelum kirim',
      'Bonus prompt AI, 60 action verbs bahasa Inggris, serta template email dan WhatsApp lamaran',
    ],
    benefits: [
      'Tahu cara menulis setiap bagian CV, bukan sekadar mengisi bentuk',
      'Punya contoh pembanding dari SMK, D3, S1, sampai pindah kerja',
      'Lebih mudah menyesuaikan CV untuk setiap lowongan',
    ],
    audience: ['Lulusan SMA/SMK, D3, dan S1', 'Mahasiswa tingkat akhir', 'Karyawan yang ingin pindah kerja'],
    note: 'Kit ini membuat CV lebih mudah dibaca dan lebih terarah, tetapi tidak menjamin lolos ATS atau diterima kerja. Kurang cocok jika kamu mencari CV desain kreatif penuh warna.',
    previews: 3,
    featured: true,
    updatedAt: '2026-10-15',
  },
  {
    slug: 'portfolio-starter-kit',
    lynkId: '882mgrdqrjj0',
    name: 'Professional Portfolio Starter Kit',
    summary: '8 template portofolio PPTX untuk yang belum punya pengalaman kerja.',
    description: [
      'Ingin melamar kerja, tapi bingung mau menunjukkan apa karena belum berpengalaman? CV mengatakan apa yang bisa kamu lakukan. Portofolio menunjukkan buktinya.',
      'Kit ini memandu kamu membuat portofolio dari proyek kuliah, organisasi, magang, atau proyek simulasi yang diberi label jujur.',
    ],
    categories: ['career', 'ebook'],
    price: 39000,
    format: 'PPTX, PDF, DOCX, XLSX',
    contents: [
      '8 template portofolio PPTX (10 slide): Administrasi, Procurement, Marketing, Data Analyst, Desain Grafis, Project Management, HR, dan IT',
      '8 contoh portofolio terisi (PDF dan PPTX) dengan data fiktif berlabel jelas',
      'Panduan 56 halaman, termasuk 11 elemen portofolio dan 8 brief proyek simulasi',
      'Template Studi Kasus dan Dokumentasi Proyek (DOCX)',
      'Checklist kualitas 20 butir dan checklist sebelum kirim 12 butir',
      '10 prompt AI dan bahan latihan Excel dengan rumus otomatis',
    ],
    benefits: [
      'Tidak mulai dari halaman kosong',
      'Bisa menyusun cerita proyek yang runtut: masalah, proses, keputusan, hasil, pelajaran',
      'Lebih siap menjelaskan portofolio saat wawancara',
    ],
    audience: [
      'Fresh graduate dan mahasiswa tingkat akhir',
      'Pelamar bidang desain, marketing, data, dan IT',
      'Pelamar bidang HR, administrasi, procurement, atau project management',
    ],
    note: 'Proyek simulasi wajib diberi label dan tidak ditulis sebagai pengalaman kerja. Kit ini tidak menjamin panggilan kerja.',
    previews: 4,
    featured: true,
    updatedAt: '2026-10-15',
  },
  {
    slug: 'interview-mastery-workbook',
    lynkId: 'xz3m0117m7lq',
    name: 'Interview Mastery Workbook',
    summary: '40 pertanyaan interview, metode STAR, dan 5 simulasi untuk dilatih sendiri.',
    description: [
      'Gugup saat HRD meminta, “Ceritakan tentang diri Anda”? Banyak kandidat punya bekal yang baik, tetapi kesulitan menjelaskannya dengan runtut.',
      'Workbook ini membantu kamu memahami tujuan setiap pertanyaan, menyusun jawaban sendiri, lalu melatihnya.',
    ],
    categories: ['career', 'ebook'],
    price: 29000,
    format: 'PDF, DOCX, XLSX',
    contents: [
      'Workbook 196 halaman yang nyaman dibaca di HP',
      '30 pertanyaan umum HRD: tujuan pertanyaan, kerangka jawaban, contoh, dan kesalahan umum',
      '10 pertanyaan sulit, termasuk gaji, kekurangan diri, dan alasan pindah kerja',
      'Metode STAR dengan 6 contoh',
      '5 simulasi interview: Fresh Graduate, Administrasi, Engineering, Purchasing, Marketing',
      '11 lembar latihan, rubrik penilaian 6 aspek, dan panduan interview online',
      '10 prompt AI untuk simulasi interview',
      'Bonus 40 kartu pertanyaan siap cetak, bank cerita, dan tracker lamaran Excel',
    ],
    benefits: [
      'Menjawab dengan kerangka yang jelas, bukan hafalan',
      'Mampu menghubungkan pengalaman kuliah, magang, atau kerja dengan posisi yang dilamar',
      'Bisa berlatih mandiri dan menilai kemajuan sendiri',
    ],
    audience: [
      'Fresh graduate dan mahasiswa tingkat akhir',
      'Pencari kerja yang sering gugup saat interview',
      'Profesional yang ingin pindah kerja',
    ],
    note: 'Workbook ini membantu persiapanmu, tetapi tidak menjamin diterima kerja. Contoh jawaban perlu disesuaikan dengan pengalamanmu sendiri.',
    previews: 3,
    featured: true,
    updatedAt: '2026-10-15',
  },
  {
    slug: 'ai-jobseeker-prompt-toolkit',
    lynkId: 'evl1vdq140k9',
    name: 'AI Jobseeker Prompt Toolkit',
    summary: '52 prompt AI siap salin untuk CV, lamaran, dan latihan interview.',
    description: [
      'Sudah pakai AI untuk melamar kerja, tapi hasilnya generik atau malah mengarang? Masalahnya sering ada di prompt yang kurang terarah.',
      'Toolkit ini berisi 52 prompt yang mengarahkan AI bekerja seperti rekruter, career coach, dan pewawancara, tanpa menambah pengalaman yang tidak kamu miliki.',
    ],
    categories: ['productivity', 'career', 'ebook'],
    price: 25000,
    format: 'PDF, DOCX, TXT',
    contents: [
      'Ebook 139 halaman yang nyaman dibaca di HP, dengan indeks yang bisa diketuk',
      '52 prompt dalam 7 kategori: analisis lowongan, CV dan surat lamaran, portofolio, wawancara, psikotes dan tes, LinkedIn, serta strategi melamar',
      'Setiap prompt dilengkapi tujuan, instruksi siap salin, contoh input dan output, serta hal yang wajib diverifikasi',
      'File TXT dan DOCX agar mudah disalin dari HP',
      'Bonus panduan memakai AI, checklist hasil AI, dan rencana 7 hari',
    ],
    benefits: [
      'Lebih cepat memahami syarat dan kata kunci lowongan',
      'Menyesuaikan CV tanpa mengubah fakta',
      'Latihan wawancara kapan saja dengan pertanyaan satu per satu',
    ],
    audience: ['Fresh graduate dan pencari kerja', 'Pemula yang belum pernah memakai AI'],
    note: 'Hasil AI tetap perlu kamu periksa. Hapus data pribadi sebelum menempelkan dokumen. Toolkit ini tidak menjamin diterima kerja.',
    previews: 0,
    featured: true,
    updatedAt: '2026-10-16',
  },
  {
    slug: 'fresh-graduate-career-bundle',
    lynkId: 'm9mv9z2kv24v',
    name: 'Fresh Graduate Career Bundle',
    summary: 'Enam toolkit karier dalam satu paket, disusun dalam rencana 30 hari.',
    description: [
      'Baru lulus dan bingung harus mulai menyiapkan lamaran dari mana? CV, portofolio, surat lamaran, dan interview sering dikerjakan terpisah tanpa urutan yang jelas.',
      'Bundle ini menyatukan 6 career toolkit Kerjaku dengan rencana 30 hari, jadi kamu tahu file mana yang dibuka setiap hari.',
    ],
    categories: ['career', 'productivity', 'ebook'],
    price: 99000,
    format: 'ZIP berisi 87 file',
    contents: [
      'ATS-Friendly CV Template Kit v2.0: 7 template CV, 10 contoh, panduan 77 halaman',
      'Professional Portfolio Starter Kit: 8 template PPTX, 8 contoh, panduan 56 halaman',
      'Cover Letter & Job Application Kit: 10 template dan panduan 49 halaman',
      'Interview Mastery Workbook: 196 halaman, 40 pertanyaan, 5 simulasi',
      'AI Jobseeker Prompt Toolkit: 52 prompt dalam 7 kategori',
      'Job Application Tracker: Excel 6 sheet dengan dashboard otomatis',
      'Khusus bundle: Checklist Persiapan Melamar Kerja 8 tahap, Panduan Bundle, dan Rencana 30 Hari',
    ],
    benefits: [
      'Persiapan lengkap dari CV pertama sampai menjawab tawaran kerja',
      'Langkah harian yang jelas selama 30 hari',
      'Semua dokumen dan lamaran tersusun dalam satu alur',
    ],
    audience: [
      'Mahasiswa tingkat akhir',
      'Fresh graduate yang mencari kerja pertama',
      'Lulusan yang ingin menata ulang strategi melamar',
    ],
    note: 'Semua contoh memakai data fiktif. Bundle membantu persiapanmu, tetapi tidak menjamin diterima kerja.',
    previews: 3,
    featured: true,
    updatedAt: '2026-10-16',
    includes: [
      'ats-cv-template-kit',
      'portfolio-starter-kit',
      'cover-letter-kit',
      'interview-mastery-workbook',
      'ai-jobseeker-prompt-toolkit',
      'job-application-tracker',
    ],
  },
  {
    slug: 'cover-letter-kit',
    lynkId: '4p1wpl0j8o3l',
    name: 'Cover Letter & Job Application Kit',
    summary: '10 template surat lamaran, email, dan pesan HRD untuk setiap tahap.',
    description: [
      'Bingung menulis pesan saat mengirim CV, follow-up, atau membalas tawaran kerja? Setiap tahap lamaran butuh pesan yang berbeda, dan pesan yang kurang tepat bisa membuatmu terlihat kurang siap.',
      'Kit ini menyediakan template cover letter, surat lamaran, email, dan pesan HRD untuk setiap tahap.',
    ],
    categories: ['career', 'ebook'],
    price: 25000,
    format: 'DOCX, TXT, PDF',
    contents: [
      '10 template: surat lamaran Indonesia, cover letter English, email kirim CV, pesan ke recruiter, follow-up, terima kasih, menanyakan perkembangan, menerima tawaran, menolak tawaran, dan konfirmasi jadwal',
      'Versi formal dan ringkas, contoh pengisian, serta kesalahan yang perlu dihindari',
      'Surat lamaran dan cover letter DOCX siap edit; email dan pesan dalam DOCX dan TXT siap salin',
      'Panduan PDF 49 halaman: etika komunikasi dengan HRD dan cara mengenali lowongan penipuan',
      'Checklist sebelum menerima tawaran dan checklist komunikasi profesional',
      '3 prompt AI untuk menyesuaikan template tanpa mengarang',
    ],
    benefits: [
      'Menulis lebih cepat dan rapi di setiap tahap',
      'Tahu kapan memakai email dan kapan memakai WhatsApp',
      'Lebih waspada terhadap lowongan palsu',
    ],
    audience: [
      'Fresh graduate dan mahasiswa tingkat akhir',
      'Pencari kerja yang melamar ke banyak perusahaan',
      'Profesional yang ingin pindah kerja',
    ],
    note: 'Semua contoh memakai nama fiktif. Isinya tetap harus pengalamanmu sendiri, dan kit ini tidak menjamin diterima kerja.',
    previews: 1,
    updatedAt: '2026-10-16',
  },
  {
    slug: 'job-application-tracker',
    lynkId: '841x4yx2rv80',
    name: 'Job Application Tracker',
    summary: 'Excel pelacak lamaran dengan dashboard dan pengingat otomatis.',
    description: [
      'Sudah melamar ke banyak perusahaan, tapi lupa mana yang perlu ditindaklanjuti? Lamaran yang tidak tercatat mudah terlewat, termasuk jadwal wawancaranya.',
      'Tracker ini merapikan semua lamaran, jadwal, dan pengingat dalam satu file Excel.',
    ],
    categories: ['productivity', 'ebook'],
    price: 32000,
    format: 'XLSX, PDF',
    contents: [
      '6 sheet: Dashboard, Database Lamaran, Jadwal Wawancara, Rencana Pengembangan Skill, Panduan, dan Daftar Pilihan',
      'Dashboard otomatis: total lamaran, proses seleksi, undangan, penawaran, penolakan, dan rasio wawancara',
      'Ringkasan mingguan dan bulanan, serta efektivitas sumber lowongan',
      'Pengingat tindak lanjut, wawancara, dan tenggat belajar',
      'Kapasitas 500 lamaran, dengan dropdown dan filter siap pakai',
      'Panduan PDF 6 halaman dan contoh data fiktif',
    ],
    benefits: [
      'Tahu status setiap lamaran dalam sekali lihat',
      'Tidak melewatkan jadwal wawancara dan follow-up',
      'Bisa menilai sumber lowongan mana yang paling efektif untukmu',
    ],
    audience: ['Fresh graduate', 'Pencari kerja yang aktif melamar', 'Profesional yang mencari kerja sambil tetap bekerja'],
    note: 'Tracker ini alat bantu pencatatan. Datanya kamu isi sendiri. Kompatibel dengan Microsoft Excel 2010 ke atas, Google Sheets, dan WPS, tanpa makro.',
    previews: 1,
    updatedAt: '2026-10-16',
  },
  {
    slug: 'linkedin-optimization-kit',
    lynkId: 'o2jvg7pxjoz9',
    name: 'LinkedIn Profile Optimization Kit',
    summary: '15 template headline, 6 contoh profil, dan 19 pesan untuk recruiter.',
    description: [
      'Sudah punya LinkedIn, tapi profilnya belum menarik perhatian recruiter? Profil yang kosong atau terlalu umum membuat kemampuanmu sulit terlihat.',
      'Kit ini memandu kamu menyusun profil yang terstruktur, relevan, dan profesional, langkah demi langkah.',
    ],
    categories: ['career', 'ebook'],
    price: 15000,
    flexiblePrice: true,
    format: 'File ZIP',
    contents: [
      '12 bab panduan praktis untuk setiap bagian profil',
      '15 template headline sesuai target karier',
      '6 contoh profil dari berbagai bidang',
      '19 template pesan untuk recruiter dan networking',
      '20 prompt AI siap salin',
      'Kalender konten 30 hari',
      'Checklist optimasi 30 poin',
    ],
    benefits: [
      'Tahu bagian profil mana yang perlu diperbaiki lebih dulu',
      'Lebih percaya diri memulai pesan ke recruiter',
      'Punya rencana konten untuk membangun personal branding',
    ],
    audience: ['Mahasiswa tingkat akhir dan fresh graduate', 'Pencari kerja', 'Profesional yang ingin merapikan profil LinkedIn'],
    note: 'Isi profil tetap harus sesuai pengalamanmu. Kit ini tidak menjamin dilirik recruiter atau mendapat pekerjaan.',
    previews: 0,
    updatedAt: '2026-10-17',
  },
  {
    slug: 'ebook-skd-cpns',
    lynkId: 'j8g4gwrmqj1r',
    name: 'Ebook SKD CPNS 2026/2027 + Tryout Paket 01',
    summary: 'Materi TWK, TIU, TKP dalam 237 halaman, plus 110 soal berpembahasan.',
    description: [
      'Panduan belajar terstruktur untuk Seleksi Kompetensi Dasar (SKD) CPNS, dilengkapi 110 soal tryout berpembahasan dalam satu file PDF.',
      'Edisi v2.0, diperbarui per 13 Desember 2026. Materi disesuaikan dengan kisi-kisi KepmenPANRB 674/2026 dan mengacu pada PermenPANRB 18/2026.',
    ],
    categories: ['cpns', 'education', 'ebook'],
    price: 59000,
    format: 'PDF A4, 237 halaman',
    contents: [
      'Pengenalan CPNS: ASN, sistem seleksi, SKD dan CAT, serta peta 21 sub-materi',
      'TWK: nasionalisme, Pancasila, UUD 1945, NKRI, integritas, bela negara, dan bahasa Indonesia',
      'TIU: verbal, silogisme, penalaran, numerik, dan figural dengan ilustrasi',
      'TKP: 6 aspek penilaian, nilai BerAKHLAK, dan strategi menjawab',
      'Strategi CAT serta program belajar 30 hari dan 60 hari',
      'Tryout SKD Paket 01: 110 soal, kunci, pembahasan tiap soal, dan lembar analisis hasil',
    ],
    benefits: [
      'Belajar mengikuti kisi-kisi, bukan menebak materi',
      'Soal dikelompokkan per sub-materi, jadi kelemahanmu mudah terlihat',
      'Punya jadwal belajar 30 atau 60 hari yang siap diikuti',
    ],
    audience: ['Peserta seleksi CPNS 2026/2027', 'Pelamar yang baru pertama kali ikut SKD'],
    note: 'Materi belajar independen dari Kerjaku, bukan produk resmi BKN, KemenPANRB, atau instansi pemerintah. Soal adalah latihan orisinal, bukan bocoran. Tidak menjamin kelulusan, dan informasi seleksi dapat berubah mengikuti pengumuman resmi.',
    previews: 1,
    updatedAt: '2026-12-13',
  },
  {
    slug: 'tryout-skd-cpns-10-paket',
    lynkId: '7lez4d1ql37k',
    name: 'Tryout SKD CPNS 2026: 10 Paket + Simulator CAT',
    summary: '1.100 soal TWK, TIU, dan TKP berpembahasan, dalam 2 ebook dan simulator CAT.',
    description: [
      'Sudah belajar materi, tetapi belum terbiasa mengerjakan 110 soal dalam 100 menit? Paket ini memberi sepuluh simulasi penuh untuk melatih ritme itu.',
      'Kerjakan di simulator, lihat nilai tiap subtes terhadap ambang batas, lalu baca pembahasan untuk soal yang salah.',
    ],
    categories: ['cpns', 'education', 'ebook'],
    price: 59000,
    format: '2 PDF dan simulator CAT (HTML) dalam satu ZIP',
    contents: [
      '10 paket × 110 soal: 30 TWK, 35 TIU, dan 45 TKP di setiap paket',
      'Ebook Paket 1–5: 556 halaman, 550 soal, kunci, dan pembahasan',
      'Ebook Paket 6–10: 544 halaman, 550 soal, kunci, dan pembahasan',
      'Simulator CAT 100 menit per paket dengan penanda ragu-ragu, nilai per subtes, dan analisis per sub-materi',
      '100 soal figural bergambar',
      'Lembar jawaban dan halaman evaluasi skor untuk dicetak',
    ],
    benefits: [
      'Terbiasa membagi waktu untuk 110 soal',
      'Tahu sub-materi yang paling perlu dilatih setelah setiap paket',
      'Memahami alasan tiap pilihan, termasuk skor 1–5 pada TKP',
    ],
    audience: ['Peserta SKD CPNS yang ingin memperbanyak latihan soal', 'Pelamar yang sudah membaca materi dan ingin mengukur kesiapan'],
    note: 'Paket ini berisi latihan soal, bukan modul materi. Soal di simulator sama dengan soal di kedua ebook. Nilai ambang batas mengacu pada KepmenPANRB 674/2026, dan skor TKP memakai kunci penyusun, bukan kunci resmi BKN. File dikunci password yang dikirim di email pembelian. Simulator belum diuji di iPhone. Materi independen, soal bukan bocoran, dan tidak ada jaminan kelulusan.',
    previews: 3,
    isNew: true,
    updatedAt: '2026-12-24',
  },
  {
    slug: 'sampel-gratis-skd-cpns',
    lynkId: 'mjnmvj4l58vr',
    name: 'Sampel Gratis Ebook SKD CPNS + Mini Tryout',
    summary: '30 halaman cuplikan asli dan 17 soal berpembahasan, tanpa biaya.',
    description: [
      'Penasaran isi Ebook SKD CPNS? Unduh sampel 30 halaman ini secara gratis. Isinya cuplikan asli dari ebook lengkap, tanpa diringkas dan tanpa diubah.',
    ],
    categories: ['cpns', 'education', 'ebook'],
    price: 0,
    format: 'PDF, 30 halaman',
    contents: [
      'Daftar isi ebook lengkap (20 bab dan Lampiran Tryout)',
      'Peta kisi-kisi SKD 2026: 21 sub-materi sesuai KepmenPANRB 674/2026',
      'Cuplikan materi TWK, TIU, dan TKP',
      'Mini tryout 17 soal: TWK 5, TIU 6, TKP 6',
      'Kunci jawaban, analisis setiap pilihan, dan tabel hitung skor',
    ],
    benefits: ['Menilai kualitas ebook sebelum membeli', 'Mengecek kemampuan awal di setiap sub-materi'],
    audience: ['Peserta seleksi CPNS 2026/2027', 'Siapa pun yang ingin mencoba dulu sebelum membeli'],
    note: 'Sampel ini boleh dibagikan ke teman seperjuangan CPNS. Materi independen, bukan produk resmi BKN, KemenPANRB, atau instansi pemerintah, dan tidak menjamin kelulusan.',
    previews: 0,
    updatedAt: '2026-12-13',
  },
  {
    slug: 'building-construction-handbook',
    lynkId: 'ok8gpgqz2ylq',
    name: 'Building Construction Handbook',
    summary: 'Panduan lapangan 12 bab untuk pekerjaan struktur, arsitektur, dan MEP.',
    description: [
      'Handbook lapangan 146 halaman untuk kamu yang ingin bekerja di proyek gedung dengan lebih percaya diri: apa yang harus diperiksa, berapa toleransinya, standar mana yang mengatur, dan apa akibatnya bila keliru.',
      'Disusun oleh Jauharul Kafi, S.T., Site QHSSE Manager dengan pengalaman 9 penugasan di 7 provinsi. Mengacu pada SNI 2847:2019, SNI 2052:2024, dan PUIL 2020.',
    ],
    categories: ['education', 'ebook'],
    price: 75000,
    flexiblePrice: true,
    format: 'PDF A4, 146 halaman',
    contents: [
      'Bab 1–4: pengenalan proyek gedung, pembesian, bekisting, dan pengecoran beton',
      'Bab 5–7: pekerjaan mekanikal, elektrikal, dan plumbing',
      'Bab 8–10: koordinasi struktur–arsitektur–MEP, quality control, dan K3 konstruksi',
      'Bab 11: studi kasus gedung 4 lantai, dari hitungan besi sampai urutan kerja',
      'Bab 12: 6 checklist siap cetak, 4 formulir lapangan, contoh laporan, dan glosarium Indonesia–Inggris',
    ],
    benefits: [
      'Setiap bab berisi konsep inti, gambar detail, tabel, contoh hitungan, dan kesalahan umum',
      'Label status di setiap poin: wajib, rekomendasi, praktik umum, atau perlu verifikasi',
      'Istilah Indonesia dengan padanan Inggris untuk dokumen proyek dwibahasa',
    ],
    audience: [
      'Mahasiswa Teknik Sipil dan fresh graduate',
      'Pelaksana, site engineer, dan supervisor',
      'QC engineer, quantity surveyor, dan mandor',
    ],
    note: 'Produk edukasi dan referensi praktis, bukan pengganti gambar kerja, perhitungan struktur, RKS proyek, atau arahan tenaga ahli yang berwenang. Angka contoh adalah data simulasi. Standar diperiksa pada November 2026; selalu cek edisi terbaru.',
    previews: 1,
    updatedAt: '2026-11-19',
  },
  {
    slug: 'handbook-civil-engineer',
    lynkId: 'g9n6p5owr9l0',
    name: 'Dari Lapangan ke Angka: Handbook Civil Engineer',
    summary: 'Catatan lima tahun perjalanan karier seorang civil engineer.',
    description: [
      'Dokumentasi perjalanan dan pembelajaran seorang civil engineer, mulai dari supervisi lapangan hingga tanggung jawab sebagai Site QHSSE Manager. Lima tahun, sembilan penugasan, tujuh provinsi.',
      'Disusun oleh Jauharul Kafi, S.T. Tersedia dengan skema kontribusi apresiasi: kamu menentukan sendiri nilai yang kamu anggap layak.',
    ],
    categories: ['education', 'career', 'ebook'],
    price: 0,
    flexiblePrice: true,
    format: 'PDF, 88 halaman',
    contents: [
      'Pengalaman lapangan: target profit proyek, material dan alat berat, K3, dan koordinasi tim',
      'Tujuh pembelajaran penting bagi engineer muda',
      'Strategi menyusun CV dan portofolio civil engineer',
      'Tips menghadapi wawancara kerja di industri konstruksi',
      'Lampiran peta perjalanan karier dan kamus istilah lapangan',
    ],
    benefits: [
      'Gambaran nyata dinamika pekerjaan proyek konstruksi',
      'Contoh mengemas pengalaman kerja menjadi pencapaian profesional',
    ],
    audience: [
      'Mahasiswa tingkat akhir Teknik Sipil dan fresh graduate',
      'Junior civil engineer dan site engineer',
      'Profesional yang ingin memahami dunia konstruksi',
    ],
    note: 'Materi disusun berdasarkan pengalaman dan perspektif pribadi penulis. Bukan pengganti standar teknis, regulasi, maupun nasihat profesional yang berlaku.',
    previews: 1,
    updatedAt: '2026-11-13',
  },
  ...skbProducts,
]

/** Checklist di hero: tahap pencarian kerja dan produk yang cocok. */
export const stages = [
  { id: 'cv', label: 'Merapikan CV', slug: 'ats-cv-template-kit' },
  { id: 'portofolio', label: 'Membuat portofolio pertama', slug: 'portfolio-starter-kit' },
  { id: 'lamaran', label: 'Mengirim lamaran', slug: 'cover-letter-kit' },
  { id: 'interview', label: 'Menghadapi interview', slug: 'interview-mastery-workbook' },
  { id: 'cpns', label: 'Bersiap tes SKD CPNS', slug: 'ebook-skd-cpns' },
]

/** Rekomendasi per kelompok pengguna. */
export const recommendations = [
  { audience: 'Pelajar dan mahasiswa', reason: 'Kumpulkan bukti kemampuan sebelum lulus.', slugs: ['portfolio-starter-kit', 'ai-jobseeker-prompt-toolkit'] },
  { audience: 'Fresh graduate', reason: 'Satu alur dari CV pertama sampai tawaran.', slugs: ['fresh-graduate-career-bundle', 'ats-cv-template-kit'] },
  { audience: 'Pencari kerja', reason: 'Lamaran banyak, semuanya tetap terpantau.', slugs: ['job-application-tracker', 'cover-letter-kit'] },
  { audience: 'Profesional dan pekerja', reason: 'Siap saat kesempatan pindah datang.', slugs: ['linkedin-optimization-kit', 'interview-mastery-workbook'] },
  { audience: 'Kreator digital', reason: 'Tampilkan karya dan rencanakan konten.', slugs: ['portfolio-starter-kit', 'linkedin-optimization-kit'] },
  { audience: 'Peserta seleksi CPNS', reason: 'Coba sampelnya, lalu belajar sesuai kisi-kisi.', slugs: ['sampel-gratis-skd-cpns', 'ebook-skd-cpns'] },
]

export const getProduct = (slug?: string) => products.find((p) => p.slug === slug)
export const pick = (slugs: string[]) => slugs.map(getProduct).filter((p): p is Product => Boolean(p))
export const buyUrl = (p?: Product) => (p?.lynkId ? `${STORE_URL}/${p.lynkId}` : STORE_URL)
export const categoryName = (id: CategoryId) => categories.find((c) => c.id === id)!.name
export const formatPrice = (n: number) => (n === 0 ? 'Gratis' : `Rp${String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.')}`)
export const newest = () => [...products].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
