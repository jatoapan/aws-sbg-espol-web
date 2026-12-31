import {visionTool} from '@sanity/vision'
import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {schemaTypes} from './schemaTypes'

/**
 * Panel de edición del sitio. El projectId y el dataset vienen de variables de entorno
 * (studio/.env, ver .env.example) para no atar el repo a una cuenta. Ver docs/sanity-setup.md.
 */
const projectId = process.env.SANITY_STUDIO_PROJECT_ID || 'sin-configurar'
const dataset = process.env.SANITY_STUDIO_DATASET || 'production'

export default defineConfig({
  name: 'default',
  title: 'SBG ESPOL · Panel',
  projectId,
  dataset,
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title('Contenido')
          .items([
            S.listItem().singleton('siteSettings'),
            S.divider(),
            S.documentTypeListItem('event').title('Eventos'),
            S.documentTypeListItem('project').title('Proyectos'),
            S.documentTypeListItem('news').title('Noticias (ya no salen en la web)'),
            S.documentTypeListItem('teamMember').title('Equipo'),
            S.documentTypeListItem('sponsor').title('Aliados y sponsors'),
          ]),
    }),
    // Consola de consultas GROQ: útil para depurar, solo la ven los administradores.
    visionTool({defaultApiVersion: '2025-02-06'}),
  ],
  document: {
    // Ajustes del sitio es un documento único con id fijo "siteSettings".
    singletons: ['siteSettings'],
  },
  schema: {types: schemaTypes},
})
