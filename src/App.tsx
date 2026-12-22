import { Route, Routes } from 'react-router'
import ErrorBoundary from './components/ErrorBoundary'
import Layout from './components/Layout'
import About from './pages/About'
import Catalog from './pages/Catalog'
import Contact from './pages/Contact'
import FaqPage from './pages/FaqPage'
import Home from './pages/Home'
import NotFound from './pages/NotFound'
import ProductPage from './pages/ProductPage'

export default function App() {
  return (
    <ErrorBoundary>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="katalog" element={<Catalog />} />
          <Route path="produk/:slug" element={<ProductPage />} />
          <Route path="tentang" element={<About />} />
          <Route path="faq" element={<FaqPage />} />
          <Route path="kontak" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </ErrorBoundary>
  )
}
