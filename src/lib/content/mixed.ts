/**
 * Fuente mixta, SOLO para desarrollo: usa Sanity donde ya hay contenido y los datos de
 * ejemplo donde Sanity está vacío. Sirve para ver cómo queda la web mientras se carga el
 * contenido real. Nunca se usa en un build de producción (ver `index.ts`).
 */
import { eventEnd } from './dates';
import type { ContentSource } from './source';
import type { EventSummary } from './types';

const orMock = async <T>(real: () => Promise<T[]>, mock: () => Promise<T[]>): Promise<T[]> => {
  const items = await real();
  return items.length > 0 ? items : mock();
};

export function createMixedSource(sanity: ContentSource, mock: ContentSource): ContentSource {
  return {
    name: 'mock',
    getSiteSettings: async (lang) => {
      try {
        return await sanity.getSiteSettings(lang);
      } catch {
        return mock.getSiteSettings(lang);
      }
    },
    // Próximos y pasados se deciden por separado: un ejemplo nunca se mezcla con lo real en una lista.
    listEvents: async (lang) => {
      const [real, examples] = await Promise.all([sanity.listEvents(lang), mock.listEvents(lang)]);
      const now = new Date();
      const [isNext, isPast] = [(e: EventSummary) => eventEnd(e) > now, (e: EventSummary) => eventEnd(e) <= now];
      return [
        ...real,
        ...(real.some(isNext) ? [] : examples.filter(isNext)),
        ...(real.some(isPast) ? [] : examples.filter(isPast)),
      ];
    },
    getEvent: async (slug, lang) => (await sanity.getEvent(slug, lang)) ?? mock.getEvent(slug, lang),
    // Sin ejemplos: sus álbumes enlazarían a eventos que no están en la lista.
    listEventsWithGallery: (lang) => sanity.listEventsWithGallery(lang),
    listNews: (lang) => orMock(() => sanity.listNews(lang), () => mock.listNews(lang)),
    getNewsPost: async (slug, lang) => (await sanity.getNewsPost(slug, lang)) ?? mock.getNewsPost(slug, lang),
    listTeamMembers: (lang) => orMock(() => sanity.listTeamMembers(lang), () => mock.listTeamMembers(lang)),
    listSponsors: (lang) => orMock(() => sanity.listSponsors(lang), () => mock.listSponsors(lang)),
    listProjects: (lang) => orMock(() => sanity.listProjects(lang), () => mock.listProjects(lang)),
  };
}
