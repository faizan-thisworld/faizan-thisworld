import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' lets the build work on GitHub Pages under /<repo-name>/
export default defineConfig({
  base: './',
  plugins: [react()],
  test: { include: ['src/**/*.test.js'] }, // worker tests run separately in /worker
})
