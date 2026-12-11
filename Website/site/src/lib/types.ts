// Shapes returned by src/lib/content.ts, whether from Sanity or the sample data.

/** Who took a photo and where it came from, e.g. Pexels or Unsplash. */
export interface PhotoCredit {
  name: string
  site?: string
  url?: string
}

export interface Photo {
  /** Direct URL (sample content). */
  src?: string
  /** Sanity image asset (live content). */
  asset?: {_ref: string}
  hotspot?: unknown
  crop?: unknown
  alt: string
  caption?: string
  /** Optional photographer credit, shown under the hero. */
  credit?: PhotoCredit
  width?: number
  height?: number
}

/** Portable Text blocks. Kept loose; see components/RichText.astro. */
export type RichText = Array<Record<string, any>>

export interface Ingredient {
  _key?: string
  quantity?: number
  quantityMax?: number
  unit?: string
  name: string
  note?: string
}

export interface IngredientGroup {
  _key?: string
  title?: string
  items: Ingredient[]
}

export interface Step {
  _key?: string
  text: string
  image?: Photo
}

export interface Author {
  name: string
  slug: string
  photo?: Photo
  shortBio?: string
  bio?: RichText
}

export interface Category {
  title: string
  slug: string
  description?: string
  image?: Photo
}

export interface Nutrition {
  calories?: number
  protein?: number
  fat?: number
  carbohydrates?: number
  fiber?: number
  sugar?: number
  sodium?: number
  servingSize?: string
  source?: string
}

export interface RecipeSummary {
  title: string
  slug: string
  description: string
  heroImage: Photo
  publishedAt?: string
  prepMinutes?: number
  cookMinutes?: number
  totalMinutes?: number
  categories?: Category[]
  cuisine?: string
  mealTypes?: string[]
  dietary?: string[]
  tags?: string[]
  ingredientNames?: string[]
}

export interface RecipeSource {
  author?: string
  name?: string
  url?: string
}

export interface Recipe extends RecipeSummary {
  author: Author
  source?: RecipeSource
  updatedAt?: string
  gallery?: Photo[]
  storyAbove?: RichText
  intro?: RichText
  ingredientNotes?: RichText
  tips?: RichText
  substitutions?: {ingredient: string; swap: string; note?: string}[]
  servingSuggestions?: RichText
  storage?: RichText
  ingredientGroups: IngredientGroup[]
  steps: Step[]
  servings: number
  yield?: string
  nutrition?: Nutrition
  related?: RecipeSummary[]
}

export interface Collection {
  title: string
  slug: string
  description?: string
  image?: Photo
  recipes: RecipeSummary[]
}

export interface SiteSettings {
  title: string
  tagline: string
  description?: string
  homeIntro?: string
  featuredRecipes?: RecipeSummary[]
  aboutAuthor?: Author
  aboutPhilosophy?: RichText
  contactEmail?: string
  newsletter?: {heading?: string; text?: string; formAction?: string}
}
