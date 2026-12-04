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
  {title: 'Pasta', slug: 'pasta', description: 'Placeholder category description.'},
  {title: 'Salads', slug: 'salads', description: 'Placeholder category description.'},
  {title: 'Breakfast', slug: 'breakfast', description: 'Placeholder category description.'},
  {title: 'Sauces & Dressings', slug: 'sauces-dressings', description: 'Placeholder category description.'},
]
const cat = (slug: string) => categories.filter((c) => c.slug === slug)

export const pasta: Recipe = {
  title: 'Roasted Delicata Squash Pasta',
  slug: 'roasted-delicata-squash-pasta',
  description:
    'Rigatoni with roasted delicata squash and shallots, wilted greens, and a light Parmesan cream sauce. Ready in about 35 minutes.',
  author,
  source: {author: 'Karen Tedesco', name: 'Familystyle Food', url: 'https://familystylefood.com/rigatoni-and-roasted-delicata-squash/'},
  publishedAt: '2026-12-04T12:00:00Z',
  heroImage: p(1, 'Placeholder for a pan of rigatoni with roasted delicata squash and greens'),
  gallery: [p(3, 'Placeholder for sliced delicata squash on a baking sheet')],
  intro: [
    para(
      '[Placeholder intro. The writer adds their own story about this dish here.] This is a fall weeknight pasta: roasted squash and shallots, greens wilted right in the colander, and just enough cream and Parmesan to pull it together. Adapted from Karen Tedesco’s recipe at Familystyle Food.',
      'i1',
    ),
  ],
  ingredientNotes: [
    para('Delicata squash: thin, edible skin, so there’s no peeling. One squash is about a pound. Use two if you double the recipe.', 'n1'),
    para('Pasta: short, ridged shapes like rigatoni, mezze rigatoni, or shells hold the sauce best.', 'n2'),
    para('Cream: only a little is needed to bring the sauce together. Pasta cooking water works instead.', 'n3'),
    para('Parmesan: traditional Parmigiano-Reggiano is made with animal rennet. For a strictly vegetarian dish, use a vegetarian Parmesan-style cheese.', 'n4'),
  ],
  tips: [
    para('Spread the squash in a single layer so it browns instead of steaming, and stir it once halfway through.', 't1'),
    para('Put the greens in the colander and pour the pasta over them. The hot water wilts them in seconds. Add tender greens like arugula after draining instead.', 't2'),
  ],
  substitutions: [
    {ingredient: 'Heavy cream', swap: '¼ cup pasta cooking water', note: 'Lighter, dairy-free sauce (skip the Parmesan too for fully dairy-free).'},
    {ingredient: 'Balsamic vinegar', swap: 'A squeeze of lemon juice', note: 'Or leave it out.'},
    {ingredient: 'Shallot', swap: 'Red onion'},
  ],
  servingSuggestions: [para('Serve with extra Parmesan and red pepper flakes. Crumbled bacon or crisp prosciutto on top adds protein.', 's1')],
  storage: [
    para('Refrigerate leftovers in a covered container for 3 to 4 days.', 'st1'),
    para('The pasta soaks up the sauce as it sits, so add a splash of cream or broth when reheating.', 'st2'),
  ],
  ingredientGroups: [
    {
      title: 'Roasted squash',
      items: [
        {quantity: 1, name: 'delicata squash', note: 'about 1 lb (450 g)'},
        {quantity: 2, unit: 'tbsp', name: 'extra virgin olive oil'},
        {quantity: 0.5, unit: 'cup', name: 'shallot or red onion', note: 'sliced'},
        {quantity: 1, unit: 'clove', name: 'garlic', note: 'grated or finely chopped'},
        {quantity: 0.5, unit: 'tsp', name: 'crushed red pepper'},
        {quantity: 0.5, unit: 'tsp', name: 'kosher salt'},
        {quantity: 1, quantityMax: 2, unit: 'tsp', name: 'balsamic vinegar', note: 'to taste'},
      ],
    },
    {
      title: 'Pasta and sauce',
      items: [
        {quantity: 8, unit: 'oz', name: 'dried rigatoni or mezze rigatoni', note: '225 g'},
        {quantity: 2, unit: 'handfuls', name: 'baby greens', note: 'spinach, kale, or arugula'},
        {quantity: 1 / 3, unit: 'cup', name: 'heavy cream', note: '80 ml'},
        {quantity: 0.25, unit: 'cup', name: 'grated Parmesan', note: 'plus more for serving'},
      ],
    },
  ],
  steps: [
    {text: 'Heat the oven to 425°F (220°C).'},
    {text: 'Trim the ends off the squash and halve it lengthwise. Scoop out the seeds, cut each half lengthwise again, then slice into ½-inch pieces.', image: p(3, 'Placeholder for sliced delicata squash')},
    {text: 'On a rimmed baking sheet, toss the squash with the olive oil, shallot, garlic, red pepper, and salt. Spread it out in one layer.'},
    {text: 'Roast for 20 to 25 minutes, stirring halfway, until tender and browned. Drizzle with the balsamic as soon as it comes out of the oven.'},
    {text: 'Meanwhile, cook the pasta in a large pot of salted boiling water until al dente. Put the greens in a colander and drain the pasta over them to wilt them.'},
    {text: 'Return the pasta and greens to the pot and stir in the cream and Parmesan.'},
    {text: 'Fold in the roasted squash. Serve hot with more Parmesan and red pepper.', image: p(1, 'Placeholder for finished squash pasta')},
  ],
  prepMinutes: 10,
  cookMinutes: 25,
  totalMinutes: 35,
  servings: 4,
  categories: cat('pasta'),
  cuisine: 'Italian',
  mealTypes: ['dinner'],
  dietary: ['vegetarian'],
  tags: ['sample', 'pasta', 'fall', 'weeknight', 'squash'],
  related: [],
}

