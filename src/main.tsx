import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import App from './App'
import './index.css'
import { initAnalytics } from './lib/analytics'

initAnalytics()
const root = document.getElementById('root')!
const app = <StrictMode><BrowserRouter><App /></BrowserRouter></StrictMode>

// Halaman dengan filter di URL (?kategori=...) dirender ulang di browser karena HTML statisnya tanpa filter.
if (root.firstElementChild && !location.search) hydrateRoot(root, app)
else { root.innerHTML = ''; createRoot(root).render(app) }
