import {defineCliConfig} from 'sanity/cli'

export default defineCliConfig({
  api: {
    projectId: process.env.SANITY_STUDIO_PROJECT_ID || 'sin-configurar',
    dataset: process.env.SANITY_STUDIO_DATASET || 'production',
  },
  // Studio publicado en https://aws-sbg-espol-panel.sanity.studio/ con `npm run deploy`.
  // El appId no es secreto: evita que el deploy pregunte cuál es el Studio.
  deployment: {
    appId: 'ln6lpbpzr8tvdi1vnux6ttap',
  },
})
