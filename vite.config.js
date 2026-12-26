import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // Use '/' because this project will be published at a custom domain.
  base: '/Home-page/',
})
