import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {schemaTypes} from './schemaTypes'

export default defineConfig({
  name: 'org-fair',
  title: 'CICT Org Fair',
  projectId: '1hz4pu36',
  dataset: 'production',
  plugins: [structureTool()],
  schema: {types: schemaTypes},
})
