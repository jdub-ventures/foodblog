// Photo credit links only render for http(s) URLs (see src/components/PhotoCredit.astro).
import {describe, expect, it} from 'vitest'
import {safeHttpUrl} from '../src/lib/url'

describe('safeHttpUrl', () => {
  it('keeps http and https URLs', () => {
    expect(safeHttpUrl('https://unsplash.com/@someone')).toBe('https://unsplash.com/@someone')
    expect(safeHttpUrl('HTTP://example.com')).toBe('HTTP://example.com')
  })

  it('rejects javascript:, data: and other non-http URLs', () => {
    for (const bad of ['javascript:alert(1)', ' JavaScript:alert(1)', 'data:text/html,<script>alert(1)</script>', 'vbscript:x', '//evil.example', '/local', 'ftp://x']) {
      expect(safeHttpUrl(bad), bad).toBeUndefined()
    }
  })

  it('handles missing values', () => {
    expect(safeHttpUrl(undefined)).toBeUndefined()
    expect(safeHttpUrl(null)).toBeUndefined()
    expect(safeHttpUrl('')).toBeUndefined()
  })
})
