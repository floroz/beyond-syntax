import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { App } from './App'
import '@fontsource/ibm-plex-mono/latin-500.css'
import './base.css'
import './labs.css'
import './pages.css'
import './home.css'
import './recap.css'
import './guide.css'
import './replication-essay.css'
import './journey/reader.css'

const root = document.getElementById('root')!
const app = (
  <StrictMode>
    <App initialUrl={new URL(location.href)} />
  </StrictMode>
)
if (root.hasChildNodes()) hydrateRoot(root, app)
else createRoot(root).render(app)
