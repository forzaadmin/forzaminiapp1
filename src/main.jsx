import React from 'react'
import { createRoot } from 'react-dom/client'
import ForzaMiniApp from './App.jsx'

const root = createRoot(document.getElementById('root'))
root.render(<ForzaMiniApp />)

// Minimal service worker registration
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/service-worker.js').catch(console.error)
  })
}
