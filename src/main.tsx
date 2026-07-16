import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import { DemoJourney } from './components/DemoJourney'
import './index.css'
import './sections-complete.css'
import './mockups.css'
import './responsive.css'
import './components/DemoJourney.order.css'

const siteUrl = import.meta.env.VITE_SITE_URL?.replace(/\/$/, '')
const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]')

if (siteUrl) {
  if (canonical) canonical.href = `${siteUrl}/`
} else {
  canonical?.remove()
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
    <DemoJourney />
  </StrictMode>,
)
