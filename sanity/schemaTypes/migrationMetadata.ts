import {defineField, defineType} from 'sanity'

export const migrationMetadata = defineType({
  name: 'migrationMetadata',
  title: 'Migration metadata',
  type: 'object',
  fields: [
    defineField({
      name: 'sourceSystem',
      title: 'Source system',
      type: 'string',
      readOnly: true,
    }),
    defineField({
      name: 'sourceId',
      title: 'Source document ID',
      type: 'string',
      readOnly: true,
    }),
    defineField({
      name: 'sourceType',
      title: 'Source content type',
      type: 'string',
      readOnly: true,
    }),
  ],
})
