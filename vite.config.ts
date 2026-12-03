import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';
import { defineConfig } from 'vite';

// GitHub Pages serves the app from a sub-path, Netlify from the root.
// Netlify sets BASE_PATH=/ in netlify.toml.
const base = process.env.BASE_PATH ?? '/aflevering-praktik-2026/';

export default defineConfig({
  base,
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      manifest: false, // public/manifest.json is the single source of truth
      includeAssets: ['favicon.png', 'modern.webp', 'icons/icon-192.png', 'icons/icon-512.png'],
      workbox: {
        globPatterns: ['**/*.{js,css,html,png,webp,svg,ico,json}'],
        runtimeCaching: [
          {
            // Wikipedia summaries, search and geosearch: fresh when online, cached when offline
            urlPattern: /^https:\/\/[a-z-]+\.wikipedia\.org\/(api|w\/api\.php)/,
            handler: 'NetworkFirst',
            options: {
              cacheName: 'wikipedia-api',
              expiration: { maxEntries: 200, maxAgeSeconds: 60 * 60 * 24 * 7 },
              cacheableResponse: { statuses: [0, 200] },
            },
          },
          {
            // Images from Wikipedia, Commons and Open Library covers
            urlPattern:
              /^https:\/\/(upload\.wikimedia\.org|covers\.openlibrary\.org|images\.metmuseum\.org)\//,
            handler: 'CacheFirst',
            options: {
              cacheName: 'media-images',
              expiration: { maxEntries: 300, maxAgeSeconds: 60 * 60 * 24 * 30 },
              cacheableResponse: { statuses: [0, 200] },
            },
          },
        ],
      },
      devOptions: { enabled: false },
    }),
  ],
});
