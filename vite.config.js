import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  build: {
    target: 'es2022',
    sourcemap: false, // Do not ship large production source maps; source remains versioned in Git.
    rollupOptions: {
      input: {
        main: 'index.html',
        mandarin: 'mandarin.html',
        methodology: 'methodology.html',
        cantonese: 'cantonese.html',
      },
    },
  },
  server: {
    host: '127.0.0.1',
  },
});
