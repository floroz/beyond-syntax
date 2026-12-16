import mdx from '@mdx-js/rollup'
import react from '@vitejs/plugin-react'
import remarkGfm from 'remark-gfm'
import { defineConfig } from 'vite'
import { journeyIndex, readerEdition } from './journey-compiler.ts'

export default defineConfig({
  plugins: [
    journeyIndex(),
    {
      ...mdx({
        include: ['**/curriculum/journey/**/*.mdx', '**/src/lessons/introductions/*.mdx'],
        remarkPlugins: [remarkGfm, readerEdition],
      }),
      enforce: 'pre',
    },
    react(),
  ],
})
