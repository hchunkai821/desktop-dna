import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  // Relative paths so the build works on GitHub Pages under /<repo>/
  base: './',
  plugins: [react(), tailwindcss()],
});
