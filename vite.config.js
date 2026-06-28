import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'node:path'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  build: {
    chunkSizeWarningLimit: 1000,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes('node_modules')) return
          if (id.includes('react-konva') || id.includes('/konva/')) return 'konva-vendor'
          if (id.includes('framer-motion')) return 'motion-vendor'
          if (id.includes('@radix-ui')) return 'radix-vendor'
          if (id.includes('react-router') || id.includes('/react-dom/') || /\/react\//.test(id)) return 'react-vendor'
        },
      },
    },
  },
})
