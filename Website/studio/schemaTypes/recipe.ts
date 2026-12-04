import {defineArrayMember, defineField, defineType} from 'sanity'
import {dietaryOptions, mealTypeOptions, reviewStatusOptions} from './options'

export const recipe = defineType({
  name: 'recipe',
  title: 'Recipe',
  type: 'document',
  groups: [
    {name: 'basics', title: 'Basics', default: true},
    {name: 'story', title: 'Story & notes'},
    {name: 'ingredients', title: 'Ingredients'},
    {name: 'steps', title: 'Steps'},
    {name: 'details', title: 'Times & servings'},
    {name: 'tags', title: 'Categories & tags'},
    {name: 'extras', title: 'Nutrition & related'},
    {name: 'review', title: 'Review'},
  ],
  fields: [
    // Basics
    defineField({name: 'title', title: 'Title', type: 'string', group: 'basics', validation: (r) => r.required().max(90)}),
    defineField({
      name: 'slug',
      title: 'URL slug',
      type: 'slug',
      group: 'basics',
      options: {source: 'title', maxLength: 80},
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'description',
      title: 'Short description',
      type: 'text',
      rows: 3,
      group: 'basics',
      description: 'One or two sentences. Used on recipe cards, search results and the recipe card.',
      validation: (r) => r.required().max(240),
    }),
    defineField({name: 'author', title: 'Author', type: 'reference', to: [{type: 'author'}], group: 'basics', validation: (r) => r.required()}),
    defineField({name: 'publishedAt', title: 'Publication date', type: 'datetime', group: 'basics'}),
    defineField({name: 'updatedAt', title: 'Last meaningful update', type: 'datetime', group: 'basics'}),
    defineField({
      name: 'source',
      title: 'Original source (if adapted)',
      type: 'object',
      group: 'basics',
      description: 'Fill this in when the recipe comes from someone else. The site shows "Adapted from …" with a link.',
      options: {collapsible: true, collapsed: true},
      fields: [
        {name: 'author', title: 'Original author', type: 'string'},
        {name: 'name', title: 'Site or book', type: 'string'},
        {name: 'url', title: 'Link', type: 'url'},
      ],
    }),
    defineField({name: 'heroImage', title: 'Hero photo', type: 'photo', group: 'basics', validation: (r) => r.required()}),
    defineField({name: 'gallery', title: 'Gallery', type: 'array', of: [defineArrayMember({type: 'photo'})], group: 'basics'}),

    // Story & notes
    defineField({
      name: 'storyAbove',
      title: 'Story: opening (above the photo)',
      type: 'blockContent',
      group: 'story',
      description: 'A couple of short paragraphs that open the post, shown above the hero photo.',
    }),
    defineField({
      name: 'intro',
      title: 'Story: main (below the photo)',
      type: 'blockContent',
      group: 'story',
      description: 'The rest of the story of the meal, shown below the hero photo.',
    }),
    defineField({name: 'ingredientNotes', title: 'Ingredient notes', type: 'blockContent', group: 'story'}),
    defineField({name: 'tips', title: 'Cooking tips', type: 'blockContent', group: 'story'}),
    defineField({
      name: 'substitutions',
      title: 'Substitutions',
      type: 'array',
      group: 'story',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'substitution',
          fields: [
            {name: 'ingredient', title: 'Instead of', type: 'string', validation: (r) => r.required()},
            {name: 'swap', title: 'Use', type: 'string', validation: (r) => r.required()},
            {name: 'note', title: 'Note', type: 'string'},
          ],
          preview: {
            select: {a: 'ingredient', b: 'swap'},
            prepare: ({a, b}) => ({title: `${a} → ${b}`}),
          },
        }),
      ],
    }),
    defineField({name: 'servingSuggestions', title: 'Serving suggestions', type: 'blockContent', group: 'story'}),
    defineField({name: 'storage', title: 'Storage & reheating', type: 'blockContent', group: 'story'}),

    // Ingredients
    defineField({
      name: 'ingredientGroups',
      title: 'Ingredient groups',
      description: 'Use one group for simple recipes, or several (e.g. Sauce, Filling, Toppings).',
      type: 'array',
      group: 'ingredients',
      validation: (r) => r.required().min(1),
      of: [
        defineArrayMember({
          type: 'object',
          name: 'ingredientGroup',
          fields: [
            {name: 'title', title: 'Group name (optional)', type: 'string'},
            {
              name: 'items',
              title: 'Ingredients',
              type: 'array',
              validation: (r) => r.required().min(1),
              of: [
                defineArrayMember({
                  type: 'object',
                  name: 'ingredient',
                  fields: [
                    {
                      name: 'quantity',
                      title: 'Quantity',
                      type: 'number',
                      description: 'A number, e.g. 1.5 or 0.25. Leave empty for "to taste".',
                    },
                    {name: 'quantityMax', title: 'Up to (optional)', type: 'number', description: 'For ranges like 2–3.'},
                    {name: 'unit', title: 'Unit', type: 'string', description: 'e.g. cup, tbsp, g, clove'},
                    {name: 'name', title: 'Ingredient', type: 'string', validation: (r) => r.required()},
                    {name: 'note', title: 'Note', type: 'string', description: 'e.g. finely chopped'},
                  ],
                  preview: {
                    select: {q: 'quantity', u: 'unit', n: 'name', note: 'note'},
                    prepare: ({q, u, n, note}) => ({
                      title: [q, u, n].filter((v) => v !== undefined && v !== '').join(' '),
                      subtitle: note,
                    }),
                  },
                }),
              ],
            },
          ],
          preview: {
            select: {title: 'title', items: 'items'},
            prepare: ({title, items}) => ({
              title: title || 'Ingredients',
              subtitle: `${items?.length ?? 0} items`,
            }),
          },
        }),
      ],
    }),

    // Steps
    defineField({
      name: 'steps',
      title: 'Instructions',
      type: 'array',
      group: 'steps',
      validation: (r) => r.required().min(1),
      of: [
        defineArrayMember({
          type: 'object',
          name: 'step',
          fields: [
            {name: 'text', title: 'Step', type: 'text', rows: 3, validation: (r) => r.required()},
            {name: 'image', title: 'Step photo (optional)', type: 'photo'},
          ],
          preview: {select: {title: 'text', media: 'image'}},
        }),
      ],
    }),

    // Times & servings
    defineField({name: 'prepMinutes', title: 'Prep time (minutes)', type: 'number', group: 'details', validation: (r) => r.min(0)}),
    defineField({name: 'cookMinutes', title: 'Cook time (minutes)', type: 'number', group: 'details', validation: (r) => r.min(0)}),
    defineField({
      name: 'totalMinutes',
      title: 'Total time (minutes)',
      type: 'number',
      group: 'details',
      description: 'Leave empty to use prep + cook. Fill in if there is resting or chilling time.',
      validation: (r) => r.min(0),
    }),
    defineField({name: 'servings', title: 'Servings', type: 'number', group: 'details', validation: (r) => r.required().min(1)}),
    defineField({name: 'yield', title: 'Yield (optional)', type: 'string', group: 'details', description: 'e.g. "24 cookies" or "1 loaf"'}),

    // Categories & tags
    defineField({
      name: 'categories',
      title: 'Categories',
      type: 'array',
      group: 'tags',
      of: [defineArrayMember({type: 'reference', to: [{type: 'category'}]})],
    }),
    defineField({name: 'cuisine', title: 'Cuisine', type: 'string', group: 'tags'}),
    defineField({
      name: 'mealTypes',
      title: 'Meal type',
      type: 'array',
      group: 'tags',
      of: [{type: 'string'}],
      options: {list: mealTypeOptions},
    }),
    defineField({
      name: 'dietary',
      title: 'Dietary',
      type: 'array',
      group: 'tags',
      of: [{type: 'string'}],
      options: {list: dietaryOptions},
    }),
    defineField({name: 'tags', title: 'Tags', type: 'array', group: 'tags', of: [{type: 'string'}], options: {layout: 'tags'}}),

    // Nutrition & related
    defineField({
      name: 'nutrition',
      title: 'Nutrition (optional)',
      type: 'object',
      group: 'extras',
      description: 'Only fill this in from a documented calculation. Never estimate.',
      options: {collapsible: true, collapsed: true},
      fields: [
        {name: 'calories', title: 'Calories', type: 'number'},
        {name: 'protein', title: 'Protein (g)', type: 'number'},
        {name: 'fat', title: 'Fat (g)', type: 'number'},
        {name: 'carbohydrates', title: 'Carbohydrates (g)', type: 'number'},
        {name: 'fiber', title: 'Fiber (g)', type: 'number'},
        {name: 'sugar', title: 'Sugar (g)', type: 'number'},
        {name: 'sodium', title: 'Sodium (mg)', type: 'number'},
        {name: 'servingSize', title: 'Serving size', type: 'string'},
        {
          name: 'source',
          title: 'Calculation method',
          type: 'string',
          description: 'Required if any value is filled in, e.g. "USDA FoodData Central via Cronometer".',
        },
      ],
      validation: (r) =>
        r.custom((n?: Record<string, unknown>) => {
          if (!n) return true
          const hasValue = Object.entries(n).some(([k, v]) => k !== 'source' && k !== 'servingSize' && typeof v === 'number')
          return hasValue && !n.source ? 'Add the calculation method for these nutrition values.' : true
        }),
    }),
    defineField({
      name: 'related',
      title: 'Related recipes',
      type: 'array',
      group: 'extras',
      of: [defineArrayMember({type: 'reference', to: [{type: 'recipe'}]})],
      validation: (r) => r.max(6),
    }),

    // Review
    defineField({
      name: 'reviewStatus',
      title: 'Review status',
      type: 'string',
      group: 'review',
      initialValue: 'writing',
      options: {list: reviewStatusOptions, layout: 'radio'},
    }),
    defineField({
      name: 'reviewNotes',
      title: 'Notes for the editor / from the editor',
      type: 'text',
      rows: 3,
      group: 'review',
    }),
  ],
  orderings: [
    {title: 'Newest first', name: 'publishedDesc', by: [{field: 'publishedAt', direction: 'desc'}]},
  ],
  preview: {
    select: {title: 'title', media: 'heroImage', status: 'reviewStatus', author: 'author.name'},
    prepare: ({title, media, status, author}) => {
      const label = reviewStatusOptions.find((o) => o.value === status)?.title ?? 'Writing'
      return {title, media, subtitle: [label, author].filter(Boolean).join(' · ')}
    },
  },
})
