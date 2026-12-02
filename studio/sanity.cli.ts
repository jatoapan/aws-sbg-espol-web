import {defineCliConfig} from 'sanity/cli'

export default defineCliConfig({
  api: {
    projectId: process.env.SANITY_STUDIO_PROJECT_ID || 'sin-configurar',
    dataset: process.env.SANITY_STUDIO_DATASET || 'production',
  },
  // Subdominio en *.sanity.studio al ejecutar `npm run deploy`. Lo elige la directiva.
  // studioHost: 'sbg-espol',
})
