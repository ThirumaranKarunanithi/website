import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { existsSync } from 'node:fs'

// https://vite.dev/config/
const pages = { home: 'index.html', website: 'website/index.html', prices: 'prices/index.html', starter: 'starter/index.html', agency: 'marketing-agency/index.html' }

export default defineConfig({
  plugins: [react()],
  // A page that is not in this copy yet is skipped, so the others still build.
  build: { rollupOptions: { input: Object.fromEntries(Object.entries(pages).filter(([, file]) => existsSync(file))) } },
})
