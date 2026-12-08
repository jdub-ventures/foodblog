import {defineArrayMember, defineField, defineType} from 'sanity'

// Singleton for blog-wide branding and home page picks.
export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Site settings',
  type: 'document',
  fields: [
    defineField({name: 'title', title: 'Blog name', type: 'string', initialValue: 'Breakfast In the Morning'}),
    defineField({name: 'tagline', title: 'Tagline', type: 'string', initialValue: 'what we made after we made it'}),
    defineField({name: 'description', title: 'Default meta description', type: 'text', rows: 2}),
    defineField({name: 'logo', title: 'Logo', type: 'photo'}),
    defineField({name: 'homeIntro', title: 'Home page introduction', type: 'text', rows: 3}),
    defineField({
      name: 'featuredRecipes',
      title: 'Featured recipes',
      type: 'array',
      of: [defineArrayMember({type: 'reference', to: [{type: 'recipe'}]})],
      validation: (r) => r.max(4),
    }),
    defineField({name: 'aboutAuthor', title: 'About page author', type: 'reference', to: [{type: 'author'}]}),
    defineField({name: 'aboutPhilosophy', title: 'Cooking philosophy', type: 'blockContent'}),
    defineField({name: 'contactEmail', title: 'Public contact email', type: 'string'}),
    defineField({
      name: 'newsletter',
      title: 'Sidebar sign-up box',
      type: 'object',
      options: {collapsible: true, collapsed: true},
      fields: [
        {name: 'heading', title: 'Heading', type: 'string', initialValue: 'Stay Updated'},
        {name: 'text', title: 'Text', type: 'string', initialValue: 'Get new recipes in your inbox.'},
        {
          name: 'formAction',
          title: 'Email service form URL',
          type: 'url',
          description: 'From your email list provider (e.g. Kit, Mailchimp, Buttondown). Leave empty until one is chosen; the box then shows a "coming soon" note instead of collecting emails.',
        },
      ],
    }),
  ],
  preview: {prepare: () => ({title: 'Site settings'})},
})
