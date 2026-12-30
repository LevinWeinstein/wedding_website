import { paths } from './src/paths.js'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'static-page-entries',
      apply: 'build',
      enforce: 'post',
      generateBundle(_, bundle) {
        // Reuse Vite's finished HTML, including the hashed JS and CSS URLs.
        for (const path of Object.values(paths)) {
          if (path === '/') continue
          this.emitFile({
            type: 'asset',
            fileName: path.slice(1) + 'index.html',
            source: bundle['index.html'].source,
          })
        }
      },
    },
    {
      name: 'local-rsvp-preview',
      configureServer(server) {
        server.middlewares.use('/sample-guests', (req, res) => {
          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify([
            { Name: 'Alex Rivera', GroupID: 1 },
            { Name: 'Sam Rivera', GroupID: 1 }
          ]))
        })
      }
    }
  ],
  base: '/',
})
