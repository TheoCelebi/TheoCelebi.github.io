import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { staticRoutes } from './scripts/routes.js';

// Le site est servi à la racine de https://theocelebi.github.io
export default defineConfig({
  base: '/',
  plugins: [react(), tailwindcss(), staticRoutes()],
});
