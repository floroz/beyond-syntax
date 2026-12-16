import mdx from '@mdx-js/rollup'
import react from '@vitejs/plugin-react'
import type { Root } from 'mdast'
import remarkGfm from 'remark-gfm'
import { visit } from 'unist-util-visit'
import { defineConfig } from 'vite'

function readerEdition() {
  return (tree: Root) => {
    tree.children = tree.children.filter(
      (node) => node.type !== 'mdxJsxFlowElement' || node.name !== 'Editorial',
    )
    // Keep an inline citation's words without publishing the private research path.
    visit(tree, 'link', (link, index, parent) => {
      if (parent && index !== undefined && /^(?:\.\.\/)+research\//.test(link.url)) {
        parent.children.splice(index, 1, ...link.children)
        return index
      }
    })
  }
}

export default defineConfig({
  plugins: [
    {
      ...mdx({
        include: '**/curriculum/journey/**/*.mdx',
        remarkPlugins: [remarkGfm, readerEdition],
      }),
      enforce: 'pre',
    },
    react(),
  ],
})
