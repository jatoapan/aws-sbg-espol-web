import type {
  Event,
  EventSummary,
  Lang,
  NewsPost,
  NewsSummary,
  SiteSettings,
  Sponsor,
  Talk,
  TalkSummary,
  TeamMember,
} from './types';

/**
 * Lo que debe saber hacer una fuente de contenido. La implementan `sanity.ts` y
 * `mock/index.ts`. Solo trae datos; ordenar, filtrar y agrupar se hace una sola vez
 * en `index.ts`, así las dos fuentes no pueden comportarse distinto.
 */
export interface ContentSource {
  readonly name: 'sanity' | 'mock';
  getSiteSettings(lang: Lang): Promise<SiteSettings>;
  listEvents(lang: Lang): Promise<EventSummary[]>;
  getEvent(slug: string, lang: Lang): Promise<Event | undefined>;
  /** Eventos completos con galería, para armar la galería de la portada. */
  listEventsWithGallery(lang: Lang): Promise<Event[]>;
  listTalks(lang: Lang): Promise<TalkSummary[]>;
  getTalk(slug: string, lang: Lang): Promise<Talk | undefined>;
  listNews(lang: Lang): Promise<NewsSummary[]>;
  getNewsPost(slug: string, lang: Lang): Promise<NewsPost | undefined>;
  listTeamMembers(lang: Lang): Promise<TeamMember[]>;
  listSponsors(lang: Lang): Promise<Sponsor[]>;
}
