import '@fontsource/gabarito/400.css'
import '@fontsource/gabarito/500.css'
import '@fontsource/gabarito/600.css'
import '@fontsource/gabarito/700.css'
import '@fontsource/gabarito/800.css'
import './assets/tokens.css'
import './assets/base.css'
import './assets/main.css'
import './assets/pom.css'

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
)
