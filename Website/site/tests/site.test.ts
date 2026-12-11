// Checks the built site in dist/. Run `npm run build` first (or `npm run test:all`).
import {existsSync, readFileSync, readdirSync, statSync} from 'node:fs'
import {join, relative} from 'node:path'
import {beforeAll, describe, expect, it} from 'vitest'

const dist = join(import.meta.dirname, '..', 'dist')
const read = (p: string) => readFileSync(join(dist, p), 'utf8')

function htmlFiles(dir = dist): string[] {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f)
    return statSync(p).isDirectory() ? htmlFiles(p) : f.endsWith('.html') ? [relative(dist, p)] : []
  })
}

beforeAll(() => {
  if (!existsSync(join(dist, 'index.html'))) throw new Error('dist/ not found. Run `npm run build` first.')
})

describe('recipe page rendering', () => {
  const page = () => read('recipes/roasted-delicata-squash-pasta/index.html')

  it('renders the page sections in order', () => {
    const html = page()
    const order = ['aria-label="Breadcrumb"', '<h1', 'datetime=', 'Jump to recipe', 'story-above', 'class="hero', 'story-below', 'In this post', 'id="ingredient-notes"', 'id="tips"', 'id="serving"', 'id="storage"', 'id="recipe"', 'id="related"']
    const positions = order.map((s) => html.indexOf(s))
    positions.forEach((pos, i) => expect(pos, order[i]).toBeGreaterThan(-1))
    expect([...positions].sort((a, b) => a - b)).toEqual(positions)
  })

  it('renders the recipe card with grouped ingredients, steps and scale controls', () => {
    const html = page()
    expect(html).toContain('data-recipe-card')
    for (const g of ['>Roasted squash<', '>Pasta and sauce<']) expect(html).toContain(g)
    expect(html.match(/data-qty=/g)?.length).toBe(11)
    expect(html.match(/id="step-\d+"/g)?.length).toBe(7)
    for (const f of [1, 2, 3]) expect(html).toContain(`data-scale="${f}"`)
    expect(html).toContain('data-cookmode')
    expect(html).toContain('data-print')
  })

  it('includes valid Recipe JSON-LD and a canonical URL', () => {
    const html = page()
    const blocks = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)].map((m) => JSON.parse(m[1]))
    const recipe = blocks.find((b) => b['@type'] === 'Recipe')
    expect(recipe?.name).toBe('Roasted Delicata Squash Pasta')
    expect(recipe?.recipeIngredient.length).toBe(11)
    expect(recipe?.isBasedOn).toContain('familystylefood.com')
    expect(blocks.some((b) => b['@type'] === 'BreadcrumbList')).toBe(true)
    expect(html).toMatch(/<link rel="canonical" href="https?:\/\/[^"]+\/recipes\/roasted-delicata-squash-pasta\/"/)
  })

  it('credits the original recipe with a link', () => {
    expect(page()).toMatch(/Adapted from <a href="https:\/\/familystylefood\.com[^"]*"[^>]*>Karen Tedesco, Familystyle Food<\/a>/)
  })

  it('has a story with 2 paragraphs above the photo and 3 below', () => {
    const html = page()
    const block = (cls: string) => html.split(`${cls}`)[1].split('</div>')[0]
    expect(block('story-above').match(/<p[ >]/g)?.length).toBe(2)
    expect(block('story-below').match(/<p[ >]/g)?.length).toBe(3)
  })

  it('has the sidebar with the author intro and sign-up box', () => {
    const html = page()
    expect(html).toContain('class="sidebar')
    expect(html).toMatch(/I'm \[Author Name\]/)
    expect(html).toContain('Stay Updated')
    expect(html).toMatch(/<input[^>]*type="email"/)
  })

  it('uses the blog name', () => {
    expect(page()).toContain('Breakfast In the Morning')
  })

  it('does not show invented nutrition', () => {
    expect(page()).not.toContain('Nutrition')
  })
})

describe('navigation', () => {
  it('has the main nav on every page', () => {
    for (const f of htmlFiles()) {
      const html = read(f)
      for (const href of ['/', '/recipes/', '/about/', '/contact/']) expect(html, `${f} → ${href}`).toContain(`href="${href}"`)
    }
  })

  it('has no broken internal links', () => {
    const broken: string[] = []
    for (const f of htmlFiles()) {
      for (const [, href] of read(f).matchAll(/href="(\/[^"#?]*)/g)) {
        const target = href.endsWith('/') ? join(href, 'index.html') : href
        if (!existsSync(join(dist, target))) broken.push(`${f} → ${href}`)
      }
    }
    expect(broken).toEqual([])
  })

  it('lists every recipe on the index, with a Baking category', () => {
    const html = read('recipes/index.html')
    expect(html.match(/\sdata-recipe[\s>]/g)?.length).toBe(6)
    expect(html).toMatch(/<option value="baking"[^>]*>Baking</)
  })

  it('credits each adapted recipe', () => {
    expect(read('recipes/easy-homemade-bread/index.html')).toContain('Lauren Allen, Tastes Better From Scratch')
    expect(read('recipes/protein-cottage-cheese-pancakes/index.html')).toContain('Taralynn McNitt, Simply Taralynn')
    expect(read('recipes/harvest-moon-kale-caesar-salad/index.html')).toContain('Renee Byrd, Will Frolic for Food')
  })

  it('credits the hero photo under the image on each recipe page', () => {
    const credits: Record<string, string> = {
      'roasted-delicata-squash-pasta': 'Sara Dubler / Unsplash',
      'protein-cottage-cheese-pancakes': 'Nicola Barts / Pexels',
      'lemon-herb-vinaigrette': 'Ron Lach / Pexels',
    }
    for (const [slug, credit] of Object.entries(credits)) {
      const html = read(`recipes/${slug}/index.html`)
      const hero = html.split('<figure class="hero')[1]?.split('</figure>')[0]
      expect(hero, slug).toBeDefined()
      expect(hero).toMatch(new RegExp(`<figcaption class="photo-credit[^"]*"[^>]*>\\s*Photo: ${credit}\\s*</figcaption>`))
      expect(hero).not.toMatch(/alt="[^"]*placeholder/i)
    }
  })

  it('shows the tagline on the home page and in the footer of every page', () => {
    const tagline = 'what we ate after we made it'
    const home = read('index.html')
    expect(home).toMatch(new RegExp(`<p class="tagline"[^>]*>${tagline}</p>`))
    expect(home).toContain(`<title>Breakfast In the Morning | ${tagline}</title>`)
    for (const f of htmlFiles()) expect(read(f), f).toContain(tagline)
    expect(home).not.toContain('[Your tagline here]')
    for (const f of htmlFiles()) expect(read(f), f).not.toContain('what we made after we made it')
  })

  it('publishes sitemap and robots.txt', () => {
    expect(read('robots.txt')).toMatch(/Sitemap: .*sitemap-index\.xml/)
    expect(existsSync(join(dist, 'sitemap-index.xml'))).toBe(true)
  })
})
