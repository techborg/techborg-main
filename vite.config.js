import { createServer, defineConfig } from 'vite'
import { createRequire } from 'node:module'
import { dirname, resolve } from 'node:path'
import react from '@vitejs/plugin-react'
import { metadata, origin, pages } from './src/data/pages.js'

function pageHtml(template, path) {
  const { title, headline, description, url, robots } = metadata(path)
  const escape = (value) =>
    value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;')
  const html = template.replace(
    '<!-- route-metadata -->',
    `<title>${escape(title)}</title>
    <link rel="canonical" href="${escape(url)}" />
    <meta name="robots" content="${robots}" />
    <meta name="description" content="${escape(description)}" />
    <meta property="og:title" content="${escape(headline)}" />
    <meta property="og:description" content="${escape(description)}" />
    <meta property="og:url" content="${escape(url)}" />`,
  )
  return path === '/' ? html : html.replace(/<!-- hero-preload:start -->[\s\S]*?<!-- hero-preload:end -->/, '')
}

// Pages serves /features/ai.html at /features/ai. Social crawlers receive
// specific metadata without needing to execute the React application.
const routeMetadata = {
  name: 'techborg-route-metadata',
  enforce: 'post',
  transformIndexHtml(html, context) {
    return context.server ? pageHtml(html, '/') : html
  },
  async generateBundle(_, bundle) {
    const index = bundle['index.html']
    const template = index.source.replace('<script type="module"', '<script data-cfasync="false" type="module"')
    const paths = Object.keys(pages)
    // Serve readable pages even if the browser cannot download the JS bundle.
    const server = await createServer({
      configFile: false,
      mode: 'production',
      resolve: {
        alias: {
          'react-router-dom': resolve(dirname(createRequire(import.meta.url).resolve('react-router-dom')), 'index.mjs'),
        },
      },
      esbuild: { jsx: 'automatic' },
      server: { middlewareMode: true, hmr: false, watch: null },
      optimizeDeps: { noDiscovery: true },
    })
    try {
      const { render } = await server.ssrLoadModule('/src/prerender.jsx')
      for (const path of paths) {
        const markup = render(path)
        const source = pageHtml(template, path).replace('<div id="root"></div>', () => `<div id="root">${markup}</div>`)
        if (path === '/') index.source = source
        else this.emitFile({ type: 'asset', fileName: `${path.slice(1)}.html`, source })
      }
    } finally {
      await server.close()
    }
    const urls = paths.map((path) => `  <url><loc>${origin}${path}</loc></url>`).join('\n')
    this.emitFile({
      type: 'asset',
      fileName: 'sitemap.xml',
      source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    })
  },
}

export default defineConfig({
  plugins: [react(), routeMetadata],
  server: {
    allowedHosts: ['techborg-main.onrender.com', 'techborg.in'],
  },
})
