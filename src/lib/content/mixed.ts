/**
 * Fuente mixta, SOLO para desarrollo: usa Sanity donde ya hay contenido y los datos de
 * ejemplo donde Sanity está vacío. Sirve para ver cómo queda la web mientras se carga el
 * contenido real. Nunca se usa en un build de producción (ver `index.ts`).
 */
import { eventEnd } from './dates';
import type { ContentSource } from './source';
import type { Event } from './types';

const orMock = async <T>(real: () => Promise<T[]>, mock: () => Promise<T[]>): Promise<T[]> => {
  const items = await real();
  return items.length > 0 ? items : mock();
};

export function createMixedSource(sanity: ContentSource, mock: ContentSource): ContentSource {
  return {
    name: 'mock',
    // Próximos y pasados se deciden por separado: un ejemplo nunca se mezcla con lo real en una lista.
    listEvents: async () => {
      const [real, examples] = await Promise.all([sanity.listEvents(), mock.listEvents()]);
      const now = new Date();
      const [isNext, isPast] = [(e: Event) => eventEnd(e) > now, (e: Event) => eventEnd(e) <= now];
      return [
        ...real,
        ...(real.some(isNext) ? [] : examples.filter(isNext)),
        ...(real.some(isPast) ? [] : examples.filter(isPast)),
      ];
    },
    listProjects: () => orMock(sanity.listProjects, mock.listProjects),
    listBoards: () => orMock(sanity.listBoards, mock.listBoards),
    listPartners: () => orMock(sanity.listPartners, mock.listPartners),
    getMetrics: sanity.getMetrics,
    getTexts: sanity.getTexts,
  };
}
