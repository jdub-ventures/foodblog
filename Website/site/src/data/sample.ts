// SAMPLE CONTENT used until Sanity is connected (and by the tests).
// Everything here is placeholder: no real author, story, or tested nutrition.
import type {Author, Category, Collection, Recipe, SiteSettings} from '../lib/types'

const p = (n: number, alt: string) => ({src: `/images/placeholder-${n}.svg`, alt, width: 1600, height: 1067})
const para = (text: string, key: string) => ({
  _type: 'block',
  _key: key,
  style: 'normal',
  markDefs: [],
  children: [{_type: 'span', _key: `${key}s`, text, marks: []}],
})

export const author: Author = {
  name: '[Author Name]',
  slug: 'author-name',
  photo: {src: '/images/author-placeholder.svg', alt: 'Author photo placeholder', width: 800, height: 800},
  shortBio: '[Placeholder bio. Replace with a short introduction written by the author.]',
  bio: [para('[Placeholder. The author’s own introduction goes here, written in their words.]', 'b1')],
}

export const categories: Category[] = [
  {title: 'Soups & Stews', slug: 'soups-stews', description: 'Placeholder category description.'},
  {title: 'Breakfast', slug: 'breakfast', description: 'Placeholder category description.'},
  {title: 'Vegetables', slug: 'vegetables', description: 'Placeholder category description.'},
  {title: 'Sauces & Dressings', slug: 'sauces-dressings', description: 'Placeholder category description.'},
]
const cat = (slug: string) => categories.filter((c) => c.slug === slug)

export const soup: Recipe = {
  title: 'Roasted Tomato and White Bean Soup',
  slug: 'roasted-tomato-white-bean-soup',
  description:
    'Sample recipe. A thick roasted tomato soup with creamy white beans, served with crisp garlic croutons.',
  author,
  publishedAt: '2026-11-30T12:00:00Z',
  heroImage: p(1, 'Placeholder for a bowl of roasted tomato and white bean soup'),
  gallery: [p(2, 'Placeholder for roasted tomatoes on a sheet pan'), p(3, 'Placeholder for garlic croutons')],
  intro: [
    para(
      '[Placeholder intro. This is where the writer shares their own story about this recipe. Sample content only; it is not anyone’s personal experience.]',
      'i1',
    ),
  ],
  ingredientNotes: [
    para('Tomatoes: any ripe tomatoes work. Plum tomatoes have less water, so they roast faster and give a thicker soup.', 'n1'),
    para('White beans: cannellini or great northern beans. Canned beans are fine; rinse them well.', 'n2'),
  ],
  tips: [
    para('Roast the tomatoes until the edges are browned, not just soft. The browning carries most of the flavor.', 't1'),
    para('Blend only half the beans if you like some texture left in the soup.', 't2'),
  ],
  substitutions: [
    {ingredient: 'Cannellini beans', swap: 'Chickpeas', note: 'Slightly firmer texture.'},
    {ingredient: 'Vegetable stock', swap: 'Chicken stock', note: 'No longer vegetarian.'},
    {ingredient: 'Sourdough croutons', swap: 'Gluten-free bread', note: 'Makes the whole dish gluten-free.'},
  ],
  servingSuggestions: [para('Serve with a green salad, or a grilled cheese sandwich for a heartier meal.', 's1')],
  storage: [
    para('Refrigerate the soup in an airtight container for up to 4 days, or freeze for up to 3 months.', 'st1'),
    para('Reheat gently on the stove, adding a splash of stock if it has thickened. Store croutons separately at room temperature.', 'st2'),
  ],
  ingredientGroups: [
    {
      title: 'Soup',
      items: [
        {quantity: 2, unit: 'lb', name: 'ripe tomatoes', note: 'halved'},
        {quantity: 1, name: 'yellow onion', note: 'cut into wedges'},
        {quantity: 4, unit: 'cloves', name: 'garlic', note: 'unpeeled'},
        {quantity: 3, unit: 'tbsp', name: 'olive oil'},
        {quantity: 1.5, unit: 'cups', name: 'cooked white beans', note: 'or one 15-oz can, rinsed'},
        {quantity: 3, unit: 'cups', name: 'vegetable stock'},
        {quantity: 0.5, unit: 'tsp', name: 'smoked paprika'},
        {name: 'salt and black pepper', note: 'to taste'},
      ],
    },
    {
      title: 'Garlic croutons',
      items: [
        {quantity: 2, unit: 'cups', name: 'sourdough bread', note: 'cut into ¾-inch cubes'},
        {quantity: 2, unit: 'tbsp', name: 'olive oil'},
        {quantity: 1, unit: 'clove', name: 'garlic', note: 'finely grated'},
      ],
    },
    {
      title: 'To serve',
      items: [
        {quantity: 1, quantityMax: 2, unit: 'tbsp', name: 'fresh basil', note: 'torn'},
        {name: 'grated Parmesan', note: 'optional'},
      ],
    },
  ],
  steps: [
    {text: 'Heat the oven to 425°F (220°C). Toss the tomatoes, onion, and garlic with 2 tablespoons of the olive oil and a pinch of salt on a sheet pan.'},
    {text: 'Roast for 35 to 40 minutes, until the tomatoes are collapsed and browned at the edges.', image: p(2, 'Placeholder for roasted tomatoes')},
    {text: 'While the vegetables roast, toss the bread cubes with the oil and grated garlic. Bake on a second pan for 10 to 12 minutes, until golden.'},
    {text: 'Squeeze the roasted garlic from its skins into a pot. Add the tomatoes, onion, beans, stock, and paprika, and simmer for 10 minutes.'},
    {text: 'Blend until smooth, or blend half for a chunkier soup. Season with salt and pepper.'},
    {text: 'Ladle into bowls and top with croutons, basil, and Parmesan.', image: p(3, 'Placeholder for finished soup with croutons')},
  ],
  prepMinutes: 15,
  cookMinutes: 50,
  totalMinutes: 65,
  servings: 4,
  yield: 'About 6 cups',
  categories: cat('soups-stews'),
  cuisine: 'Mediterranean',
  mealTypes: ['lunch', 'dinner'],
  dietary: ['vegetarian'],
  tags: ['sample', 'soup', 'make-ahead', 'tomatoes'],
  related: [],
}

