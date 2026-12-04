import type {Ingredient, Recipe, RecipeSource, RecipeSummary} from './types'

/** "Karen Tedesco, Familystyle Food" from whichever parts are filled in. */
export function sourceLabel(src?: RecipeSource): string {
  if (!src) return ''
  return [src.author, src.name].filter(Boolean).join(', ')
}

// Common kitchen fractions, matched within a small tolerance.
const FRACTIONS: [number, string][] = [
  [1 / 8, '⅛'],
  [1 / 4, '¼'],
  [1 / 3, '⅓'],
  [3 / 8, '⅜'],
  [1 / 2, '½'],
  [5 / 8, '⅝'],
  [2 / 3, '⅔'],
  [3 / 4, '¾'],
  [7 / 8, '⅞'],
]

/** Format a quantity the way a cook would write it: 1.5 → "1½", 0.333 → "⅓", 2.4 → "2.4". */
export function formatQuantity(value: number): string {
  if (!Number.isFinite(value) || value <= 0) return ''
  const whole = Math.floor(value + 1e-9)
  const rest = value - whole
  if (rest < 0.02) return String(whole)
  if (rest > 0.98) return String(whole + 1)
  const match = FRACTIONS.find(([f]) => Math.abs(rest - f) < 0.02)
  if (match) return whole ? `${whole}${match[1]}` : match[1]
  // Anything else: up to 2 decimals, no trailing zeros.
  return String(Math.round(value * 100) / 100)
}

/** Scale and format an ingredient's amount. Returns "" when there's no quantity ("to taste"). */
export function scaledAmount(ing: Pick<Ingredient, 'quantity' | 'quantityMax'>, factor: number): string {
  if (ing.quantity == null) return ''
  const low = formatQuantity(ing.quantity * factor)
  if (ing.quantityMax == null) return low
  return `${low}–${formatQuantity(ing.quantityMax * factor)}`
}

export function totalMinutes(r: Pick<RecipeSummary, 'prepMinutes' | 'cookMinutes' | 'totalMinutes'>): number | undefined {
  if (r.totalMinutes) return r.totalMinutes
  const sum = (r.prepMinutes ?? 0) + (r.cookMinutes ?? 0)
  return sum || undefined
}

/** 95 → "1 hr 35 min" */
export function formatMinutes(min?: number): string {
  if (!min) return ''
  const h = Math.floor(min / 60)
  const m = min % 60
  if (!h) return `${m} min`
  return m ? `${h} hr ${m} min` : `${h} hr`
}

/** 95 → "PT1H35M" (ISO 8601 duration for Schema.org). */
export function isoDuration(min?: number): string | undefined {
  if (!min) return undefined
  const h = Math.floor(min / 60)
  const m = min % 60
  return `PT${h ? `${h}H` : ''}${m ? `${m}M` : ''}`
}

export function ingredientLine(ing: Ingredient, factor = 1): string {
  return [scaledAmount(ing, factor), ing.unit, ing.name].filter(Boolean).join(' ') + (ing.note ? `, ${ing.note}` : '')
}

const DIETARY_LABELS: Record<string, string> = {
  vegetarian: 'Vegetarian',
  vegan: 'Vegan',
  'gluten-free': 'Gluten-free',
  'dairy-free': 'Dairy-free',
  'nut-free': 'Nut-free',
  'egg-free': 'Egg-free',
  'low-carb': 'Low-carb',
}

const SCHEMA_DIETS: Record<string, string> = {
  vegetarian: 'https://schema.org/VegetarianDiet',
  vegan: 'https://schema.org/VeganDiet',
  'gluten-free': 'https://schema.org/GlutenFreeDiet',
  'low-carb': 'https://schema.org/LowCalorieDiet',
}

export const dietaryLabel = (v: string) => DIETARY_LABELS[v] ?? v
export const titleCase = (v: string) => v.charAt(0).toUpperCase() + v.slice(1)

/** Schema.org Recipe JSON-LD. Nutrition is only included when a calculation method is recorded. */
export function recipeJsonLd(r: Recipe, opts: {url: string; imageUrls: string[]; siteName: string}) {
  const total = totalMinutes(r)
  const n = r.nutrition
  const nutrition =
    n?.source && Object.entries(n).some(([k, v]) => k !== 'source' && typeof v === 'number')
      ? {
          '@type': 'NutritionInformation',
          ...(n.calories != null && {calories: `${n.calories} calories`}),
          ...(n.protein != null && {proteinContent: `${n.protein} g`}),
          ...(n.fat != null && {fatContent: `${n.fat} g`}),
          ...(n.carbohydrates != null && {carbohydrateContent: `${n.carbohydrates} g`}),
          ...(n.fiber != null && {fiberContent: `${n.fiber} g`}),
          ...(n.sugar != null && {sugarContent: `${n.sugar} g`}),
          ...(n.sodium != null && {sodiumContent: `${n.sodium} mg`}),
          ...(n.servingSize && {servingSize: n.servingSize}),
        }
      : undefined

  const diets = (r.dietary ?? []).map((d) => SCHEMA_DIETS[d]).filter(Boolean)

  return {
    '@context': 'https://schema.org',
    '@type': 'Recipe',
    name: r.title,
    description: r.description,
    image: opts.imageUrls,
    author: {'@type': 'Person', name: r.author.name},
    publisher: {'@type': 'Organization', name: opts.siteName},
    ...(r.publishedAt && {datePublished: r.publishedAt}),
    ...(r.updatedAt && {dateModified: r.updatedAt}),
    mainEntityOfPage: opts.url,
    ...(r.source?.url && {isBasedOn: r.source.url}),
    ...(isoDuration(r.prepMinutes) && {prepTime: isoDuration(r.prepMinutes)}),
    ...(isoDuration(r.cookMinutes) && {cookTime: isoDuration(r.cookMinutes)}),
    ...(isoDuration(total) && {totalTime: isoDuration(total)}),
    recipeYield: r.yield ? [String(r.servings), r.yield] : String(r.servings),
    ...(r.categories?.length && {recipeCategory: r.categories.map((c) => c.title)}),
    ...(r.cuisine && {recipeCuisine: r.cuisine}),
    ...(r.tags?.length && {keywords: r.tags.join(', ')}),
    ...(diets.length && {suitableForDiet: diets}),
    recipeIngredient: r.ingredientGroups.flatMap((g) => g.items.map((i) => ingredientLine(i))),
    recipeInstructions: r.steps.map((s, i) => ({
      '@type': 'HowToStep',
      position: i + 1,
      text: s.text,
      url: `${opts.url}#step-${i + 1}`,
    })),
    ...(nutrition && {nutrition}),
  }
}
