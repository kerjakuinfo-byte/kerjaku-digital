import { Component, type ReactNode } from 'react'
import { STORE_URL } from '@/data/products'
import { styles } from './ui'

export default class ErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  render() {
    if (!this.state.failed) return this.props.children
    return (
      <main className="wrap band">
        <h1 className="text-3xl font-extrabold">Halaman ini gagal dimuat</h1>
        <p className="mt-3 text-lg text-muted">Muat ulang halaman, atau buka langsung toko Kerjaku di Lynk.id.</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <button type="button" className={styles.primary} onClick={() => location.reload()}>Muat ulang</button>
          <a className={styles.outline} href={STORE_URL}>Buka toko Lynk.id</a>
        </div>
      </main>
    )
  }
}
