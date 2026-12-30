import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [
    react(),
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
