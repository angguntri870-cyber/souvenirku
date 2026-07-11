// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import { passthroughImageService } from 'astro/config';

import mdx from '@astrojs/mdx';
import vercel from '@astrojs/vercel';

// https://astro.build/config
export default defineConfig({
  site: 'https://souvenirku-oji6.vercel.app',
  base: '/',
  trailingSlash: 'always',

  output: 'server',  // <-- Wajib ditambahkan agar Astro tahu ini butuh Server
  adapter: vercel(), // <-- Vercel diletakkan sebagai adapter, bukan integration

  build: {
    inlineStylesheets: 'always'
  },

  image: {
    service: passthroughImageService(),
    domains: ['i.pravatar.cc']
  },

  vite: {
    plugins: [tailwindcss()]
  },

  integrations: [mdx()] // <-- vercel() sudah dihapus dari sini
});