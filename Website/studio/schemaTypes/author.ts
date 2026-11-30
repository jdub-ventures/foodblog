import {defineField, defineType} from 'sanity'

export const author = defineType({
  name: 'author',
  title: 'Author',
  type: 'document',
  fields: [
    defineField({name: 'name', title: 'Name', type: 'string', validation: (r) => r.required()}),
    defineField({name: 'slug', title: 'Slug', type: 'slug', options: {source: 'name'}, validation: (r) => r.required()}),
    defineField({name: 'photo', title: 'Photo', type: 'photo'}),
    defineField({name: 'shortBio', title: 'Short bio', type: 'text', rows: 3}),
    defineField({name: 'bio', title: 'Full bio', type: 'blockContent'}),
  ],
  preview: {select: {title: 'name', media: 'photo'}},
})
