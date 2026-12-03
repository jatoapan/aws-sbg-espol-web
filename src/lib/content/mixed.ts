/**
 * Fuente mixta, SOLO para desarrollo: usa Sanity donde ya hay contenido y los datos de
 * ejemplo donde Sanity está vacío. Sirve para ver cómo queda la web mientras se carga el
 * contenido real. Nunca se usa en un build de producción (ver `index.ts`).
 */
import type { ContentSource } from './source';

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
    listEvents: (lang) => orMock(() => sanity.listEvents(lang), () => mock.listEvents(lang)),
    getEvent: async (slug, lang) => (await sanity.getEvent(slug, lang)) ?? mock.getEvent(slug, lang),
    listEventsWithGallery: (lang) =>
      orMock(() => sanity.listEventsWithGallery(lang), () => mock.listEventsWithGallery(lang)),
    listNews: (lang) => orMock(() => sanity.listNews(lang), () => mock.listNews(lang)),
    getNewsPost: async (slug, lang) => (await sanity.getNewsPost(slug, lang)) ?? mock.getNewsPost(slug, lang),
    listTeamMembers: (lang) => orMock(() => sanity.listTeamMembers(lang), () => mock.listTeamMembers(lang)),
    listSponsors: (lang) => orMock(() => sanity.listSponsors(lang), () => mock.listSponsors(lang)),
  };
}
