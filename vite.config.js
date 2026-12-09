import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/',
  server: {
    port: 5180,        // ganti angka ini kalau masih bentrok
    strictPort: true,  // kalau port kepakai, langsung error (gak diam-diam pindah port)
    open: true,        // otomatis buka browser
  },
  preview: {
    port: 5181,
  },
})
