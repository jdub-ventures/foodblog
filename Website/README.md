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

The site is hosted on DreamHost as plain static files. The project owner
deploys from their Mac with `scripts/deploy.sh`, which builds, tests, and
copies `site/dist/` to the server with `rsync` over SSH. Agents never deploy.

### First-time setup (once per Mac)

1. **Node.** Install nvm, then run `nvm install` and `nvm use` in the project
   folder (it reads `.nvmrc`).
2. **rsync and curl.** Both come with macOS; nothing to install.
3. **SSH key.** In the DreamHost panel, make sure the site's user has SSH
   (shell) access. Then, if you don't have a key yet, create one and copy it to
   the server:

   ```sh
   ssh-keygen -t ed25519            # accept the default file; set a passphrase
   ssh-copy-id YOUR_USER@YOUR_SERVER
   ssh YOUR_USER@YOUR_SERVER        # should log in without asking for the password
   ```

   Find your user and server name in the DreamHost panel. Don't write them
   anywhere in the repository.
4. **Deploy settings.** In the repository root:

   ```sh
   cp .deploy.env.example .deploy.env
   ```

   Fill in `DEPLOY_SSH_USER`, `DEPLOY_SSH_HOST`, and `DEPLOY_REMOTE_PATH` (the
   site's web directory on the server, for example `~/breakfastinthemorning.com`).
   Optional: `DEPLOY_SSH_PORT`, and `DEPLOY_SITE_URL` (defaults to
   `https://breakfastinthemorning.com`). `.deploy.env` is gitignored; never
   commit it. The script reads it as plain `KEY=VALUE` lines and does not run it.

### Deploying

From the repository root:

```sh
git checkout main && git pull
scripts/deploy.sh
```

What it does, stopping at the first problem:

1. Reads `.deploy.env` and checks the values. Because the upload deletes
   server files that are not in the build, the remote path must be the site's
   own folder: its last folder name must be the hostname from
   `DEPLOY_SITE_URL` (DreamHost's layout, for example
   `~/breakfastinthemorning.com` or `/home/<user>/breakfastinthemorning.com`;
   compared ignoring case). It also refuses a path that is empty, `~`, the
   `~/example.com` placeholder, contains `..`, is not absolute (`/home/...`) or
   home-relative (`~/...`), is absolute with fewer than three folders, or has a
   folder name that does not start with a letter or digit (such as `.ssh`).
2. Checks that you are on `main`, the working tree is clean (no uncommitted
   or untracked files), and `main` matches `origin/main` after a `git fetch`.
   It also refuses if `site/public/` contains any gitignored or untracked
   files (such as a stray `.env`), because Astro copies `public/` into the
   build and they would be published. It lists them so you can remove them.
3. In `site/`: `npm ci`, `npm run check`, `npm run test:all`.
4. Checks that `site/dist/index.html` exists and, while indexing is off, that
   `site/dist/.htaccess` exists (it is what sends the noindex header).
5. Shows `rsync --dry-run --delete` of `site/dist/` to the server: the files
   that would be uploaded and the ones that would be deleted.
6. Asks you to confirm. Type `yes` (or `y`) to upload; anything else stops.
7. Uploads with `rsync --delete`, so the server folder matches `site/dist/`
   exactly. Only `site/dist/` is uploaded; `site/dist-indexing/` is a test
   build and stays on your Mac.
8. Checks with `curl` that the `DEPLOY_SITE_URL` home page (default
   `https://breakfastinthemorning.com/`) returns 200. While indexing is off it
   must send `X-Robots-Tag: noindex`; when `SITE_INDEXING=true` it must not
   send noindex. If not, it exits with an error.

**`.well-known/` and `.dh-diag` are kept.** `--delete` removes server files
that are not in the build. The script excludes `.well-known/` so it never
deletes that folder, which DreamHost can use for HTTPS certificate (Let's
Encrypt) checks, and excludes DreamHost's `.dh-diag` file in the site folder
(`--exclude=/.dh-diag`, matched only at the top of the site folder) so it is
neither deleted nor uploaded. Anything
else you put in the site folder by hand will be deleted on the next deploy.

**Never uploaded.** rsync runs with `-rtvz` rather than `-a`. Because `-l` is
not used, symlinks are skipped (never copied); without `-p`, `-o` and `-g`, new
files get the server's default permissions and ownership. These flags work with
macOS's stock rsync 2.6.9 and openrsync. It also excludes `.env*`, `.DS_Store`, and `*.map` (source maps), so those are not
copied even if they end up in `site/dist/`. Files with those names already on
the server are also left alone by `--delete`.

`scripts/deploy.sh --help` prints a summary.

### Republishing after an edit in Sanity

DreamHost static hosting has no build hook, so a Sanity webhook cannot rebuild
the site. After the editor publishes in the Studio, the owner runs
`scripts/deploy.sh` again to rebuild and upload.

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
3. Deploy with `scripts/deploy.sh` (with `SITE_INDEXING=true` set as in
   step 1). Its `--delete` removes the old `.htaccess` from the server. Its
   post-deploy check then expects **no** `X-Robots-Tag: noindex` header, and
   fails if the server still sends one.
4. Check the live site:
   - view a page's source: no `<meta name="robots" ...>`;
   - `curl -I https://breakfastinthemorning.com/`: no `X-Robots-Tag` header;
   - `https://breakfastinthemorning.com/robots.txt`: lists the sitemap.

To turn it off again, unset `SITE_INDEXING` and deploy. The script then
requires `dist/.htaccess` and checks that the live site sends the noindex
header.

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
