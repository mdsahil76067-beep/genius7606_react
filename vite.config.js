import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      // Allows clean imports: import X from '@/components/...'
      '@': path.resolve(__dirname, './src'),
    },
  },
  build: {
    // Split vendor chunks for better caching
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom'],
          'framer-motion': ['framer-motion'],
        },
      },
    },
    // Warn if any chunk exceeds 600kb
    chunkSizeWarningLimit: 600,
  },
  // Dev server proxy — mirrors Netlify redirects locally
  server: {
    proxy: {
      '/api/youtube': {
        target: 'http://localhost:8888',
        changeOrigin: true,
        rewrite: (path) => path.replace('/api/youtube', '/.netlify/functions/youtube'),
      },
    },
  },
});
