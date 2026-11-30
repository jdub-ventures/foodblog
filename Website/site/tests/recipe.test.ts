import {describe, expect, it} from 'vitest'
import {formatMinutes, formatQuantity, ingredientLine, isoDuration, recipeJsonLd, scaledAmount, totalMinutes} from '../src/lib/recipe'
import {soup} from '../src/data/sample'

describe('ingredient scaling', () => {
  it('formats common fractions', () => {
    expect(formatQuantity(0.5)).toBe('½')
    expect(formatQuantity(1.5)).toBe('1½')
    expect(formatQuantity(1 / 3)).toBe('⅓')
    expect(formatQuantity(0.75)).toBe('¾')
    expect(formatQuantity(2)).toBe('2')
  })

  it('falls back to decimals for odd amounts', () => {
    expect(formatQuantity(2.4)).toBe('2.4')
    expect(formatQuantity(1.17)).toBe('1.17')
  })

  it('scales by 1x, 2x and 3x', () => {
    const ing = {quantity: 0.5}
    expect(scaledAmount(ing, 1)).toBe('½')
    expect(scaledAmount(ing, 2)).toBe('1')
    expect(scaledAmount(ing, 3)).toBe('1½')
    expect(scaledAmount({quantity: 1 / 3}, 3)).toBe('1')
  })

  it('scales ranges', () => {
    expect(scaledAmount({quantity: 1, quantityMax: 2}, 2)).toBe('2–4')
  })

  it('leaves "to taste" ingredients without an amount', () => {
    expect(scaledAmount({}, 3)).toBe('')
    expect(ingredientLine({name: 'salt', note: 'to taste'}, 2)).toBe('salt, to taste')
  })

  it('builds full ingredient lines', () => {
    expect(ingredientLine({quantity: 1.5, unit: 'cups', name: 'white beans'}, 2)).toBe('3 cups white beans')
  })
})

describe('times', () => {
  it('uses total when given, otherwise prep + cook', () => {
    expect(totalMinutes({prepMinutes: 10, cookMinutes: 20})).toBe(30)
    expect(totalMinutes({prepMinutes: 10, cookMinutes: 20, totalMinutes: 90})).toBe(90)
    expect(totalMinutes({})).toBeUndefined()
  })

  it('formats durations for people and for Schema.org', () => {
    expect(formatMinutes(95)).toBe('1 hr 35 min')
    expect(formatMinutes(60)).toBe('1 hr')
    expect(formatMinutes(15)).toBe('15 min')
    expect(isoDuration(95)).toBe('PT1H35M')
    expect(isoDuration(60)).toBe('PT1H')
  })
})

describe('Recipe JSON-LD', () => {
  const ld = recipeJsonLd(soup, {url: 'https://example.com/recipes/x/', imageUrls: ['https://example.com/a.jpg'], siteName: 'Test'}) as any

  it('has the required Schema.org fields', () => {
    expect(ld['@type']).toBe('Recipe')
    expect(ld.name).toBe(soup.title)
    expect(ld.image).toHaveLength(1)
    expect(ld.prepTime).toBe('PT15M')
    expect(ld.totalTime).toBe('PT1H5M')
    expect(ld.recipeIngredient).toContain('2 lb ripe tomatoes, halved')
    expect(ld.recipeInstructions[0]).toMatchObject({'@type': 'HowToStep', position: 1})
    expect(ld.suitableForDiet).toEqual(['https://schema.org/VegetarianDiet'])
  })

  it('omits nutrition unless a calculation method is recorded', () => {
    expect(ld.nutrition).toBeUndefined()
    const noSource = recipeJsonLd({...soup, nutrition: {calories: 300}}, {url: 'u', imageUrls: [], siteName: 's'}) as any
    expect(noSource.nutrition).toBeUndefined()
    const withSource = recipeJsonLd({...soup, nutrition: {calories: 300, source: 'USDA'}}, {url: 'u', imageUrls: [], siteName: 's'}) as any
    expect(withSource.nutrition.calories).toBe('300 calories')
  })
})
