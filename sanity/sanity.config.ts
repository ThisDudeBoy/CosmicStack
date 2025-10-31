import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { visionTool } from '@sanity/vision'
import { schemaTypes } from './schemas'

export default defineConfig({
  name: 'astro-blog',
  title: 'Astro Blog CMS',
  
  projectId: 'YOUR_PROJECT_ID', // Remplacer par votre Project ID
  dataset: 'production',

  plugins: [
    structureTool(),
    visionTool(),
  ],

  schema: {
    types: schemaTypes,
  },

  // Configuration du studio
  studio: {
    components: {
      // Personnalisation de l'interface si nécessaire
    },
  },

  // Configuration des documents
  document: {
    // Actions personnalisées
    actions: (prev) => {
      return prev
    },
  },
})