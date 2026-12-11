// The six sample recipes use real hero photos from public/images/ (see Resources/photos/CREDITS.md).
import {existsSync, readFileSync} from 'node:fs'
import {join} from 'node:path'
import {describe, expect, it} from 'vitest'
import {recipes} from '../src/data/sample'

const publicDir = join(import.meta.dirname, '..', 'public')

/** Width and height from a JPEG's SOF marker. */
function jpegSize(buf: Buffer): {width: number; height: number; progressive: boolean} {
  expect(buf.readUInt16BE(0), 'JPEG signature').toBe(0xffd8)
  let i = 2
  while (i < buf.length) {
    const marker = buf.readUInt16BE(i)
    const len = buf.readUInt16BE(i + 2)
    if (marker >= 0xffc0 && marker <= 0xffcf && ![0xffc4, 0xffc8, 0xffcc].includes(marker)) {
      return {height: buf.readUInt16BE(i + 5), width: buf.readUInt16BE(i + 7), progressive: marker === 0xffc2}
    }
    i += 2 + len
  }
  throw new Error('No SOF marker found')
}

const heroes: Record<string, {file: string; credit: string}> = {
  'easy-homemade-bread': {file: 'easy-homemade-bread.jpg', credit: 'Jørgen Håland / Unsplash'},
  'protein-cottage-cheese-pancakes': {file: 'protein-cottage-cheese-pancakes.jpg', credit: 'Nicola Barts / Pexels'},
  'roasted-delicata-squash-pasta': {file: 'roasted-delicata-squash-pasta.jpg', credit: 'Sara Dubler / Unsplash'},
  'harvest-moon-kale-caesar-salad': {file: 'harvest-moon-kale-caesar-salad.jpg', credit: 'cookeat / Pexels'},
  'overnight-oats-berries': {file: 'overnight-oats-berries.jpg', credit: 'Livilla Latini / Pexels'},
  'lemon-herb-vinaigrette': {file: 'lemon-herb-vinaigrette.jpg', credit: 'Ron Lach / Pexels'},
}

describe('sample recipe hero photos', () => {
  it('covers all six sample recipes', () => {
    expect(recipes.map((r) => r.slug).sort()).toEqual(Object.keys(heroes).sort())
  })

  for (const [slug, expected] of Object.entries(heroes)) {
    describe(slug, () => {
      const hero = () => recipes.find((r) => r.slug === slug)!.heroImage

      it('points to an existing 1600×1067 progressive JPEG without EXIF', () => {
        expect(hero().src).toBe(`/images/${expected.file}`)
        const path = join(publicDir, hero().src!)
        expect(existsSync(path), path).toBe(true)
        const buf = readFileSync(path)
        const size = jpegSize(buf)
        expect([size.width, size.height]).toEqual([1600, 1067])
        expect([hero().width, hero().height]).toEqual([1600, 1067])
        expect(size.progressive).toBe(true)
        expect(buf.includes(Buffer.from('Exif\0\0')), 'EXIF stripped').toBe(false)
        expect(buf.length).toBeLessThan(400 * 1024)
      })

      it('has real alt text and a photo credit', () => {
        expect(hero().alt.trim().length).toBeGreaterThan(20)
        expect(hero().alt).not.toMatch(/placeholder/i)
        const c = hero().credit!
        expect(`${c.name} / ${c.site}`).toBe(expected.credit)
      })
    })
  }
})

describe('lemon herb vinaigrette hero', () => {
  it('describes the Ron Lach photo, not the old salad photo', () => {
    const alt = recipes.find((r) => r.slug === 'lemon-herb-vinaigrette')!.heroImage!.alt
    expect(alt).toMatch(/cruets/)
    expect(alt).toMatch(/lemon/)
    expect(alt).not.toMatch(/salad|avocado|seafood/i)
  })
})
