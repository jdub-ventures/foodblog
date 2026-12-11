// SAMPLE CONTENT used until Sanity is connected (and by the tests).
// Everything here is placeholder: no real author, story, or tested nutrition.
import type {Author, Category, Collection, Photo, Recipe, SiteSettings} from '../lib/types'

const p = (n: number, alt: string) => ({src: `/images/placeholder-${n}.svg`, alt, width: 1600, height: 1067})
/** Real hero photo in public/images/ (1600×1067). Originals and licences: Resources/photos/CREDITS.md. */
const photo = (file: string, alt: string, name: string, site: 'Pexels' | 'Unsplash') =>
  ({src: `/images/${file}`, alt, width: 1600, height: 1067, credit: {name, site}})
const para = (text: string, key: string) => ({
  _type: 'block',
  _key: key,
  style: 'normal',
  markDefs: [],
  children: [{_type: 'span', _key: `${key}s`, text, marks: []}],
})

const LOREM = [
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
  'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
  'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.',
  'Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet.',
  'Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis suscipit laboriosam, nisi ut aliquid ex ea commodi consequatur. Quis autem vel eum iure reprehenderit qui in ea voluptate velit esse quam nihil molestiae consequatur.',
]
/** Placeholder story: 2 paragraphs above the hero photo, 3 below. Replace with the writer's own words. */
const story = () => ({
  storyAbove: LOREM.slice(0, 2).map((t, i) => para(t, `sa${i}`)),
  intro: LOREM.slice(2, 5).map((t, i) => para(t, `sb${i}`)),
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
  {title: 'Baking', slug: 'baking', description: 'Placeholder category description.'},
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
  heroImage: photo('roasted-delicata-squash-pasta.jpg', 'Raw sticks and crescent slices of peeled orange squash scattered with rosemary sprigs on a parchment-lined baking tray', 'Sara Dubler', 'Unsplash'),
  gallery: [p(3, 'Placeholder for sliced delicata squash on a baking sheet')],
  ...story(),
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
  heroImage: photo('harvest-moon-kale-caesar-salad.jpg', 'Overhead view of a white bowl of kale salad with spiral pasta, strawberries, almonds and sliced scallions in a creamy dressing, beside a bunch of curly kale on a dark surface', 'cookeat', 'Pexels'),
  ...story(),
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

export const bread: Recipe = {
  title: 'Easy Homemade Bread',
  slug: 'easy-homemade-bread',
  description:
    'A soft, simple white sandwich bread made with six pantry ingredients. No milk, eggs, or butter needed. Makes two loaves.',
  author,
  source: {author: 'Lauren Allen', name: 'Tastes Better From Scratch', url: 'https://tastesbetterfromscratch.com/bread-recipe/'},
  publishedAt: '2026-12-04T15:00:00Z',
  heroImage: photo('easy-homemade-bread.jpg', 'A crusty, flour-dusted loaf of bread with a cracked golden top on a blue and white checked tea towel on a wooden table', 'Jørgen Håland', 'Unsplash'),
  ...story(),
  ingredientNotes: [
    para('Water: it should feel warm, not hot, about 105 to 115°F. Too hot and it can kill the yeast.', 'n1'),
    para('Yeast: active dry yeast is proofed first. Instant or rapid-rise yeast also works; see the tips.', 'n2'),
    para('Flour: bread flour and all-purpose both work with no other changes. Bread flour gives a slightly chewier loaf. Whole wheat can’t be swapped in cup for cup.', 'n3'),
  ],
  tips: [
    para('Go by the feel of the dough, not the exact amount of flour. It’s ready when it pulls away from the bowl and feels smooth and only slightly tacky. Too much flour makes a dense loaf.', 't1'),
    para('If the yeast doesn’t foam after 10 minutes, it’s no good. Start again with fresh yeast.', 't2'),
    para('Using instant or rapid-rise yeast: skip the proofing and add the yeast with the flour. Both rises will go faster.', 't3'),
    para('Faster first rise: heat the oven to 180°F, switch it off, and let the covered bowl rise inside with the door slightly open.', 't4'),
    para('Make ahead: refrigerate the kneaded dough in an airtight container for up to a day, let it come to room temperature, then shape.', 't5'),
  ],
  substitutions: [
    {ingredient: 'Honey', swap: 'Granulated sugar', note: 'Use sugar to keep the bread vegan.'},
    {ingredient: 'Vegetable or canola oil', swap: 'Melted butter'},
    {ingredient: 'All-purpose flour', swap: 'Bread flour', note: 'Chewier crumb.'},
  ],
  servingSuggestions: [para('Great for sandwiches and toast, or warm with butter and jam.', 's1')],
  storage: [
    para('Keep cooled bread in an airtight bag for 2 to 3 days at room temperature or up to 5 days in the fridge.', 'st1'),
    para('To freeze, bag the cooled loaves and freeze for up to 3 months. Thaw on the counter or overnight in the fridge.', 'st2'),
    para('You can also freeze shaped, unrisen loaves in their pans, wrapped well, for up to 3 months. Thaw and let them rise at room temperature (about 5 hours), then bake.', 'st3'),
  ],
  ingredientGroups: [
    {
      items: [
        {quantity: 2, unit: 'cups', name: 'warm water', note: '105–115°F (474 g)'},
        {quantity: 1, unit: 'tbsp', name: 'active dry yeast'},
        {quantity: 0.25, unit: 'cup', name: 'honey or sugar', note: '85 g honey or 50 g sugar'},
        {quantity: 2, unit: 'tsp', name: 'salt'},
        {quantity: 2, unit: 'tbsp', name: 'canola or vegetable oil', note: '30 ml'},
        {quantity: 4, quantityMax: 5.5, unit: 'cups', name: 'all-purpose or bread flour', note: '500–688 g'},
      ],
    },
  ],
  steps: [
    {text: 'In a large bowl or stand mixer, stir together the warm water, yeast, and a pinch of the honey or sugar. Let it sit 5 to 10 minutes, until foamy.'},
    {text: 'Add the rest of the honey or sugar, the salt, the oil, and 3 cups of flour, and mix. Add another cup of flour and mix again.'},
    {text: 'Keep adding flour about ½ cup at a time until the dough pulls away from the sides of the bowl. It should be smooth and only slightly sticky.'},
    {text: 'Knead for 4 to 5 minutes on medium speed, or 5 to 8 minutes by hand on a lightly floured counter.'},
    {text: 'Put the dough in a greased bowl and turn it to coat. Cover and let it rise somewhere warm until doubled, about 1½ hours.'},
    {text: 'Grease two 9×5-inch loaf pans (lining the bottoms with parchment is optional). Punch the dough down, divide it in half, shape each half into a log, and set them in the pans.'},
    {text: 'Cover loosely with a light towel or greased plastic wrap and let rise 45 minutes to an hour, until the dough is about an inch above the rims.'},
    {text: 'Heat the oven to 350°F (175°C). Bake 30 to 33 minutes, until golden and hollow-sounding when tapped on top.'},
    {text: 'Turn the loaves out onto a rack, brush the tops with butter if you like, and cool at least 10 minutes before slicing.'},
  ],
  prepMinutes: 20,
  cookMinutes: 33,
  totalMinutes: 225,
  servings: 24,
  yield: '2 loaves (24 slices)',
  categories: cat('baking'),
  cuisine: 'American',
  mealTypes: ['breakfast', 'side'],
  dietary: ['dairy-free', 'egg-free', 'nut-free'],
  tags: ['sample', 'bread', 'baking', 'make-ahead', 'freezer-friendly'],
  related: [],
}

export const pancakes: Recipe = {
  title: 'Protein Cottage Cheese Pancakes',
  slug: 'protein-cottage-cheese-pancakes',
  description:
    'Thin, crepe-like blender pancakes made with oats, eggs, cottage cheese, and vanilla protein powder. Good for meal prep.',
  author,
  source: {author: 'Taralynn McNitt', name: 'Simply Taralynn', url: 'https://simplytaralynn.com/2026/06/28/protein-cottage-cheese-pancakes-20g-protein-per-pancake/'},
  publishedAt: '2026-12-04T14:00:00Z',
  heroImage: photo('protein-cottage-cheese-pancakes.jpg', 'A tall stack of small pancakes topped with a blackberry and drizzled honey, with blackberries and raspberries on a wooden plate', 'Nicola Barts', 'Pexels'),
  ...story(),
  ingredientNotes: [
    para('Oats: old-fashioned rolled oats, blended into flour. Use certified gluten-free oats if you need the pancakes gluten-free.', 'n1'),
    para('Protein powder: vanilla whey or a plant-based powder. Other flavors work too. Brands thicken differently, so adjust with water.', 'n2'),
  ],
  tips: [
    para('If the batter is too thick to pour, blend in water a splash at a time.', 't1'),
    para('Spread each pancake thin with the back of a spoon, almost like a crepe, so the middle cooks through.', 't2'),
    para('Making them without protein powder? Use 1 cup less cottage cheese.', 't3'),
  ],
  substitutions: [
    {ingredient: 'Cottage cheese', swap: 'Very ripe bananas', note: 'Sweeter, less protein.'},
    {ingredient: 'Whey protein', swap: 'Plant-based protein powder'},
  ],
  servingSuggestions: [para('Top with fresh berries, maple syrup, Greek yogurt, nut butter, or a little butter.', 's1')],
  storage: [para('Refrigerate cooled pancakes in a covered container for several days, or freeze them. Reheat in the microwave or a skillet.', 'st1')],
  ingredientGroups: [
    {
      items: [
        {quantity: 2, unit: 'cups', name: 'old-fashioned oats'},
        {quantity: 4, name: 'large eggs'},
        {quantity: 2, unit: 'cups', name: 'cottage cheese', note: 'or very ripe bananas'},
        {quantity: 4, unit: 'scoops', name: 'vanilla protein powder', note: 'whey or plant-based'},
        {name: 'water', note: 'as needed to thin the batter'},
        {name: 'olive oil', note: 'for the pan'},
      ],
    },
  ],
  steps: [
    {text: 'Blend the oats in a blender until they’re a fine flour.'},
    {text: 'Add the eggs, cottage cheese, and protein powder, and blend until smooth. Thin with a splash of water if it’s too thick to pour.'},
    {text: 'Heat a large skillet or griddle over medium-high heat and brush it lightly with olive oil.'},
    {text: 'Pour in about ½ cup of batter and spread it thin with the back of a spoon.'},
    {text: 'Cook about 2 minutes per side, until golden and cooked through. Repeat with the rest of the batter, and serve warm or cold.'},
  ],
  prepMinutes: 10,
  cookMinutes: 20,
  servings: 10,
  yield: '8 to 10 pancakes',
  categories: cat('breakfast'),
  cuisine: 'American',
  mealTypes: ['breakfast', 'snack'],
  dietary: ['vegetarian', 'nut-free'],
  tags: ['sample', 'high-protein', 'meal-prep', 'pancakes'],
  related: [],
}

// Short placeholder recipes so the index, filters and related recipes have something to show.
function stub(r: Partial<Recipe> & Pick<Recipe, 'title' | 'slug' | 'description'>, heroImage: Photo): Recipe {
  return {
    author,
    heroImage,
    ...story(),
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
  photo('overnight-oats-berries.jpg', 'A white ramekin of overnight oats with flax and chia seeds, topped with a raspberry and blackberries, on a wooden board scattered with rolled oats, with a glass of milk behind', 'Livilla Latini', 'Pexels'),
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
  photo('lemon-herb-vinaigrette.jpg', 'A spoon pouring orange dressing over a stacked avocado and seafood salad on mixed lettuce in a white bowl, with cherry tomatoes and a lemon wedge, and halved lemons behind', 'dadanr', 'Pexels'),
)

function summarize(r: Recipe) {
  const {title, slug, description, heroImage, publishedAt, prepMinutes, cookMinutes, totalMinutes, categories, cuisine, mealTypes, dietary, tags} = r
  return {
    title, slug, description, heroImage, publishedAt, prepMinutes, cookMinutes, totalMinutes,
    categories, cuisine, mealTypes, dietary, tags,
    ingredientNames: r.ingredientGroups.flatMap((g) => g.items.map((i) => i.name)),
  }
}

pasta.related = [kale, bread].map(summarize)
kale.related = [pasta, vinaigrette].map(summarize)
bread.related = [pancakes, oats].map(summarize)
pancakes.related = [oats, bread].map(summarize)
oats.related = [pancakes, bread].map(summarize)
vinaigrette.related = [kale].map(summarize)

export const recipes: Recipe[] = [bread, pancakes, pasta, kale, oats, vinaigrette].map((r) => ({...r, ingredientNames: summarize(r).ingredientNames}))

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
  tagline: 'what we made after we made it',
  description: '[Placeholder site description for search engines.]',
  homeIntro: '[Placeholder welcome. A short introduction to the blog and its writers goes here.]',
  featuredRecipes: [pancakes, bread, pasta].map(summarize),
  aboutAuthor: author,
  aboutPhilosophy: [para('[Placeholder. The cooking philosophy, in the author’s own words.]', 'ph1')],
  contactEmail: 'hello@example.com',
  newsletter: {heading: 'Stay Updated', text: 'Get new recipes in your inbox.'},
}
