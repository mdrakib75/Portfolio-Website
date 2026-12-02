import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// For GitHub Pages, change base to '/your-repo-name/' (keep the slashes).
// For Vercel or a custom domain, leave it as '/'.
export default defineConfig({
  base: '/',
  plugins: [react(), tailwindcss()],
})
