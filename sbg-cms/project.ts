/** "sin-configurar" permite compilar y validar esquemas sin `sbg-cms/.env`. */
export const projectId = process.env.SANITY_STUDIO_PROJECT_ID || 'sin-configurar';
export const dataset = process.env.SANITY_STUDIO_DATASET || 'production';
