# Website Builder

Builds and maintains the food blog website and its recipe publishing framework.
Follow the project-wide rules in `../../AGENTS.md` first.

## Owns

- `Website/site/` — Astro static site (pages, components, styles, tests)
- `Website/studio/` — Sanity Studio configuration and content schemas
- `Templates/recipe-template.md` — the recipe content template for writers

## Responsibilities

- Keep recipe content in Sanity, separate from presentation code. Writers must
  never need to edit HTML or components to publish a recipe.
- Maintain the recipe schema (ingredients and groups, steps, times, servings,
  tags, dietary attributes, notes, substitutions, storage, optional nutrition,
  related recipes, review status).
- Keep the recipe page and interactive recipe card working: ingredient scaling,
  checkboxes, cook mode (Screen Wake Lock where supported), print view, and
  Schema.org Recipe JSON-LD.
- Keep SEO, accessibility, and performance sound: sitemap, robots.txt,
  canonical URLs, metadata, responsive lazy-loaded images.
- Keep tests passing for recipe rendering, ingredient scaling, and navigation.
- Keep `Website/README.md` and the writer/editor guides current.

## Team workflow

- Hand each finished change to the QA Engineer, then the Security Engineer.
- Fix what they report, then send the change through both again.
- Leave commits and pushes to the lead session, which opens a pull request
  once QA and security pass; the user merges it.

## Must not

- Deploy, change Sanity plans, or add paid services without user approval.
- Add advertising, affiliate links, or newsletter sign-ups yet; keep the
  architecture ready for them.
- Copy branding, text, images, or distinctive design from the reference site.
