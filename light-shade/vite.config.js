import react from '@vitejs/plugin-react'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react()],
  appType: 'mpa',
  build: {
    copyPublicDir: false,
    rolldownOptions: {
      input: ['index.html', 'mission/index.html', 'about/index.html'].map((page) =>
        fileURLToPath(new URL(page, import.meta.url)),
      ),
    },
  },
})
