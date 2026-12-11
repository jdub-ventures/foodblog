# Foodblog website

Two parts, one repository:

| Folder | What it is | Who uses it |
|---|---|---|
| `site/` | The public blog. Astro, built to static HTML. | Readers |
| `studio/` | Sanity Studio, the editor where recipes are written and reviewed. | Writers and the editor |

Recipes live in Sanity, not in code. The site reads **published** recipes from
Sanity at build time. Until Sanity is connected, it uses the placeholder
content in `site/src/data/sample.ts`.

## Requirements

- Node.js 22.12 or newer. The repo has an `.nvmrc`, so with nvm just run
  `nvm use` in the project folder.
- A free Sanity account and project (for the Studio)

## Run the site locally

```sh
cd Website/site
npm install
npm run dev          # http://localhost:4321, using sample content
```

To use real content from Sanity, copy `.env.example` to `.env` (it already
has the project ID). Without a `.env`, the site uses the sample content.

| Command | Does |
|---|---|
| `npm run dev` | Local dev server with live reload |
| `npm run build` | Builds the static site to `dist/` |
| `npm run preview` | Serves the built `dist/` |
| `npm test` | Runs tests (build first) |
| `npm run test:all` | Builds (indexing off into `dist/`, on into `dist-indexing/`), then runs all tests |

Tests cover ingredient scaling and formatting, times, Schema.org JSON-LD,
recipe page rendering (section order, grouped ingredients, steps, card
controls), navigation on every page, broken internal links, sitemap and
robots.txt.

## Run the Studio locally

1. The Sanity project is `lv0qeqfu` (Free plan, dataset `production`). The
   project ID is not secret and is already the default in the Studio config.
2. In the Sanity project settings (sanity.io/manage), under **API → CORS
   origins**, add `http://localhost:3333` with credentials allowed.
3. Configure and start:

   ```sh
   cd Website/studio
   cp .env.example .env     # fill in project ID and your email as editor
   npm install
   npm run dev              # http://localhost:3333
   ```

4. In the Studio, open **Site settings** and fill in the blog name, tagline,
   and so on. Create an **Author** for each writer.

`npm run deploy` publishes the Studio to `<name>.sanity.studio` so writers
don't need to run anything locally. Do this only with the project owner's
approval.

## The review workflow

| Step | Who | In the Studio |
|---|---|---|
| Write | Writer | New recipe, saved automatically as a draft |
| Submit | Writer | **Submit for review** button (status becomes "Ready for review") |
| Review | Editor | Sidebar → **Ready for review** |
| Send back | Editor | **Request changes** with a note in the Review tab |
| Publish | Editor | **Publish** |
| Update | Anyone | Edits make a new draft; the live version stays up until the editor publishes again. Sanity keeps revision history. |

**Free plan caveat.** Sanity's Free plan only has Administrator and Viewer
roles, so every writer is technically an Administrator. The Studio hides
**Publish**, **Unpublish**, **Delete**, and **Duplicate** on recipes for anyone
not listed in `SANITY_STUDIO_EDITOR_EMAILS`. This is a soft gate in the editor,
not a security boundary. On the Growth plan, give writers the **Contributor**
role (drafts only) and the editor the **Editor** role; the Studio picks those
roles up automatically.

## Publishing to the live site

The site is static, so it must be rebuilt after the editor publishes. When a
host is chosen (for example Netlify, Vercel, or Cloudflare Pages, all of which
have free tiers), add a Sanity webhook that calls the host's build hook on
publish. Not set up yet; needs the project owner's approval.

The site URL is `https://breakfastinthemorning.com` (the default in
`site/astro.config.mjs`; `SITE_URL` overrides it). It drives canonical links and
the sitemap.

## Search engine indexing

The site is kept out of search engines until the owner says otherwise. One
setting controls this: `SITE_INDEXING`. Indexing is on only when it is exactly
`true`; unset or anything else means off.

While indexing is off, the build:

- adds `<meta name="robots" content="noindex, nofollow">` to every page;
- writes `dist/.htaccess`, which makes DreamHost's Apache send
  `X-Robots-Tag: noindex, nofollow` on every response (pages, images, files);
- serves a `robots.txt` that allows crawling (so search engines can see the
  noindex) and does not list the sitemap. The sitemap is still generated.

To turn indexing on:

1. Set `SITE_INDEXING=true` where the build runs (in `site/.env`, or in the
   shell: `SITE_INDEXING=true npm run build`).
2. Rebuild. Check that `dist/.htaccess` is gone, `dist/robots.txt` ends with
   `Sitemap: https://breakfastinthemorning.com/sitemap-index.xml`, and pages have
   no `name="robots"` tag.
3. Upload `dist/`. Then delete the old `.htaccess` on the server: an upload
   does not remove files that are no longer in the build, and dotfiles are
   easy to miss.
4. Check the live site:
   - view a page's source: no `<meta name="robots" ...>`;
   - `curl -I https://breakfastinthemorning.com/`: no `X-Robots-Tag` header;
   - `https://breakfastinthemorning.com/robots.txt`: lists the sitemap.

To turn it off again, unset `SITE_INDEXING`, rebuild, and upload (including the
new `.htaccess`).

## Site structure

```
site/
  astro.config.mjs        site URL, sitemap, .htaccess while indexing is off
  public/images/          placeholder images (replace with real photos via Sanity)
  src/
    data/sample.ts        placeholder content used without Sanity
    lib/content.ts        all content queries (GROQ) and the sample fallback
    lib/recipe.ts         scaling, fractions, times, JSON-LD
    lib/image.ts          responsive image URLs from Sanity's image CDN
    lib/indexing.ts       SITE_INDEXING switch, robots.txt and .htaccess content
    components/           RecipeCard (interactive), RecipeTile, RichText, ...
    layouts/Base.astro    <head> metadata, header, footer
    pages/                home, recipes index, recipe pages, about, contact
  tests/                  vitest tests
studio/
  schemaTypes/            recipe, author, category, collection, site settings
  actions/                Submit for review / Request changes buttons
  structure.ts            sidebar with the review queue
  editors.ts              who may publish (Free plan soft gate)
```

## Photos

Upload photos in the Studio. Sanity stores the original and serves resized,
compressed WebP/AVIF versions on demand; the site requests several widths
(`srcset`) and lazy-loads everything below the fold. Every photo needs alt
text.

## Adding later

- **Newsletter / analytics:** placeholders are marked in `layouts/Base.astro`.
- **Contact form:** marked in `pages/contact.astro`.
- **Ads / affiliate links:** not included by design.
- **Nutrition:** the schema supports it, but only shows values with a recorded
  calculation method.
