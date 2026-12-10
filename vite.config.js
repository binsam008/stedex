import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  css: {
    // Prevent Vite from walking up to parent directories for stray postcss.config.js
    postcss: {
      plugins: [],
    },
  },
});
