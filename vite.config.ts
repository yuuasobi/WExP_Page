import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// react フォルダがアプリの入口。画像は、ルートの public/images から配信する
export default defineConfig({
  root: 'react',
  publicDir: '../public',
  plugins: [react()],
  build: { outDir: '../dist', emptyOutDir: true },
});
