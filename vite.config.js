import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from 'tailwindcss'
import autoprefixer from 'autoprefixer'

// This file tells Vite (our build tool) how to set up our React app
export default defineConfig({
  plugins: [react()],
  css: {
    postcss: {
      plugins: [
        tailwindcss,
        autoprefixer,
      ],
    },
  },
  build: {
    // Optimize chunk splitting for better performance
    rollupOptions: {
      output: {
        manualChunks: {
          // Separate vendor chunks for better caching
          'react-vendor': ['react', 'react-dom', 'react-router-dom'],
          'redux-vendor': ['react-redux', '@reduxjs/toolkit'],
          'chart-vendor': ['recharts'],
          'ui-vendor': ['react-toastify'],
        },
      },
    },
    // Increase chunk size warning limit (optional, but our chunks will be smaller now)
    chunkSizeWarningLimit: 600,
  },
})
