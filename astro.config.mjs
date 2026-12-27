import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import keystatic from '@keystatic/astro';

// Keystatic Admin UI (/keystatic) dan API lokal (/api/keystatic) membutuhkan route prerender: false.
// Saat build statis untuk Cloudflare Workers Static Assets, integrasi Keystatic dilewati otomatis.
// Untuk mengaktifkan /keystatic di produksi (mode GitHub/Cloud), tambahkan adapter SSR
// seperti @astrojs/cloudflare dan aktifkan keystatic() tanpa kondisi isDev.
const isDev = process.argv.includes('dev');

export default defineConfig({
  site: 'https://sojilaundrysolo.my.id',
  output: 'static',
  integrations: [react(), sitemap(), ...(isDev ? [keystatic()] : [])],
  vite: {
    plugins: [tailwindcss()],
  },
});
