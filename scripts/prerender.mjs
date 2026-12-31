// Writes every page to dist/ with its full text and its own title, so search engines and link previews can read it
// without running any script. Runs after both Vite builds (see "build" in package.json).
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(root, 'dist')
const serverDir = path.join(root, 'dist-server')
const { ROUTES, SITE, render } = await import(pathToFileURL(path.join(serverDir, 'entry-server.js')))

const LEGAL = ['/privacy-policy', '/terms-and-conditions', '/refund-cancellation-policy']
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;')

const template = await readFile(path.join(dist, 'index.html'), 'utf8')
for (const marker of ['<!--head-->', '<!--app-->']) {
  if (template.split(marker).length !== 2) throw new Error(`index.html must contain ${marker} exactly once`)
}

const organization = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'WebSite', name: 'MYCRM360.in', alternateName: ['MyCRM360', 'My CRM 360'], url: `${SITE}/` },
    {
      '@type': 'Organization',
      name: 'MYCRM360.in',
      url: `${SITE}/`,
      logo: `${SITE}/favicon.svg`,
      email: 'support@mycrm360.in',
      telephone: '+917218181914',
      areaServed: 'IN',
    },
  ],
}

function head(route) {
  const url = SITE + route.path
  return [
    `<title>${esc(route.title)}</title>`,
    `<meta name="description" content="${esc(route.description)}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="MYCRM360.in" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:title" content="${esc(route.title)}" />`,
    `<meta property="og:description" content="${esc(route.description)}" />`,
    route.path === '/' && `<script type="application/ld+json">${JSON.stringify(organization).replace(/</g, '\\u003c')}</script>`,
  ].filter(Boolean).join('\n  ')
}

for (const route of ROUTES) {
  const body = render(route)
  // A page without its heading means rendering went wrong: stop, rather than publish an empty page again.
  if ((body.match(/<h1[\s>]/g) ?? []).length !== 1) throw new Error(`${route.path} must have exactly one <h1>`)
  const file = path.join(dist, route.path, 'index.html')
  await mkdir(path.dirname(file), { recursive: true })
  await writeFile(file, template.replace('<!--head-->', () => head(route)).replace('<!--app-->', () => body))
  console.log(`${route.path}  ${(body.length / 1024).toFixed(0)} kB`)
}

const urls = [...ROUTES.map((r) => r.path), ...LEGAL]
await writeFile(
  path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${SITE}${u}</loc></url>`).join('\n')}\n</urlset>\n`,
)
await rm(serverDir, { recursive: true })
