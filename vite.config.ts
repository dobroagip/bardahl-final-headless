import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    proxy: {
      // Когда в коде ты пишешь "/api", Vite перенаправит это на WordPress
      '/api': {
        target: 'https://gift-to-new.local',
        changeOrigin: true,
        secure: false, // Важно для локальных самоподписанных SSL сертификатов
        rewrite: (path) => path.replace(/^\/api/, '/wp-json/wp/v2'),
      },
      // Отдельный прокси для WooCommerce
      '/shop': {
        target: 'https://gift-to-new.local',
        changeOrigin: true,
        secure: false,
        rewrite: (path) => path.replace(/^\/shop/, '/wp-json/wc/v3'),
      }
    }
  }
});