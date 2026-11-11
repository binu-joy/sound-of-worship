import { defineConfig } from 'vite';

// Keep internal uploads out of Vite's file-serving routes as well as the build.
export default defineConfig({
  // Relative assets also work under a GitHub Pages repository subpath.
  base: './',
  server: {
    fs: {
      deny: [
        '.env', '.env.*', '*.{crt,pem}', '**/.git/**',
        '**/file-dump/**', '**/reference-materials/**',
      ],
    },
  },
});
