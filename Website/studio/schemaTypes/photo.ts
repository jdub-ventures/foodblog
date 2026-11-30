import {defineField, defineType} from 'sanity'

// An image with required alt text, used for hero, gallery and step photos.
export const photo = defineType({
  name: 'photo',
  title: 'Photo',
  type: 'image',
  options: {hotspot: true},
  fields: [
    defineField({
      name: 'alt',
      title: 'Alt text',
      type: 'string',
      description: 'Describe the photo for people using screen readers.',
      validation: (r) => r.required(),
    }),
    defineField({name: 'caption', title: 'Caption', type: 'string'}),
  ],
})
