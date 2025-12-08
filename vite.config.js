// vite.config.js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Ganti 'nama-repo-kamu' dengan nama repository di GitHub
export default defineConfig({
  plugins: [react()],
  base: '/TugasKuliah_dasarReact/', 
})