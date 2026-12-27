import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { fetchGitHubPins } from './server/githubPins.js'

function githubPinsPlugin() {
  const install = (server) => {
    server.middlewares.use(async (req, res, next) => {
      const pathname = req.url?.split('?')[0]
      if (pathname !== '/ArnoldPortfolio/api/github-pins' && pathname !== '/api/github-pins') {
        return next()
      }
      res.setHeader('Content-Type', 'application/json; charset=utf-8')
      res.setHeader('Cache-Control', 'no-store')
      if (req.method !== 'GET') {
        res.statusCode = 405
        return res.end(JSON.stringify({ error: 'Method not allowed.' }))
      }
      try {
        return res.end(JSON.stringify(await fetchGitHubPins()))
      } catch (error) {
        res.statusCode = 502
        return res.end(JSON.stringify({ error: error.message }))
      }
    })
  }
  return { name: 'github-profile-pins', configureServer: install, configurePreviewServer: install }
}

export default defineConfig({
  plugins: [githubPinsPlugin(), react(), tailwindcss()],
  base: '/ArnoldPortfolio/',
  build: {
    chunkSizeWarningLimit: 900,
  },
})
