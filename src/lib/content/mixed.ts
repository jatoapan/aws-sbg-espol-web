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
    // Próximos y pasados se deciden por separado. Entre los pasados reales entra solo el ejemplo con
    // material (grabación, diapositivas), para ver cómo queda la biblioteca; va rotulado.
    listEvents: async (lang) => {
      const [real, examples] = await Promise.all([sanity.listEvents(lang), mock.listEvents(lang)]);
      const now = new Date();
      const [isNext, isPast] = [(e: EventSummary) => eventEnd(e) > now, (e: EventSummary) => eventEnd(e) <= now];
      return [
        ...real,
        ...(real.some(isNext) ? [] : examples.filter(isNext)),
        ...examples.filter((e) => isPast(e) && (!real.some(isPast) || e.resources.length > 0)),
      ];
    },
    getEvent: async (slug, lang) => (await sanity.getEvent(slug, lang)) ?? mock.getEvent(slug, lang),
    // Sin ejemplos: sus álbumes enlazarían a eventos que no están en la lista.
    listEventsWithGallery: (lang) => sanity.listEventsWithGallery(lang),
    listNews: (lang) => orMock(() => sanity.listNews(lang), () => mock.listNews(lang)),
    getNewsPost: async (slug, lang) => (await sanity.getNewsPost(slug, lang)) ?? mock.getNewsPost(slug, lang),
    listTeamMembers: (lang) => orMock(() => sanity.listTeamMembers(lang), () => mock.listTeamMembers(lang)),
    listSponsors: (lang) => orMock(() => sanity.listSponsors(lang), () => mock.listSponsors(lang)),
    // Los proyectos reales primero y después los de ejemplo, rotulados.
    listProjects: async (lang) => {
      const [real, examples] = await Promise.all([sanity.listProjects(lang), mock.listProjects(lang)]);
      return [...real, ...examples.filter(({ slug }) => !real.some((project) => project.slug === slug))];
    },
  };
}
