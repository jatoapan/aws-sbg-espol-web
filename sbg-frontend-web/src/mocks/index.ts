/**
 * Fuente de ejemplo: se usa mientras PUBLIC_SANITY_PROJECT_ID no esté definido (D-03).
 * Los datos tienen la misma forma que entrega `lib/data/sanity/`.
 */
import type { ContentSource } from '../lib/data/source';
import { boards } from './boards';
import { events } from './events';
import { partners } from './partners';
import { projects } from './projects';

export const mockSource: ContentSource = {
  name: 'mock',
  listEvents: async () => events,
  listProjects: async () => projects,
  listBoards: async () => boards,
  listPartners: async () => partners,
  getPortada: async () => ({ destacados: [], fotos: [] }),
  getTexts: async () => ({}),
};
