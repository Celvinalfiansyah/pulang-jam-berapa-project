import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  server: {
    port: 3000,
    open: true
  },
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        talents: resolve(__dirname, 'talents.html'),
        detail: resolve(__dirname, 'talent-detail.html'),
        order: resolve(__dirname, 'order.html')
      }
    }
  }
});