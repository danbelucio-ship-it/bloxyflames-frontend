import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    host: true,
    allowedHosts: [
      'localhost',
      // 👇 paste your own Replit domain here:
      '10260df5-7539-4f71-84d6-1f805f3fd7de-00-1qi19k87v6b47.worf.replit.dev'
    ]
  }
})
