/**
 * Única puerta de entrada al contenido (D-03).
 *
 * Páginas y componentes importan solo de aquí. Este módulo elige la fuente (Sanity o
 * datos de ejemplo) y hace en un solo lugar todo lo que no es traer datos: ordenar,
 * filtrar, agrupar por directiva. Cambiar de fuente no toca nada fuera de esta carpeta.
 */
import { cleanUrl, eventEnd } from './dates';
import { mockSource } from '../../mocks';
import { createMixedSource } from './sanity/mix';
import { createSanitySource } from './sanity';
import type { ContentSource } from './source';
import { lugares, relleno } from '../photos';
import { completarTextos } from '../../config/texts';
import type { Board, Event, EventKind, ImageRef, Partner, Portada, Project, Textos } from '../../types/domain';

export type * from '../../types/domain';
export { eventEnd };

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

// En Cloudflare Pages, sin Sanity, se publicarían los eventos de ejemplo como si fueran reales.
if (import.meta.env.PROD && source.name === 'mock' && process.env['CF_PAGES']) {
  throw new Error('Falta PUBLIC_SANITY_PROJECT_ID en las variables de entorno de Cloudflare Pages.');
}

/** `true` mientras la web muestra datos de ejemplo: ninguna página se ofrece a los buscadores. */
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
// Textos y cifras
// ---------------------------------------------------------------------------

/** Los textos de cada página: los del editor y, donde falten, los originales. */
export const getTexts = (): Promise<Textos> => once('texts', async () => completarTextos(await source.getTexts()));

/** Cifras, proyectos destacados y fotos que se eligen en el editor. */
export const getPortada = (): Promise<Portada> => once('portada', () => source.getPortada());

// ---------------------------------------------------------------------------
// Eventos
// ---------------------------------------------------------------------------

/** Todos los eventos, del más reciente al más antiguo. */
export const getEvents = (): Promise<Event[]> =>
  once('events', async () =>
    (await source.listEvents())
      // Los enlaces copiados desde Meetup llevan el identificador de quien los compartió: no se publica.
      .map((event) => (event.registrationUrl ? { ...event, registrationUrl: cleanUrl(event.registrationUrl) } : event))
      .sort((a, b) => b.startsAt.localeCompare(a.startsAt)),
  );

/** Próximos eventos, del más cercano al más lejano. Se calcula en el build (D-12). */
export async function getUpcomingEvents(now = new Date()): Promise<Event[]> {
  return (await getEvents()).filter((e) => eventEnd(e) > now).reverse();
}

/** Eventos ya terminados, del más reciente al más antiguo. */
export async function getPastEvents(now = new Date()): Promise<Event[]> {
  return (await getEvents()).filter((e) => eventEnd(e) <= now);
}

/** Las fotos de un evento en la galería. */
export interface Album {
  slug: string;
  title: string;
  kind: EventKind;
  date: string;
  photos: ImageRef[];
  /** Página de la que salen las fotos. */
  href: string;
}

/** La galería se arma sola (D-27): un álbum por evento con dos fotos o más. Una sola suele ser el afiche. */
export async function getAlbums(): Promise<Album[]> {
  return (await getEvents())
    .filter(({ photos, sample }) => photos.length > 1 && !sample)
    .map((e) => ({ slug: e.slug, title: e.title, kind: e.kind, date: e.startsAt, photos: e.photos, href: `/eventos/${e.slug}/` }));
}

/**
 * Las fotos propias: las elegidas en el editor y después las de los eventos, una de cada uno por turnos.
 * La principal de un evento no entra sola porque suele ser un afiche.
 */
export async function getFotosPropias(): Promise<ImageRef[]> {
  const [{ fotos }, albums] = await Promise.all([getPortada(), getAlbums()]);
  const albumes = albums.map(({ photos }) => photos.slice(1));
  const largo = Math.max(0, ...albumes.map((fotos) => fotos.length));
  const turnos = Array.from({ length: largo }, (_, i) => albumes.flatMap((fotos) => fotos[i] ?? [])).flat();
  const todas = [...fotos, ...turnos];
  return todas.filter(({ url }, i) => todas.findIndex((otra) => otra.url === url) === i);
}

/** Fotos para los muros: las propias y, si no alcanzan, las de relleno. Cada foto propia desplaza a una de relleno. */
export async function getMomentos(cuantas: number): Promise<ImageRef[]> {
  return [...(await getFotosPropias()), ...lugares.slice(0, 1), ...relleno, ...lugares.slice(1)].slice(0, cuantas);
}

// ---------------------------------------------------------------------------
// Proyectos, Core Team y aliados
// ---------------------------------------------------------------------------

/** Todos los proyectos, del más reciente al más antiguo. */
export const getProjects = (): Promise<Project[]> =>
  once('projects', async () => [...(await source.listProjects())].sort((a, b) => b.date.localeCompare(a.date)));

/** El catálogo: primero los destacados, en el orden del editor, y después los más recientes. */
export async function getCatalog(): Promise<Project[]> {
  const [projects, { destacados }] = await Promise.all([getProjects(), getPortada()]);
  return [...new Set([...destacados.flatMap((id) => projects.find(({ _id }) => _id === id) ?? []), ...projects])];
}

/** Todos los periodos con personas, del más reciente al más antiguo. El primero es el actual. */
export const getBoards = (): Promise<Board[]> =>
  once('boards', async () => (await source.listBoards()).filter(({ members }) => members.length > 0).sort((a, b) => b.period.localeCompare(a.period)));

export const getPartners = (): Promise<Partner[]> => once('partners', () => source.listPartners());
