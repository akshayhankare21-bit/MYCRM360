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
for (const marker of ['<!--lang-->', '<!--head-->', '<!--app-->']) {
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
      logo: `${SITE}/apple-touch-icon.png`,
      email: 'support@mycrm360.in',
      telephone: '+917218181914',
      areaServed: 'IN',
    },
  ],
}

const jsonLd = (data) => `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`

const breadcrumb = (route) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: route.homeLabel ?? 'Home', item: `${SITE}/` },
    { '@type': 'ListItem', position: 2, name: route.crumb, item: SITE + route.path },
  ],
})

/** The same page in another language. Both pages must list both addresses, or search engines ignore them. */
function languages(route) {
  if (!route.translation) return []
  const other = ROUTES.find((r) => r.path === route.translation)
  if (other?.translation !== route.path) throw new Error(`${route.path} and ${route.translation} must point to each other`)
  const pair = [route, other]
  const main = pair.find((r) => !r.lang)
  return [
    ...pair.map((r) => `<link rel="alternate" hreflang="${r.lang ?? 'en'}" href="${SITE}${r.path}" />`),
    `<link rel="alternate" hreflang="x-default" href="${SITE}${main.path}" />`,
  ]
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
    `<meta property="og:locale" content="${route.lang === 'mr' ? 'mr_IN' : 'en_IN'}" />`,
    `<meta property="og:image" content="${SITE}/og.png" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="MYCRM360.in, software for coaching institutes" />`,
    ...languages(route),
    route.path === '/' && jsonLd(organization),
    route.crumb && jsonLd(breadcrumb(route)),
  ].filter(Boolean).join('\n  ')
}

for (const route of ROUTES) {
  const body = render(route)
  // A page without its heading means rendering went wrong: stop, rather than publish an empty page again.
  if ((body.match(/<h1[\s>]/g) ?? []).length !== 1) throw new Error(`${route.path} must have exactly one <h1>`)
  const file = path.join(dist, route.path, 'index.html')
  await mkdir(path.dirname(file), { recursive: true })
  await writeFile(file, template.replace('<!--lang-->', route.lang ?? 'en').replace('<!--head-->', () => head(route)).replace('<!--app-->', () => body))
  console.log(`${route.path}  ${(body.length / 1024).toFixed(0)} kB`)
}

const urls = [...ROUTES.map((r) => r.path), ...LEGAL]
await writeFile(
  path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${SITE}${u}</loc></url>`).join('\n')}\n</urlset>\n`,
)
await rm(serverDir, { recursive: true })
