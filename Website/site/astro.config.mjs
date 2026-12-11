import {writeFileSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
import {defineConfig} from 'astro/config'
import {loadEnv} from 'vite'
import sitemap from '@astrojs/sitemap'
import {htaccess, indexingEnabled} from './src/lib/indexing'

// Values from .env, so SITE_URL and SITE_INDEXING work there as well as in the
// shell environment (which wins). Copied into process.env so pages read the same values.
const fileEnv = loadEnv(process.env.NODE_ENV || 'production', process.cwd(), '')
for (const key of ['SITE_URL', 'SITE_INDEXING']) {
  if (process.env[key] === undefined && fileEnv[key] !== undefined) process.env[key] = fileEnv[key]
}

// While SITE_INDEXING is not "true", write dist/.htaccess so DreamHost's Apache
// sends X-Robots-Tag: noindex, nofollow on every response.
const indexingHeaders = {
  name: 'indexing-headers',
  hooks: {
    'astro:build:done': ({dir}) => {
      const content = htaccess(indexingEnabled())
      if (content) writeFileSync(fileURLToPath(new URL('.htaccess', dir)), content)
    },
  },
}

// SITE_URL drives canonical URLs and the sitemap.
export default defineConfig({
  site: process.env.SITE_URL || 'https://breakfastinthemorning.com',
  trailingSlash: 'always',
  integrations: [sitemap(), indexingHeaders],
})
