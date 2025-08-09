import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  base: '/Memory-game/',         // <— WICHTIG für GitHub Pages Unterpfad
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        name: 'Memory – Münster & Telgte',
        short_name: 'Memory',
        start_url: '/Memory-game/', // <— Start im richtigen Scope
        scope: '/Memory-game/',     // <— PWA-Scope setzen
        display: 'standalone',
        background_color: '#f8fafc',
        theme_color: '#10b981',
        icons: [
          { src: 'icons/icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png' }
        ]
      },
      workbox: {
        runtimeCaching: [
          {
            urlPattern: /^https:\/\/commons\.wikimedia\.org\/.*$/,
            handler: 'StaleWhileRevalidate',
            options: { cacheName: 'wikimedia-commons' }
          }
        ]
      }
    })
  ]
})