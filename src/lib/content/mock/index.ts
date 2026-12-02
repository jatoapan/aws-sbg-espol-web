/**
 * Fuente de ejemplo: se usa mientras PUBLIC_SANITY_PROJECT_ID no esté definido (D-03).
 * Los datos tienen la misma forma que devuelven las consultas de `../sanity.ts`.
 */
import type { ContentSource } from '../source';
import type { Event, EventSummary, NewsSummary, TalkSummary } from '../types';
import { events } from './events';
import { news } from './news';
import { siteSettings } from './siteSettings';
import { sponsors } from './sponsors';
import { talks } from './talks';
import { teamMembers } from './team';

const byLang = <T extends { lang: string }>(items: T[], lang: string) => items.filter((i) => i.lang === lang);

const toEventSummary = ({ body: _b, gallery: _g, talks: _t, partners: _p, ...rest }: Event): EventSummary => rest;

export const mockSource: ContentSource = {
  name: 'mock',
  getSiteSettings: async () => siteSettings,
  listEvents: async (lang) => byLang(events, lang).map(toEventSummary),
  getEvent: async (slug, lang) => byLang(events, lang).find((e) => e.slug === slug),
  listEventsWithGallery: async (lang) => byLang(events, lang).filter((e) => e.gallery.length > 0),
  listTalks: async (lang) =>
    byLang(talks, lang).map(({ body: _b, slidesUrl: _s, recordingUrl: _r, event: _e, ...rest }): TalkSummary => rest),
  getTalk: async (slug, lang) => byLang(talks, lang).find((t) => t.slug === slug),
  listNews: async (lang) => byLang(news, lang).map(({ body: _b, relatedEvent: _r, ...rest }): NewsSummary => rest),
  getNewsPost: async (slug, lang) => byLang(news, lang).find((n) => n.slug === slug),
  listTeamMembers: async (lang) => byLang(teamMembers, lang),
  listSponsors: async (lang) => byLang(sponsors, lang),
};
