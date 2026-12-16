import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const apiKey = env.SAMSAT_API_KEY
  const apiTarget = env.SAMSAT_API_URL || 'https://bapenda.riau.go.id/api'
  const target = new URL(apiTarget).origin

  const proxy = {
    '/api': {
      target,
      changeOrigin: true,
      secure: false,
      configure(proxyServer) {
        proxyServer.on('proxyReq', (proxyRequest) => {
          if (apiKey) {
            const separator = proxyRequest.path.includes('?') ? '&' : '?'
            proxyRequest.path += `${separator}api_key=${encodeURIComponent(apiKey)}`
          }
        })
      },
    },
  }

  return {
    plugins: [react(), tailwindcss()],
    server: { proxy },
    preview: { proxy },
  }
})
