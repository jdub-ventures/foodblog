// All content access goes through here. With SANITY_PROJECT_ID set, content comes
// from Sanity (published documents only); otherwise from the sample data so the
// site can be developed and tested before Sanity is connected.
import {client} from './sanity'
import * as sample from '../data/sample'
import type {Category, Collection, Recipe, RecipeSummary, SiteSettings} from './types'

const photo = `{..., "alt": coalesce(alt, "")}`
const summary = `{
  title, "slug": slug.current, description, heroImage${photo}, publishedAt,
  prepMinutes, cookMinutes, totalMinutes, cuisine, mealTypes, dietary, tags,
  "categories": categories[]->{title, "slug": slug.current},
  "ingredientNames": ingredientGroups[].items[].name
}`
const author = `{name, "slug": slug.current, photo${photo}, shortBio, bio}`
const published = `_type == "recipe" && defined(slug.current) && defined(publishedAt)`

const full = `{
  ...${summary},
  updatedAt, source, gallery[]${photo}, storyAbove, intro, ingredientNotes, tips, substitutions,
  servingSuggestions, storage, ingredientGroups, steps[]{..., image${photo}},
  servings, yield, nutrition,
  "author": author->${author},
  "related": related[]->${summary}
}`

export async function getRecipes(): Promise<RecipeSummary[]> {
  if (!client) return sample.recipes
  return client.fetch(`*[${published}] | order(publishedAt desc) ${summary}`)
}

export async function getFullRecipes(): Promise<Recipe[]> {
  if (!client) return sample.recipes
  return client.fetch(`*[${published}] | order(publishedAt desc) ${full}`)
}

export async function getCategories(): Promise<Category[]> {
  if (!client) return sample.categories
  return client.fetch(`*[_type == "category"] | order(title asc) {title, "slug": slug.current, description, image${photo}}`)
}

export async function getHomeCollections(): Promise<Collection[]> {
  if (!client) return sample.collections
  return client.fetch(
    `*[_type == "collection" && showOnHome == true] {title, "slug": slug.current, description, image${photo}, "recipes": recipes[]->${summary}}`,
  )
}

export async function getSettings(): Promise<SiteSettings> {
  const fallback = sample.settings
  if (!client) return fallback
  const s = await client.fetch(`*[_id == "siteSettings"][0]{
    title, tagline, description, homeIntro, contactEmail, aboutPhilosophy, newsletter,
    "featuredRecipes": featuredRecipes[]->${summary},
    "aboutAuthor": aboutAuthor->${author}
  }`)
  return {...fallback, ...Object.fromEntries(Object.entries(s ?? {}).filter(([, v]) => v != null))}
}
