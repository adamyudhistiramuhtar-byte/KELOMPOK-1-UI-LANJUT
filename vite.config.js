import { fileURLToPath, URL } from 'node:url'
import { defineConfig, loadEnv } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig(({ command, mode }) => {
  if (
    command === 'build' &&
    process.env.NETLIFY === 'true' &&
    process.env.CONTEXT === 'production'
  ) {
    const { VITE_API_BASE_URL } = loadEnv(mode, fileURLToPath(new URL('.', import.meta.url)))
    const url = URL.canParse(VITE_API_BASE_URL ?? '') ? new URL(VITE_API_BASE_URL) : null
    if (
      !url ||
      url.protocol !== 'https:' ||
      url.username ||
      url.password ||
      url.search ||
      url.hash
    ) {
      throw new Error('Netlify production requires a public HTTPS VITE_API_BASE_URL.')
    }
  }

  return {
    plugins: [vue()],
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
      },
    },
    test: {
      environment: 'jsdom',
      setupFiles: ['./tests/setup.js'],
      include: ['tests/**/*.test.js'],
    },
  }
})
