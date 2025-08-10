import React, { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { TranslationProvider } from './context/TranslationContext.jsx'

// Force cache bust for Vercel - using timestamp instead of query params
const CACHE_BUSTER = Date.now()
console.log('App version: 2.0.0, Build:', CACHE_BUSTER)

const root = createRoot(document.getElementById('root'))

root.render(
  <StrictMode>
    <TranslationProvider>
      <App />
    </TranslationProvider>
  </StrictMode>
)
