import {defineConfig} from 'astro/config'
import sitemap from '@astrojs/sitemap'

// Set SITE_URL to the real domain before launch; it drives canonical URLs and the sitemap.
export default defineConfig({
  site: process.env.SITE_URL || 'https://example.com',
  trailingSlash: 'always',
  integrations: [sitemap()],
})
