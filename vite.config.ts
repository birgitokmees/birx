import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

/** GitHub project page: https://<user>.github.io/birx/ */
const repoBase = process.env.GITHUB_PAGES === 'true' ? '/birx/' : '/'

export default defineConfig({
  base: repoBase,
  plugins: [react(), tailwindcss()],
})
