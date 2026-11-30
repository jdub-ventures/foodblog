import {defineConfig, type DocumentActionComponent} from 'sanity'
import {structureTool} from 'sanity/structure'
import {visionTool} from '@sanity/vision'
import {schemaTypes} from './schemaTypes'
import {isEditor} from './editors'
import {RequestChangesAction, SubmitForReviewAction} from './actions/reviewActions'
import {structure} from './structure'

const projectId = process.env.SANITY_STUDIO_PROJECT_ID || 'your-project-id'
const dataset = process.env.SANITY_STUDIO_DATASET || 'production'

// Actions only the editor sees on recipes.
const EDITOR_ONLY = new Set(['publish', 'unpublish', 'delete', 'duplicate'])

export default defineConfig({
  name: 'default',
  title: 'Foodblog Studio',
  projectId,
  dataset,
  plugins: [structureTool({structure}), visionTool()],
  schema: {
    types: schemaTypes,
    // Site settings is a singleton; don't offer "create new".
    templates: (templates) => templates.filter((t) => t.schemaType !== 'siteSettings'),
  },
  document: {
    actions: (prev, context) => {
      if (context.schemaType === 'siteSettings') {
        return prev.filter((a) => !['unpublish', 'delete', 'duplicate'].includes(a.action ?? ''))
      }
      if (context.schemaType !== 'recipe') return prev

      const editor = isEditor(context.currentUser)
      const allowed = editor ? prev : prev.filter((a) => !EDITOR_ONLY.has(a.action ?? ''))
      const extra: DocumentActionComponent[] = editor ? [RequestChangesAction] : [SubmitForReviewAction]
      return [...extra, ...allowed]
    },
  },
})
