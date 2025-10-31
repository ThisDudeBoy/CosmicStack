import { defineType } from 'sanity'

export const category = defineType({
  name: 'category',
  title: 'Catégorie',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Titre',
      type: 'string',
      validation: Rule => Rule.required()
    },
    {
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'title',
        maxLength: 96,
      },
      validation: Rule => Rule.required()
    },
    {
      name: 'description',
      title: 'Description',
      type: 'text',
    },
    {
      name: 'color',
      title: 'Couleur',
      type: 'string',
      options: {
        list: [
          { title: 'Bleu', value: 'blue' },
          { title: 'Vert', value: 'green' },
          { title: 'Rouge', value: 'red' },
          { title: 'Jaune', value: 'yellow' },
          { title: 'Violet', value: 'purple' },
          { title: 'Rose', value: 'pink' },
          { title: 'Gris', value: 'gray' },
        ]
      }
    }
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'description',
    },
  },
})