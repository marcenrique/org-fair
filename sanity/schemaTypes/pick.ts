import {defineField, defineType} from 'sanity'

export const pick = defineType({
  name: 'pick',
  title: 'Recommendation',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'kind',
      title: 'Kind',
      type: 'string',
      validation: (rule) => rule.required(),
      options: {list: [{title: 'Book', value: 'book'}, {title: 'Movie', value: 'movie'}]},
    }),
    defineField({
      name: 'externalId',
      title: 'External ID',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'note',
      title: 'Recommendation',
      type: 'text',
      rows: 5,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'migration',
      title: 'Migration metadata',
      type: 'migrationMetadata',
      readOnly: true,
    }),
  ],
})
