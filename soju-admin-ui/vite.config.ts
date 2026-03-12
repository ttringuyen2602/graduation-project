import path from 'path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'
import tailwindcss from '@tailwindcss/vite'
import { tanstackRouter } from '@tanstack/router-plugin/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    tanstackRouter({
      target: 'react',
      autoCodeSplitting: true,
    }),
    react(),
    tailwindcss(),
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    host: '0.0.0.0',
    port: 5100,
    proxy: {
      '/soju-admin-service/image': {
        target: 'http://14.187.105.193:4444',
        changeOrigin: true,
      },
      '/soju-admin-service': {
        target: 'http://localhost:4444',
        changeOrigin: true,
        ws: true,
        configure: proxy => {
          proxy.on('proxyReq', (proxyReq, req) => {
            const ip = req.socket.remoteAddress ?? '';
            proxyReq.setHeader('X-Forwarded-For', ip);
          })
        },
      },
    },
  },
})
