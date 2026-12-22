import { ButtonLink } from '@/components/ui'

export default function NotFound() {
  return (
    <div className="wrap band">
      <h1 className="text-4xl font-extrabold md:text-5xl">Halaman tidak ditemukan</h1>
      <p className="mt-4 max-w-xl text-lg text-muted">Alamatnya mungkin salah ketik, atau produknya sudah tidak tersedia. Cari produk yang kamu butuhkan di katalog.</p>
      <div className="mt-7 flex flex-wrap gap-3"><ButtonLink to="/katalog">Buka katalog</ButtonLink><ButtonLink to="/" variant="outline">Ke beranda</ButtonLink></div>
    </div>
  )
}
