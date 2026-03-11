import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // 如果你部署到 GitHub Pages 的子路径下（例如 https://your-username.github.io/repo-name/），
  // 请将 base 设置为 '/repo-name/'
  // base: '/design-patterns-gallery/',
})
