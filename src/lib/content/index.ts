/**
 * Única puerta de entrada al contenido (D-03).
 *
 * Páginas y componentes importan solo de aquí. Este módulo elige la fuente (Sanity o
 * datos de ejemplo) y hace en un solo lugar todo lo que no es traer datos: ordenar,
 * filtrar, agrupar por directiva. Cambiar de fuente no toca nada fuera de esta carpeta.
 */
import { buildBitacora, type Bitacora } from './bitacora';
import { eventEnd, guayaquilWallClock } from './dates';
import { mockSource } from './mock';
import { createSanitySource } from './sanity';
import type { ContentSource } from './source';
import type {
  Event,
  EventSummary,
  ImageRef,
  Lang,
  NewsPost,
  NewsSummary,
  SiteSettings,
  Sponsor,
  SponsorKind,
  Talk,
  TalkSummary,
  TeamGeneration,
  TeamMember,
} from './types';

export type * from './types';
export type { Bitacora, Semana, SemanaEstado } from './bitacora';
export { eventEnd };

/** Idioma por defecto del sitio. Hoy el único (D-10). */
export const DEFAULT_LANG: Lang = 'es';

const projectId = import.meta.env.PUBLIC_SANITY_PROJECT_ID;
const dataset = import.meta.env.PUBLIC_SANITY_DATASET || 'production';

const source: ContentSource = projectId ? createSanitySource(projectId, dataset) : mockSource;

/** `true` mientras la web muestra datos de ejemplo: el layout lo avisa en pantalla. */
export const isMockContent = source.name === 'mock';

// ---------------------------------------------------------------------------
// Caché por build: cada consulta se hace una vez aunque la pidan varias páginas.
// ---------------------------------------------------------------------------

const cache = new Map<string, Promise<unknown>>();
function once<T>(key: string, load: () => Promise<T>): Promise<T> {
  if (!cache.has(key)) cache.set(key, load());
  return cache.get(key) as Promise<T>;
}

// ---------------------------------------------------------------------------
// Ajustes
// ---------------------------------------------------------------------------

export function getSiteSettings(lang: Lang = DEFAULT_LANG): Promise<SiteSettings> {
  return once(`settings:${lang}`, () => source.getSiteSettings(lang));
}

// ---------------------------------------------------------------------------
// Eventos
// ---------------------------------------------------------------------------

const byStartDesc = (a: EventSummary, b: EventSummary) => b.startsAt.localeCompare(a.startsAt);

/** Todos los eventos, del más reciente al más antiguo. */
export async function getEvents(lang: Lang = DEFAULT_LANG): Promise<EventSummary[]> {
  const events = await once(`events:${lang}`, () => source.listEvents(lang));
  return [...events].sort(byStartDesc);
}

export function getEvent(slug: string, lang: Lang = DEFAULT_LANG): Promise<Event | undefined> {
  return once(`event:${lang}:${slug}`, () => source.getEvent(slug, lang));
}

/**
 * El próximo evento que aún no termina, o `undefined`.
 *
 * Se calcula al momento del build: por eso la sección también lleva la fecha de fin
 * y se oculta en el navegador cuando pasa (ver D-12).
 */
export async function getUpcomingEvent(now = new Date(), lang: Lang = DEFAULT_LANG): Promise<EventSummary | undefined> {
  const events = await getEvents(lang);
  return events.filter((e) => eventEnd(e) > now).sort((a, b) => a.startsAt.localeCompare(b.startsAt))[0];
}

/**
 * La bitácora del año en curso (hora de Guayaquil), o `undefined` si ese año no tiene
 * eventos. Como todo lo "de hoy", se calcula en el build (D-12).
 */
export async function getBitacora(now = new Date(), lang: Lang = DEFAULT_LANG): Promise<Bitacora | undefined> {
  const year = guayaquilWallClock(now.toISOString()).getUTCFullYear();
  return buildBitacora(await getEvents(lang), year, now);
}

/** Una bitácora por cada año con eventos, del más reciente al más antiguo (D-19, `/eventos/`). */
export async function getBitacoras(now = new Date(), lang: Lang = DEFAULT_LANG): Promise<Bitacora[]> {
  const events = await getEvents(lang);
  const years = [...new Set(events.map((e) => guayaquilWallClock(e.startsAt).getUTCFullYear()))].sort((a, b) => b - a);
  return years.flatMap((year) => buildBitacora(events, year, now) ?? []);
}

/** Eventos ya terminados, del más reciente al más antiguo. */
export async function getPastEvents(limit?: number, now = new Date(), lang: Lang = DEFAULT_LANG): Promise<EventSummary[]> {
  const past = (await getEvents(lang)).filter((e) => eventEnd(e) <= now);
  return limit ? past.slice(0, limit) : past;
}

