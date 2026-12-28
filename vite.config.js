import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Matches GitHub Pages path: https://sanjanagup004.github.io/Anurag.edition/
  base: '/Anurag.edition/',
  build: {
    target: 'es2018',
    cssMinify: true,
  },
});