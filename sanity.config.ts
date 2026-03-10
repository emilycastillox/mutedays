import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { visionTool } from '@sanity/vision'
import post from './studio/schemas/post'
import event from './studio/schemas/event'
import siteSettings from './studio/schemas/siteSettings'

export default defineConfig({
  name: 'mutedays',
  title: 'Mute Days',
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || '',
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  plugins: [structureTool(), visionTool()],
  schema: { types: [post, event, siteSettings] },
})
