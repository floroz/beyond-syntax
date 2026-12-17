import { existsSync } from 'node:fs'
import { readFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { createProcessor } from '@mdx-js/mdx'
import type { Root } from 'mdast'
import { toString } from 'mdast-util-to-string'
import rehypeHighlight from 'rehype-highlight'
import remarkGfm from 'remark-gfm'
import { SKIP, visit } from 'unist-util-visit'
import type { Plugin } from 'vite'
import type { LessonOutline } from './src/journey/catalog'

function prepareLesson(tree: Root, slug: string): LessonOutline {
  const lesson: LessonOutline = { slug, title: '', chapters: [], exercises: [], illustrations: [] }
  const ids = new Set<string>()

  visit(tree, (node, index, parent) => {
    if (node.type === 'mdxJsxFlowElement' || node.type === 'mdxJsxTextElement') {
      if (node.name === 'Editorial' && parent && index !== undefined) {
        parent.children.splice(index, 1)
        return [SKIP, index]
      }
      if (node.name === 'Exercise' || node.name === 'Illustration') {
        const attribute = (name: string) => {
          const attr = node.attributes.find((a) => a.type === 'mdxJsxAttribute' && a.name === name)
          if (
            attr?.type !== 'mdxJsxAttribute' ||
            typeof attr.value !== 'string' ||
            !attr.value.trim()
          ) {
            throw new Error(`${slug} needs a literal ${node.name} ${name}`)
          }
          return attr.value
        }
        const id = attribute('id')
        const anchor = node.name.toLowerCase() + '-' + id
        if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(id) || ids.has(anchor))
          throw new Error(`${slug} has an invalid or duplicate ${node.name} id: ${id}`)
        ids.add(anchor)
        if (node.name === 'Exercise') lesson.exercises.push({ id, title: attribute('title') })
        else lesson.illustrations.push(id)
      }
    }

    // Keep an inline citation's words without publishing the private research path.
    if (
      node.type === 'link' &&
      parent &&
      index !== undefined &&
      /^(?:\.\.\/)+research\//.test(node.url)
    ) {
      parent.children.splice(index, 1, ...node.children)
      return [SKIP, index]
    }

    if (node.type !== 'heading' || node.depth > 3) return
    const title = toString(node)
    if (node.depth === 1) {
      lesson.title = title
      return
    }

    const base =
      title
        .toLowerCase()
        .replace(/['’]/g, '')
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '') || 'section'
    let id = base
    for (let n = 2; ids.has(id); n++) id = `${base}-${n}`
    ids.add(id)
    node.data = { ...node.data, hProperties: { id, tabIndex: -1 } }

    const { chapters } = lesson
    if (node.depth === 2) {
      chapters.push({ id, title, number: String(chapters.length + 1), children: [] })
    } else {
      const chapter = chapters.at(-1)
      if (!chapter) throw new Error(`${slug} has a subsection before its first chapter`)
      chapter.children.push({
        id,
        title,
        number: `${chapter.number}.${chapter.children.length + 1}`,
      })
    }
  })
  return lesson
}

export function readerEdition() {
  return (tree: Root, file: { path: string }) => {
    prepareLesson(tree, file.path)
  }
}

const languageNames: Record<string, string> = {
  ts: 'TypeScript',
  typescript: 'TypeScript',
  js: 'JavaScript',
  javascript: 'JavaScript',
  json: 'JSON',
  python: 'Python',
  go: 'Go',
  sql: 'SQL',
}

// The same MDX pipeline compiles published introductions. Only previews get code figures.
export function previewCode(): ReturnType<typeof rehypeHighlight> {
  const highlight = rehypeHighlight({ detect: false, plainText: ['text'] })
  return (tree, file) => {
    if (!file.path.includes('/curriculum/journey/')) return
    highlight(tree, file)
    visit(tree, 'element', (node, index, parent) => {
      if (node.tagName !== 'pre' || index === undefined || !parent) return
      const code = node.children[0]
      if (code?.type !== 'element' || code.tagName !== 'code') return
      const classes = code.properties.className
      if (!Array.isArray(classes) || !classes.includes('hljs')) return
      const language = classes.find((name) => String(name).startsWith('language-'))
      const tag = String(language).slice('language-'.length)
      parent.children[index] = {
        type: 'element',
        tagName: 'figure',
        properties: { className: ['journey-code'] },
        children: [
          {
            type: 'element',
            tagName: 'figcaption',
            properties: {},
            children: [{ type: 'text', value: languageNames[tag] ?? tag }],
          },
          node,
        ],
      }
      return SKIP
    })
  }
}

function readingOrder(source: string) {
  const tree = createProcessor({ format: 'md' }).parse(source)
  const groups: {
    slug: string
    title: string
    summary?: string
    entries: { slug: string; question?: string }[]
  }[] = []
  let section = ''
  for (const node of tree.children) {
    if (node.type === 'heading' && node.depth === 2) {
      section = toString(node)
    } else if (node.type === 'heading' && node.depth === 3) {
      const link = node.children.find((child) => child.type === 'link')
      if (link?.url.endsWith('/README.md')) {
        groups.push({ slug: dirname(link.url), title: toString(link), entries: [] })
      }
    } else if (groups.length && (node.type === 'list' || node.type === 'paragraph')) {
      const group = groups.at(-1)!
      visit(node, 'link', (link, index, parent) => {
        // The text after each index link is the reader-facing summary or question.
        const caption = toString(parent?.children.slice((index ?? 0) + 1))
          .replace(/^\s*·\s*/, '')
          .trim()
        if (link.url === group.slug + '/introduction.mdx') {
          group.summary = caption
        } else if (/^[\w-]+(?:\/[\w-]+)?\/lesson\.mdx$/.test(link.url)) {
          const slug = dirname(link.url)
          if (node.type === 'list') group.entries.push({ slug, question: caption })
          else groups.push({ slug, title: section, entries: [{ slug, question: toString(link) }] })
        }
      })
    }
  }
  return groups
}

// Parse only the outline here. Vite compiles each essay into its own lazy chunk.
export function journeyIndex(): Plugin {
  const parser = createProcessor({ remarkPlugins: [remarkGfm] })
  return {
    name: 'journey-index',
    async transform(source, id) {
      if (!id.endsWith('/curriculum/journey/README.md?journey')) return
      const groups = readingOrder(source)
      const sequence = await Promise.all(
        groups.map(async ({ slug, title, summary, entries }) => {
          const outlines = (filename: string) =>
            Promise.all(
              entries.map(async ({ slug: lessonSlug, question }) => {
                const path = join(dirname(id), lessonSlug, filename)
                this.addWatchFile(path)
                const tree = parser.parse({ path, value: await readFile(path, 'utf8') })
                const lesson = prepareLesson(tree, lessonSlug)
                if (!lesson.title) throw new Error(`Missing lesson title in ${path}`)
                return { ...lesson, question }
              }),
            )
          // Compare a discipline from its introduction, or a standalone essay from its own archive.
          const archived = join(dirname(id), slug, 'original.mdx')
          const lessons = await outlines('lesson.mdx')
          const original = existsSync(archived) ? await outlines('original.mdx') : undefined
          return { slug, title, summary, lessons, original }
        }),
      )
      return `export default ${JSON.stringify(sequence)}`
    },
  }
}
