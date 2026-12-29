import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const staticHtmlRewrites = {
  '/branding': '/branding.html',
  '/branding/': '/branding.html',
  '/promos-burgers': '/promos-burgers.html',
  '/promos-burgers/': '/promos-burgers.html',
  '/promos': '/promos-burgers.html',
  '/promos/': '/promos-burgers.html',
}

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'bois-static-html-rewrites',
      configureServer(server) {
        server.middlewares.use((req, _res, next) => {
          if (req.url) {
            const [pathname, search] = req.url.split('?')
            const target = staticHtmlRewrites[pathname]
            if (target) {
              req.url = search ? `${target}?${search}` : target
            }
          }
          next()
        })
      },
    },
  ],
})