/** Hitos para la trayectoria, en orden cronológico (del primero al último). */
export async function getMilestones(lang: Lang = DEFAULT_LANG): Promise<EventSummary[]> {
  return (await getEvents(lang)).filter((e) => e.isMilestone).reverse();
}

export interface GalleryPhoto {
  image: ImageRef;
  event: Pick<EventSummary, 'title' | 'slug' | 'startsAt'>;
}

/**
 * Fotos para la galería de la portada: hasta `perEvent` de cada evento marcado
 * "mostrar en portada", empezando por los más recientes.
 */
export async function getHomeGallery(limit = 8, perEvent = 2, lang: Lang = DEFAULT_LANG): Promise<GalleryPhoto[]> {
  const events = await once(`gallery:${lang}`, () => source.listEventsWithGallery(lang));
  return [...events]
    .filter((e) => e.showOnHome)
    .sort(byStartDesc)
    .flatMap((e) =>
      e.gallery.slice(0, perEvent).map((image) => ({
        image,
        event: { title: e.title, slug: e.slug, startsAt: e.startsAt },
      })),
    )
    .slice(0, limit);
}

// ---------------------------------------------------------------------------
// Charlas
// ---------------------------------------------------------------------------

export async function getTalks(lang: Lang = DEFAULT_LANG): Promise<TalkSummary[]> {
  const talks = await once(`talks:${lang}`, () => source.listTalks(lang));
  return [...talks].sort((a, b) => b.date.localeCompare(a.date));
}

export function getTalk(slug: string, lang: Lang = DEFAULT_LANG): Promise<Talk | undefined> {
  return once(`talk:${lang}:${slug}`, () => source.getTalk(slug, lang));
}

// ---------------------------------------------------------------------------
// Noticias
// ---------------------------------------------------------------------------

export async function getNews(limit?: number, lang: Lang = DEFAULT_LANG): Promise<NewsSummary[]> {
  const news = await once(`news:${lang}`, () => source.listNews(lang));
  const sorted = [...news].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
  return limit ? sorted.slice(0, limit) : sorted;
}

export function getNewsPost(slug: string, lang: Lang = DEFAULT_LANG): Promise<NewsPost | undefined> {
  return once(`newsPost:${lang}:${slug}`, () => source.getNewsPost(slug, lang));
}

// ---------------------------------------------------------------------------
// Equipo
// ---------------------------------------------------------------------------

function getTeamMembers(lang: Lang): Promise<TeamMember[]> {
  return once(`team:${lang}`, () => source.listTeamMembers(lang));
}

/** Todas las directivas, de la más reciente a la más antigua. */
export async function getTeamGenerations(lang: Lang = DEFAULT_LANG): Promise<TeamGeneration[]> {
  const members = await getTeamMembers(lang);
  const years = [...new Set(members.flatMap((m) => m.terms.map((t) => t.year)))].sort((a, b) => b - a);
  return years.map((year) => ({
    year,
    members: members
      .flatMap((member) => member.terms.filter((t) => t.year === year).map((term) => ({ ...member, term })))
      .sort((a, b) => a.term.order - b.term.order || a.name.localeCompare(b.name, 'es')),
  }));
}

/** La directiva del año marcado en Ajustes como actual, o `undefined` si no tiene personas. */
export async function getCurrentTeam(lang: Lang = DEFAULT_LANG): Promise<TeamGeneration | undefined> {
  const { currentTermYear } = await getSiteSettings(lang);
  const generation = (await getTeamGenerations(lang)).find((g) => g.year === currentTermYear);
  return generation && generation.members.length > 0 ? generation : undefined;
}

// ---------------------------------------------------------------------------
// Aliados y sponsors
// ---------------------------------------------------------------------------

export const SPONSOR_KIND_ORDER: SponsorKind[] = ['sponsor', 'aliado', 'comunidad', 'institucional'];

/** Aliados y sponsors activos, ordenados por tipo y luego por su campo `order`. */
export async function getSponsors(lang: Lang = DEFAULT_LANG): Promise<Sponsor[]> {
  const sponsors = await once(`sponsors:${lang}`, () => source.listSponsors(lang));
  return sponsors
    .filter((s) => s.active)
    .sort(
      (a, b) =>
        SPONSOR_KIND_ORDER.indexOf(a.kind) - SPONSOR_KIND_ORDER.indexOf(b.kind) ||
        a.order - b.order ||
        a.name.localeCompare(b.name, 'es'),
    );
}
