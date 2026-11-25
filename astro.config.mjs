import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://afterentropy.win',
  output: 'static',
  build: {
    format: 'directory',
  },
});
