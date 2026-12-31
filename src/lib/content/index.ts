/**
 * Única puerta de entrada al contenido (D-03).
 *
 * Páginas y componentes importan solo de aquí. Este módulo elige la fuente (Sanity o
 * datos de ejemplo) y hace en un solo lugar todo lo que no es traer datos: ordenar,
 * filtrar, agrupar por directiva. Cambiar de fuente no toca nada fuera de esta carpeta.
 */
import { cleanUrl, eventEnd } from './dates';
import { mockSource } from './mock';
import { createMixedSource } from './mixed';
import { createSanitySource } from './sanity';
import type { ContentSource } from './source';
import type {
  Event,
  EventKind,
  EventSummary,
  ImageRef,
  Lang,
  NewsPost,
  NewsSummary,
  Project,
  SiteSettings,
  Sponsor,
  SponsorKind,
  TeamGeneration,
  TeamMember,
} from './types';

export type * from './types';
export { eventEnd };

/** Idioma por defecto del sitio. Hoy el único (D-10). */
export const DEFAULT_LANG: Lang = 'es';

const projectId = import.meta.env.PUBLIC_SANITY_PROJECT_ID;
const dataset = import.meta.env.PUBLIC_SANITY_DATASET || 'production';

// PUBLIC_CONTENT_MIX=1: Sanity donde hay contenido y ejemplo donde no. Solo en desarrollo.
const mix = import.meta.env.PUBLIC_CONTENT_MIX === '1';
if (mix && import.meta.env.PROD) {
  throw new Error('PUBLIC_CONTENT_MIX=1 es solo para desarrollo: quítala del build de producción.');
}
const sanitySource = projectId ? createSanitySource(projectId, dataset) : undefined;
const source: ContentSource =
  sanitySource && mix ? createMixedSource(sanitySource, mockSource) : (sanitySource ?? mockSource);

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

/** Los enlaces copiados desde Meetup llevan el identificador de quien los compartió: no se publica. */
const withCleanUrl = <T extends EventSummary>(event: T): T =>
  event.registrationUrl ? { ...event, registrationUrl: cleanUrl(event.registrationUrl) } : event;

/** Todos los eventos, del más reciente al más antiguo. */
export async function getEvents(lang: Lang = DEFAULT_LANG): Promise<EventSummary[]> {
  const events = await once(`events:${lang}`, () => source.listEvents(lang));
  return events.map(withCleanUrl).sort(byStartDesc);
}

export async function getEvent(slug: string, lang: Lang = DEFAULT_LANG): Promise<Event | undefined> {
  const event = await once(`event:${lang}:${slug}`, () => source.getEvent(slug, lang));
  return event && withCleanUrl(event);
}

/** Próximos eventos, del más cercano al más lejano. Se calcula en el build (D-12). */
export async function getUpcomingEvents(now = new Date(), lang: Lang = DEFAULT_LANG): Promise<EventSummary[]> {
  return (await getEvents(lang)).filter((e) => eventEnd(e) > now).reverse();
}

/** Eventos ya terminados, del más reciente al más antiguo. */
export async function getPastEvents(limit?: number, now = new Date(), lang: Lang = DEFAULT_LANG): Promise<EventSummary[]> {
  const past = (await getEvents(lang)).filter((e) => eventEnd(e) <= now);
  return limit ? past.slice(0, limit) : past;
}

/** Eventos marcados como evento clave, del primero al último. */
export async function getMilestones(lang: Lang = DEFAULT_LANG): Promise<EventSummary[]> {
  return (await getEvents(lang)).filter((e) => e.isMilestone).reverse();
}

// ---------------------------------------------------------------------------
// Fotos
// ---------------------------------------------------------------------------

/** Las fotos de un evento o de una noticia en la galería. */
export interface Album {
  slug: string;
  title: string;
  /** Tipo de evento, o `noticia`. */
  kind: EventKind | 'noticia';
  date: string;
  photos: ImageRef[];
  /** Con `false`, sus fotos no salen en la portada. */
  onHome: boolean;
  /** Página de la que salen las fotos. */
  href: string;
}

/**
 * La galería se arma sola (D-27): un álbum por evento con fotos y otro por noticia con
 * imagen. Las portadas de los eventos no cuentan: suelen ser afiches, no fotos.
 */
export async function getAlbums(lang: Lang = DEFAULT_LANG): Promise<Album[]> {
  const [withPhotos, news] = await Promise.all([
    once(`gallery:${lang}`, () => source.listEventsWithGallery(lang)),
    getNews(undefined, lang),
  ]);
  const events = withPhotos.map((e): Album => ({ slug: e.slug, title: e.title, kind: e.kind, date: e.startsAt, photos: e.gallery, onHome: e.showOnHome, href: `/eventos/${e.slug}/` }));
  const posts = news.flatMap((n): Album[] =>
    n.coverImage ? [{ slug: n.slug, title: n.title, kind: 'noticia', date: n.publishedAt, photos: [n.coverImage], onHome: true, href: `/noticias/${n.slug}/` }] : [],
  );
  return [...events, ...posts].sort((a, b) => b.date.localeCompare(a.date));
}

// ---------------------------------------------------------------------------
// Proyectos
// ---------------------------------------------------------------------------

/** Todos los proyectos, del más reciente al más antiguo. */
export async function getProjects(lang: Lang = DEFAULT_LANG): Promise<Project[]> {
  const projects = await once(`projects:${lang}`, () => source.listProjects(lang));
  return [...projects].sort((a, b) => b.date.localeCompare(a.date));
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
