import { readFileSync } from 'node:fs'
import { createCanvas, GlobalFonts, loadImage } from '@napi-rs/canvas'
import { renderToStaticMarkup } from 'react-dom/server'
import { Illustration } from './Illustrations'
import type { Page } from './PageHead'

for (const name of ['newsreader', 'dm-sans']) {
  const file =
    'node_modules/@fontsource-variable/' + name + '/files/' + name + '-latin-wght-normal.woff2'
  if (!GlobalFonts.registerFromPath(file, name)) throw new Error('Cannot load ' + file)
}

const logo = readFileSync('public/mark.svg', 'utf8')
const handbook = readFileSync('public/handbook.svg', 'utf8')

export async function socialCard({ title, question, section }: Page) {
  const canvas = createCanvas(1200, 630)
  const ctx = canvas.getContext('2d')
  ctx.fillStyle = '#f9f8f3'
  ctx.fillRect(0, 0, canvas.width, canvas.height)
  ctx.drawImage(await loadImage(Buffer.from(logo)), 70, 59, 49, 49)
  ctx.fillStyle = '#191a26'
  ctx.font = 'bold 36px dm-sans'
  ctx.fillText('Beyond Syntax', 133, 95)

  const art = section ? renderToStaticMarkup(<Illustration section={section} />) : handbook
  const picture = await loadImage(Buffer.from(art))
  if (section) ctx.drawImage(picture, 760, 165, 380, 318)
  else ctx.drawImage(picture, 707, 156, 458, 324)

  function wrap(text: string, width: number) {
    const lines: string[] = []
    let line = ''
    for (const word of text.split(' ')) {
      const next = line ? line + ' ' + word : word
      if (ctx.measureText(next).width > width && line) {
        lines.push(line)
        line = word
      } else line = next
    }
    return [...lines, line]
  }

  const width = section ? 656 : 592
  let size = 86
  let lines: string[]
  for (;;) {
    ctx.font = '600 ' + size + 'px newsreader'
    lines = title.split(' · ').flatMap((part) => wrap(part, width))
    if (lines.length <= 3 && lines.every((line) => ctx.measureText(line).width <= width)) break
    if (size <= 44) throw new Error('Card title overflow: ' + title)
    size -= 2
  }
  const top = 366 - ((lines.length - 1) * size) / 2 - (question ? 58 : 0)
  lines.forEach((line, i) => ctx.fillText(line, 70, top + i * size))

  const rule = top + (lines.length - 1) * size + 27
  ctx.fillStyle = '#393edd'
  ctx.fillRect(72, rule, 106, 7)
  if (question) {
    ctx.fillStyle = '#45465a'
    ctx.font = '32px dm-sans'
    const caption = wrap(question, width)
    if (rule + 63 + (caption.length - 1) * 40 > 590) throw new Error('Card overflow: ' + title)
    caption.forEach((line, i) => ctx.fillText(line, 70, rule + 63 + i * 40))
  }
  return canvas.encode('png')
}
