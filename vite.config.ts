import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'

// https://vite.dev/config/
// Root index.html is the plain, double-clickable resume. app.html is the
// interactive site's Vite entry (dev: /app.html, production: dist/index.html).
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  build: {
    target: 'es2022',
    rollupOptions: {
      input: {
        index: fileURLToPath(new URL('./app.html', import.meta.url)),
      },
      output: {
        // Keeps the entire app in one JS file so it can be inlined cleanly.
        codeSplitting: false,
      },
    },
  },
})
