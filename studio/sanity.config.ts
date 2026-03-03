import {visionTool} from '@sanity/vision'
import {defineConfig} from 'sanity'
import schemas from './schemas'
import {richTablePlugin} from 'sanity-plugin-rich-table'
import {structureTool} from 'sanity/structure'
import wwwPortableText from './schemas/objects/wwwPortableText'

export default defineConfig({
  name: 'default',
  title: 'Sanity Dev Studio',

  projectId: 'w4ybqxx0',
  dataset: 'production',

  plugins: [
    structureTool(),
    visionTool(),
    // pass the registered wwwPortableText array schema to the plugin
    richTablePlugin({cellContentSchema: wwwPortableText as any}),
  ],

  schema: {
    types: [...schemas],
  },
})
