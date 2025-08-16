import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Using CDN Tailwind; no Tailwind plugin needed here.
export default defineConfig({
  plugins: [react()]
})
