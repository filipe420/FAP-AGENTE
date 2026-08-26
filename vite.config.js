import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/',
  esbuild: {
    target: 'chrome80',
  },
  build: {
    target: 'chrome80',
  },
  // Garante que o BROWSERSLIST env é ignorado pelo processo de build
  define: {
    'process.env.BROWSERSLIST': JSON.stringify('last 2 Chrome versions'),
  },
})
