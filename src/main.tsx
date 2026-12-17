import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { RouterProvider } from '@tanstack/react-router'
import { canonicalize, createAppRouter } from './router'
import '@fontsource/ibm-plex-mono/latin-500.css'
import './base.css'
import './labs.css'
import './pages.css'
import './home.css'
import './recap.css'
import './guide.css'
import './replication-essay.css'
import './journey/reader.css'

// Alias HTML is copied from the canonical page at build time.
const url = new URL(location.href)
if (canonicalize(url)) history.replaceState(history.state, '', url)

const router = createAppRouter()
await router.load()

const root = document.getElementById('root')!
const app = (
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
)
if (root.hasChildNodes()) hydrateRoot(root, app)
else createRoot(root).render(app)
