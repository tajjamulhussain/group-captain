// import MillionLint from '@million/lint'
import react from '@vitejs/plugin-react'
import path from 'path'
import { defineConfig } from 'vite'

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      // MillionLint.vite() - Temporarily disabled due to compatibility issues with Hono
    ],
    resolve: {
      alias: [
        {
          find: '@src/',
          replacement: path.resolve(process.cwd(), 'src') + '/',
        },
      ],
    },
    build: {
      outDir: 'dist',
      assetsDir: 'assets',
      manifest: true,
      emptyOutDir: true,
    },
    base: '/',
  }
})
