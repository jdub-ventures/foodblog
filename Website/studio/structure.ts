import type {StructureResolver} from 'sanity/structure'

const byStatus = (S: Parameters<StructureResolver>[0], title: string, filter: string) =>
  S.listItem()
    .title(title)
    .child(S.documentList().title(title).schemaType('recipe').filter(filter).defaultOrdering([{field: '_updatedAt', direction: 'desc'}]))

// Sidebar: a review queue first, then everything else.
export const structure: StructureResolver = (S) =>
  S.list()
    .title('Content')
    .items([
      byStatus(S, 'Ready for review', '_type == "recipe" && reviewStatus == "ready"'),
      byStatus(S, 'Changes requested', '_type == "recipe" && reviewStatus == "changes"'),
      byStatus(S, 'In progress', '_type == "recipe" && (!defined(reviewStatus) || reviewStatus == "writing")'),
      S.divider(),
      S.documentTypeListItem('recipe').title('All recipes'),
      S.documentTypeListItem('collection').title('Collections'),
      S.documentTypeListItem('category').title('Categories'),
      S.documentTypeListItem('author').title('Authors'),
      S.divider(),
      S.listItem()
        .title('Site settings')
        .id('siteSettings')
        .child(S.document().schemaType('siteSettings').documentId('siteSettings')),
    ])
