import {createClient, type SanityClient} from '@sanity/client'

const projectId = import.meta.env.SANITY_PROJECT_ID || process.env.SANITY_PROJECT_ID
const dataset = import.meta.env.SANITY_DATASET || process.env.SANITY_DATASET || 'production'

export const sanityConfig = projectId ? {projectId, dataset} : null

// Read-only, published content only. No token: drafts never reach the public site.
export const client: SanityClient | null = sanityConfig
  ? createClient({...sanityConfig, apiVersion: '2026-11-01', useCdn: false, perspective: 'published'})
  : null
