import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' — сборка работает из любой папки (хостинг, поддиректория, локально)
export default defineConfig({
  base: './',
  plugins: [react()],
})
