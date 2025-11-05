import { defineField, defineType } from 'sanity'

export const factsAboutMeType = defineType({
  name: 'factsAboutMe',
  title: 'Facts About Me',
  type: 'document',
  fields: [
    defineField({
      name: 'fact',
      title: 'Fact',
      type: 'text',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'dateEntered',
      title: 'Date Entered',
      type: 'datetime',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'categories',
      title: 'Categories',
      type: 'array',
      of: [
        {
          type: 'reference',
          to: [{ type: 'factCategories' }],
        },
      ],
      validation: (rule) => rule.required().min(1),
    }),
  ],
})
