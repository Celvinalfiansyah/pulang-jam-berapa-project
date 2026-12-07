import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        antarJemput: resolve(__dirname, 'antar-jemput.html'),
        konser: resolve(__dirname, 'konser.html'),
        layanan: resolve(__dirname, 'layanan.html'),
        panduan: resolve(__dirname, 'panduan.html'),
        talents: resolve(__dirname, 'talents.html'),
        talentDetail: resolve(__dirname, 'talent-detail.html'),
        tentang: resolve(__dirname, 'tentang.html')
      }
    }
  }
});