import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// base './' membuat aset tetap terbaca di GitHub Pages (https://user.github.io/nama-repo/)
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
})