// Short placeholder recipes so the index, filters and related recipes have something to show.
function stub(r: Partial<Recipe> & Pick<Recipe, 'title' | 'slug' | 'description'>, img: number): Recipe {
  return {
    author,
    heroImage: p(img, `Placeholder photo for ${r.title}`),
    intro: [para('[Placeholder recipe for layout and filtering. Replace or delete before launch.]', 'x')],
    servings: 2,
    ingredientGroups: [],
    steps: [],
    ...r,
  } as Recipe
}

const oats = stub(
  {
    title: 'Overnight Oats with Berries',
    slug: 'overnight-oats-berries',
    description: 'Placeholder recipe. Oats soaked overnight in milk, topped with berries.',
    publishedAt: '2026-11-20T12:00:00Z',
    prepMinutes: 5,
    totalMinutes: 485,
    categories: cat('breakfast'),
    mealTypes: ['breakfast'],
    dietary: ['vegetarian'],
    tags: ['sample', 'make-ahead'],
    ingredientGroups: [
      {items: [
        {quantity: 0.5, unit: 'cup', name: 'rolled oats'},
        {quantity: 0.5, unit: 'cup', name: 'milk'},
        {quantity: 0.5, unit: 'cup', name: 'mixed berries'},
      ]},
    ],
    steps: [{text: 'Stir the oats and milk together in a jar, cover, and refrigerate overnight.'}, {text: 'Top with berries before serving.'}],
    servings: 1,
  },
  2,
)

const veg = stub(
  {
    title: 'Sheet-Pan Roasted Vegetables',
    slug: 'sheet-pan-roasted-vegetables',
    description: 'Placeholder recipe. Mixed vegetables roasted on one pan.',
    publishedAt: '2026-11-12T12:00:00Z',
    prepMinutes: 10,
    cookMinutes: 30,
    categories: cat('vegetables'),
    mealTypes: ['side', 'dinner'],
    dietary: ['vegan', 'gluten-free', 'dairy-free'],
    tags: ['sample', 'weeknight'],
    ingredientGroups: [
      {items: [
        {quantity: 1.5, unit: 'lb', name: 'mixed vegetables', note: 'cut into even pieces'},
        {quantity: 2, unit: 'tbsp', name: 'olive oil'},
        {name: 'salt', note: 'to taste'},
      ]},
    ],
    steps: [{text: 'Toss the vegetables with oil and salt and spread on a sheet pan.'}, {text: 'Roast at 425°F (220°C) for 25 to 30 minutes, stirring once.'}],
    cuisine: 'American',
  },
  4,
)

const vinaigrette = stub(
  {
    title: 'Lemon Herb Vinaigrette',
    slug: 'lemon-herb-vinaigrette',
    description: 'Placeholder recipe. A simple lemon and herb salad dressing.',
    publishedAt: '2026-11-05T12:00:00Z',
    prepMinutes: 5,
    categories: cat('sauces-dressings'),
    mealTypes: ['side'],
    dietary: ['vegan', 'gluten-free', 'dairy-free', 'nut-free'],
    tags: ['sample', 'quick'],
    ingredientGroups: [
      {items: [
        {quantity: 3, unit: 'tbsp', name: 'olive oil'},
        {quantity: 1, unit: 'tbsp', name: 'lemon juice'},
        {quantity: 1, unit: 'tbsp', name: 'fresh herbs', note: 'chopped'},
      ]},
    ],
    steps: [{text: 'Shake everything together in a jar.'}],
    servings: 4,
    cuisine: 'French',
  },
  5,
)

function summarize(r: Recipe) {
  const {title, slug, description, heroImage, publishedAt, prepMinutes, cookMinutes, totalMinutes, categories, cuisine, mealTypes, dietary, tags} = r
  return {
    title, slug, description, heroImage, publishedAt, prepMinutes, cookMinutes, totalMinutes,
    categories, cuisine, mealTypes, dietary, tags,
    ingredientNames: r.ingredientGroups.flatMap((g) => g.items.map((i) => i.name)),
  }
}

soup.related = [veg, vinaigrette].map(summarize)
oats.related = [soup].map(summarize)
veg.related = [soup, vinaigrette].map(summarize)
vinaigrette.related = [veg].map(summarize)

export const recipes: Recipe[] = [soup, oats, veg, vinaigrette].map((r) => ({...r, ingredientNames: summarize(r).ingredientNames}))

export const collections: Collection[] = [
  {
    title: 'Cozy Winter Cooking',
    slug: 'cozy-winter-cooking',
    description: 'Placeholder seasonal collection.',
    recipes: [soup, veg].map(summarize),
  },
]

export const settings: SiteSettings = {
  title: '[Blog Name]',
  tagline: '[Your tagline here]',
  description: '[Placeholder site description for search engines.]',
  homeIntro: '[Placeholder welcome. A short introduction to the blog and its writers goes here.]',
  featuredRecipes: [soup, veg].map(summarize),
  aboutAuthor: author,
  aboutPhilosophy: [para('[Placeholder. The cooking philosophy, in the author’s own words.]', 'ph1')],
  contactEmail: 'hello@example.com',
}
