import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

/* Dev/preview: never let the browser cache /images, so replaced artwork
   (project stage renders, client photos, logo) shows up on a normal reload. */
function noCacheImages() {
  const middleware = (req, res, next) => {
    if (req.url && req.url.startsWith('/images/')) {
      res.setHeader('Cache-Control', 'no-store, max-age=0')
    }
    next()
  }
  return {
    name: 'no-cache-images',
    configureServer(server) {
      server.middlewares.use(middleware)
    },
    configurePreviewServer(server) {
      server.middlewares.use(middleware)
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), noCacheImages()],
  server: {
    host: true,
    port: 5173,
    allowedHosts: true,
  },
})
