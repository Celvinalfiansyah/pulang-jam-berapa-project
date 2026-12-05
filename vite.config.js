import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        antarJemput: resolve(__dirname, 'antar-jemput.html')
      }
    }
  }
});