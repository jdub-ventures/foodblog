// The one switch for search engine indexing. Set SITE_INDEXING=true where the
// build runs to let search engines index the site; anything else (or unset)
// keeps it out of search results. Read by the layout, robots.txt, and the
// build step that writes dist/.htaccess (see astro.config.mjs).

export const NOINDEX = 'noindex, nofollow'

export function indexingEnabled(value: string | undefined = process.env.SITE_INDEXING): boolean {
  return value === 'true'
}

// Crawling is always allowed: blocking it would stop search engines from
// seeing the noindex tag and header. The sitemap is only advertised once
// indexing is on.
export function robotsTxt(site: URL | string, indexing: boolean = indexingEnabled()): string {
  const lines = ['User-agent: *', 'Allow: /']
  if (indexing) lines.push('', `Sitemap: ${new URL('sitemap-index.xml', site).href}`)
  return lines.join('\n') + '\n'
}

// Apache (DreamHost) config for the build output. While indexing is off it
// sends X-Robots-Tag on every response, including images and robots.txt.
// Returns null when indexing is on: no .htaccess is written.
export function htaccess(indexing: boolean = indexingEnabled()): string | null {
  if (indexing) return null
  return [
    '# Generated at build time while SITE_INDEXING is off. Keeps the site out of search engines.',
    '<IfModule mod_headers.c>',
    `  Header always set X-Robots-Tag "${NOINDEX}"`,
    '</IfModule>',
    '',
  ].join('\n')
}
