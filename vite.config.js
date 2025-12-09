import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react({
      babel: {
        plugins: [['babel-plugin-react-compiler']],
      },
    }),
  ],
  // Pindahkan 'base' ke sini (sejajar dengan plugins, bukan di dalamnya)
  base: "/TugasKuliah_item_card_react/",
})