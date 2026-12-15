import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

const backendTarget = process.env.VITE_BACKEND_URL || 'http://localhost:9000'

const proxyPaths = ['/getEmpList', '/getEmp', '/createEmp', '/updateEmp', '/delEmp']

const proxy = Object.fromEntries(
  proxyPaths.map((path) => [
    path,
    {
      target: backendTarget,
      changeOrigin: true,
      configure: (proxyServer) => {
        proxyServer.on('proxyReq', (proxyReq) => {
          // Strip browser Origin header on same-origin proxied calls so Spring Boot
          // does not misclassify POST/PUT/DELETE requests as cross-origin.
          proxyReq.removeHeader('origin')
        })
      },
    },
  ]),
)

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy,
  },
  preview: {
    port: 4173,
    proxy,
  },
})
