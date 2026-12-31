/**
 * Fuente mixta, SOLO para desarrollo: usa Sanity donde ya hay contenido y los datos de
 * ejemplo donde Sanity está vacío. Sirve para ver cómo queda la web mientras se carga el
 * contenido real. Nunca se usa en un build de producción (ver `index.ts`).
 */
import type { ContentSource } from '../source';

const orMock = async <T>(real: () => Promise<T[]>, mock: () => Promise<T[]>): Promise<T[]> => {
  const items = await real();
  return items.length > 0 ? items : mock();
};

export function createMixedSource(sanity: ContentSource, mock: ContentSource): ContentSource {
  return {
    name: 'mock',
    listEvents: () => orMock(sanity.listEvents, mock.listEvents),
    listProjects: () => orMock(sanity.listProjects, mock.listProjects),
    listBoards: () => orMock(sanity.listBoards, mock.listBoards),
    listPartners: () => orMock(sanity.listPartners, mock.listPartners),
    getMetrics: sanity.getMetrics,
    getTexts: sanity.getTexts,
  };
}
