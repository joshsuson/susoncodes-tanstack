import { defineField, defineType } from 'sanity'

export const factCategoriesType = defineType({
  name: 'factCategories',
  title: 'Fact Categories',
  type: 'document',
  fields: [
    defineField({
      name: 'category',
      title: 'Category',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
  ],
})
