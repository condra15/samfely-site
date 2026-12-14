// Build-time prerender: writes each route's HTML into dist/ so crawlers and
// link previews see the page text, not an empty <div id="root">.
// Runs after `vite build` (client) and `vite build --ssr` (server bundle).
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(root, 'dist')
const serverDir = path.join(root, 'dist-server')

const { render, ROUTE_META, PRERENDER_ROUTES } = await import(pathToFileURL(path.join(serverDir, 'entry-server.js')).href)
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf-8')

const escapeAttr = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
const escapeText = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;')

for (const url of PRERENDER_ROUTES) {
  const meta = ROUTE_META[url]
  const pageUrl = `https://samfely.org${url === '/' ? '' : url}`
  const appHtml = render(url)
  if (!appHtml.trim()) throw new Error(`Prerender of ${url} produced no HTML`)

  const html = template
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeText(meta.title)}</title>`)
    .replace(/(<meta name="description" content=")[^"]*(")/, `$1${escapeAttr(meta.description)}$2`)
    .replace(/(<meta property="og:title" content=")[^"]*(")/, `$1${escapeAttr(meta.title)}$2`)
    .replace(/(<meta property="og:description" content=")[^"]*(")/, `$1${escapeAttr(meta.description)}$2`)
    .replace(/(<meta property="og:url" content=")[^"]*(")/, `$1${pageUrl}$2`)
    .replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${pageUrl}$2`)
    .replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`)

  const outFile = url === '/' ? path.join(dist, 'index.html') : path.join(dist, `${url.slice(1)}.html`)
  fs.mkdirSync(path.dirname(outFile), { recursive: true })
  fs.writeFileSync(outFile, html)
  console.log(`prerendered ${url} -> ${path.relative(root, outFile)} (${appHtml.length} chars)`)
}

fs.rmSync(serverDir, { recursive: true, force: true })
