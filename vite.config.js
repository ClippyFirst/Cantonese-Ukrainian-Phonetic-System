import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  build: {
    target: 'es2022',
    sourcemap: false, // Do not ship large production source maps; source remains versioned in Git.
    rollupOptions: {
      input: {
        main: 'index.html',
        cantonese: 'cantonese.html',
        cantoneseMethodology: 'cantonese-methodology.html',
        cantoneseGuide: 'cantonese-guide.html',
      },
    },
  },
  server: {
    host: '127.0.0.1',
  },
});
