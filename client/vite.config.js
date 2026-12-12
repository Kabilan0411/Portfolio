import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,       // Always use port 5173 — no random shifting
    strictPort: true, // Throw error if 5173 is in use (don't silently switch)
    watch: {
      ignored: ['**/*.pdf'],
    },
    proxy: {
      // Proxy /api requests to backend — eliminates CORS entirely in dev
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true,
        secure: false,
      },
    },
  },
})