export const kale: Recipe = {
  title: 'Harvest Moon Kale Caesar Salad',
  slug: 'harvest-moon-kale-caesar-salad',
  description:
    'Massaged kale with roasted delicata squash, crisp apple, and spiced pecans in a creamy, dairy-free maple-mustard dressing.',
  author,
  source: {author: 'Renee Byrd', name: 'Will Frolic for Food', url: 'https://www.willfrolicforfood.com/blog/kale-caesar-salad-creamy-maple-mustard-dressing'},
  publishedAt: '2026-12-03T12:00:00Z',
  heroImage: p(4, 'Placeholder for a bowl of kale salad with squash, apple, and pecans'),
  intro: [
    para(
      '[Placeholder intro. The writer adds their own story about this dish here.] A hearty fall salad with a Caesar-style dressing made without anchovies or cheese: cashew butter and tahini make it creamy, and miso adds savory depth. Adapted from Renee Byrd’s recipe at Will Frolic for Food.',
      'i1',
    ),
  ],
  ingredientNotes: [
    para('Kale: any variety works. Massaging it with lemon and oil softens the leaves so they’re pleasant to eat raw.', 'n1'),
    para('Apple: use a crisp variety like Gala or Fuji.', 'n2'),
  ],
  tips: [
    para('For make-ahead lunches, leave the apple out and slice it fresh just before eating.', 't1'),
    para('Use less maple syrup in the dressing for a tangier, less autumnal version.', 't2'),
    para('Tamari is usually gluten-free, but check the labels on the tamari and miso if you need the salad to be.', 't3'),
  ],
  substitutions: [
    {ingredient: 'Delicata squash', swap: 'Kabocha or butternut squash', note: 'Cut into cubes.'},
    {ingredient: 'Pecans', swap: 'Walnuts or pumpkin seeds'},
    {ingredient: 'Tamari', swap: 'Liquid aminos'},
  ],
  servingSuggestions: [
    para('Add dried cranberries or pomegranate seeds for color. For a full meal, add cooked quinoa or brown rice and a protein like chickpeas, tofu, or salmon.', 's1'),
  ],
  storage: [para('Dressed salad keeps in the fridge for a few days, since kale holds up well. Store the dressing separately for the best texture.', 'st1')],
  ingredientGroups: [
    {
      title: 'Spiced pecans',
      items: [
        {quantity: 0.5, unit: 'cup', name: 'pecan halves'},
        {quantity: 0.5, unit: 'tbsp', name: 'tamari or liquid aminos'},
        {quantity: 0.125, unit: 'tsp', name: 'cinnamon'},
        {quantity: 0.125, unit: 'tsp', name: 'smoked paprika'},
      ],
    },
    {
      title: 'Salad',
      items: [
        {quantity: 1, name: 'delicata squash', note: 'medium to large, seeded and sliced into half moons'},
        {quantity: 2, unit: 'tbsp', name: 'olive oil', note: 'divided'},
        {quantity: 0.5, unit: 'tsp', name: 'salt'},
        {quantity: 0.25, unit: 'tsp', name: 'black pepper'},
        {quantity: 1, unit: 'bunch', name: 'kale'},
        {quantity: 1, name: 'lemon'},
        {quantity: 1, name: 'crisp apple', note: 'Gala or Fuji'},
      ],
    },
    {
      title: 'Creamy maple-mustard dressing',
      items: [
        {quantity: 1, unit: 'clove', name: 'garlic'},
        {quantity: 4, unit: 'tbsp', name: 'cashew butter'},
        {quantity: 2, unit: 'tbsp', name: 'tahini'},
        {quantity: 5 / 3, unit: 'tbsp', name: 'Dijon mustard', note: '1 tbsp + 2 tsp'},
        {quantity: 2, unit: 'tsp', name: 'maple syrup'},
        {quantity: 4 / 3, unit: 'tbsp', name: 'apple cider vinegar', note: '1 tbsp + 1 tsp'},
        {quantity: 1, unit: 'tbsp', name: 'white miso paste'},
        {name: 'cayenne', note: 'a small pinch (about 1/16 tsp)'},
        {quantity: 0.125, unit: 'tsp', name: 'smoked paprika'},
        {quantity: 0.125, unit: 'tsp', name: 'salt'},
        {quantity: 0.125, unit: 'tsp', name: 'black pepper'},
        {quantity: 0.5, unit: 'cup', name: 'water'},
      ],
    },
  ],
  steps: [
    {text: 'Heat the oven to 325°F (165°C). Toast the pecans on a rimmed baking sheet for about 7 minutes, until fragrant and golden. While still hot, toss them in a bowl with the tamari, cinnamon, and smoked paprika.'},
    {text: 'Raise the oven to 400°F (200°C). On a parchment-lined baking sheet, toss the squash with 1 tablespoon of the olive oil, the salt, and the pepper. Spread the pieces out so they don’t touch, and roast for 20 minutes.'},
    {text: 'Meanwhile, strip the kale from its stems and tear it into bite-size pieces. Add the juice of half the lemon and the remaining tablespoon of oil, then massage with your hands for about 2 minutes, until the leaves soften.'},
    {text: 'Slice the apple and toss it with the juice from the other lemon half.'},
    {text: 'Blend all the dressing ingredients until smooth.'},
    {text: 'Combine the kale, squash, apple, and pecans in a serving bowl, pour over the dressing, and toss well.'},
  ],
  prepMinutes: 30,
  cookMinutes: 27,
  servings: 4,
  yield: '4 main-dish or 8 side servings',
  categories: cat('salads'),
  cuisine: 'American',
  mealTypes: ['lunch', 'dinner', 'side'],
  dietary: ['vegan', 'dairy-free'],
  tags: ['sample', 'salad', 'fall', 'make-ahead', 'thanksgiving'],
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

pasta.related = [kale, vinaigrette].map(summarize)
kale.related = [pasta, vinaigrette].map(summarize)
oats.related = [kale].map(summarize)
vinaigrette.related = [kale].map(summarize)

export const recipes: Recipe[] = [pasta, kale, oats, vinaigrette].map((r) => ({...r, ingredientNames: summarize(r).ingredientNames}))

export const collections: Collection[] = [
  {
    title: 'Cozy Winter Cooking',
    slug: 'cozy-winter-cooking',
    description: 'Placeholder seasonal collection.',
    recipes: [pasta, kale].map(summarize),
  },
]

export const settings: SiteSettings = {
  title: 'Breakfast In the Morning',
  tagline: '[Your tagline here]',
  description: '[Placeholder site description for search engines.]',
  homeIntro: '[Placeholder welcome. A short introduction to the blog and its writers goes here.]',
  featuredRecipes: [pasta, kale].map(summarize),
  aboutAuthor: author,
  aboutPhilosophy: [para('[Placeholder. The cooking philosophy, in the author’s own words.]', 'ph1')],
  contactEmail: 'hello@example.com',
}
