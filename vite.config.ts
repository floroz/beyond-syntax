import { readFileSync } from 'node:fs'
import mdx from '@mdx-js/rollup'
import react from '@vitejs/plugin-react'
import remarkGfm from 'remark-gfm'
import { defineConfig } from 'vite'
import { journeyIndex, previewCode, readerEdition } from './journey-compiler.ts'

export default defineConfig(({ isPreview }) => ({
  appType: isPreview ? 'mpa' : 'spa',
  plugins: [
    journeyIndex(),
    {
      name: 'preview-404',
      configurePreviewServer(server) {
        const missing = readFileSync('dist/404.html')
        // After Vite resolves extensionless HTML routes, match Pages' error response.
        return () =>
          server.middlewares.use((request, response, next) => {
            if (request.url?.endsWith('.html')) return next()
            response.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' })
            response.end(missing)
          })
      },
    },
    {
      ...mdx({
        include: [
          '**/curriculum/journey/**/*.mdx',
          '**/curriculum/landing/*.mdx',
          '**/src/lessons/introductions/*.mdx',
        ],
        remarkPlugins: [remarkGfm, readerEdition],
        rehypePlugins: [previewCode],
      }),
      enforce: 'pre',
    },
    react(),
  ],
}))
