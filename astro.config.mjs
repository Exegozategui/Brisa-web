import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://brisamacaganan.com',
  integrations: [],
  // Agregar esta configuración:
  vite: {
    css: {
      devSourcemap: true
    }
  }
});