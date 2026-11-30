import {defineArrayMember, defineField, defineType} from 'sanity'

// Hand-picked groups of recipes, e.g. a seasonal collection on the home page.
export const collection = defineType({
  name: 'collection',
  title: 'Collection',
  type: 'document',
  fields: [
    defineField({name: 'title', title: 'Title', type: 'string', validation: (r) => r.required()}),
    defineField({name: 'slug', title: 'Slug', type: 'slug', options: {source: 'title'}, validation: (r) => r.required()}),
    defineField({name: 'description', title: 'Description', type: 'text', rows: 2}),
    defineField({name: 'image', title: 'Image', type: 'photo'}),
    defineField({name: 'showOnHome', title: 'Show on home page', type: 'boolean', initialValue: false}),
    defineField({
      name: 'recipes',
      title: 'Recipes',
      type: 'array',
      of: [defineArrayMember({type: 'reference', to: [{type: 'recipe'}]})],
    }),
  ],
})
