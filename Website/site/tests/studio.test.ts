import {readFileSync} from 'node:fs'
import {join} from 'node:path'
import {describe, expect, it} from 'vitest'
import {settings} from '../src/data/sample'

describe('Studio defaults', () => {
  it('uses the site tagline as the default tagline in Site settings', () => {
    const schema = readFileSync(join(import.meta.dirname, '..', '..', 'studio', 'schemaTypes', 'siteSettings.ts'), 'utf8')
    const field = schema.split('\n').find((line) => line.includes("name: 'tagline'"))
    expect(field, 'tagline field in siteSettings.ts').toBeDefined()
    const initial = field!.match(/initialValue:\s*'([^']*)'/)?.[1]
    expect(initial).toBe(settings.tagline)
  })
})
