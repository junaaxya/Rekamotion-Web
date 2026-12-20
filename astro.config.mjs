// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// TODO: tambahkan site URL setelah domain RekaMotion Studio siap
export default defineConfig({
  output: 'static',
  vite: {
    plugins: [tailwindcss()],
  },
});
