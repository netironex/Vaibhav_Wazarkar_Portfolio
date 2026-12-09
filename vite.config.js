import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/Vaibhav_Wazarkar_Portfolio/',
  plugins: [react()],
  server: {
    port: 5173,
    open: true
  },
  css: {
    postcss: './postcss.config.cjs'
  }
})
