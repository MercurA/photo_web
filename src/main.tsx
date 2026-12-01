import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/playfair-display'
import './index.css'
import App from './App.tsx'
import { ROOT_ELEMENT_ID } from './constants/dom'

createRoot(document.getElementById(ROOT_ELEMENT_ID)!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
