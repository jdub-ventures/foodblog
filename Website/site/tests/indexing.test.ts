import {describe, expect, it} from 'vitest'
import {htaccess, indexingEnabled, robotsTxt} from '../src/lib/indexing'

const site = 'https://breakfastinthemorning.com'

describe('indexing setting', () => {
  it('is on only when SITE_INDEXING is exactly "true"', () => {
    expect(indexingEnabled('true')).toBe(true)
    for (const v of [undefined, '', 'false', 'TRUE', '1', 'yes', ' true']) expect(indexingEnabled(v), String(v)).toBe(false)
  })
})

describe('robots.txt', () => {
  it('allows crawling and omits the sitemap while indexing is off', () => {
    expect(robotsTxt(site, false)).toBe('User-agent: *\nAllow: /\n')
  })

  it('allows crawling and lists the sitemap while indexing is on', () => {
    expect(robotsTxt(site, true)).toBe(`User-agent: *\nAllow: /\n\nSitemap: ${site}/sitemap-index.xml\n`)
  })
})

describe('.htaccess', () => {
  it('sends X-Robots-Tag noindex while indexing is off', () => {
    const conf = htaccess(false)!
    expect(conf).toMatch(/<IfModule mod_headers\.c>\n\s+Header always set X-Robots-Tag "noindex, nofollow"\n<\/IfModule>/)
    expect(conf.split('\n').filter((l) => l.trim() && !l.startsWith('#'))).toHaveLength(3)
  })

  it('is not written while indexing is on', () => {
    expect(htaccess(true)).toBeNull()
  })
})
