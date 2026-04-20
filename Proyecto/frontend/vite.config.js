import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      injectRegister: 'auto',
      workbox: {
        globPatterns: ['**/*.{js,css,html,ico,png,svg}']
      },
      devOptions: {
        enabled: true
      },
      manifest: {
        name: 'Institutos PWA App',
        short_name: 'InstitutosPWA',
        description: 'Gestión de Instituciones (CRUD) Demo',
        theme_color: '#1e1e2f',
        background_color: '#121212',
        display: 'standalone',
        icons: [
          {
            src: 'https://vitejs.dev/logo.svg',
            sizes: '192x192',
            type: 'image/svg+xml'
          },
          {
            src: 'https://vitejs.dev/logo.svg',
            sizes: '512x512',
            type: 'image/svg+xml'
          }
        ]
      }
    })
  ]
})
