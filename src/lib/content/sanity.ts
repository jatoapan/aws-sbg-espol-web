/**
 * Fuente real: Sanity. Solo se usa si PUBLIC_SANITY_PROJECT_ID está definido (D-03).
 *
 * Las consultas traen los documentos casi como están y los adaptadores los pasan a la forma de
 * `types.ts`: dirección calculada desde el título y texto alternativo cuando falta. Al cambiar un
 * campo, actualiza también `studio/schemas/`, `types.ts` y `mock/`.
 */
import { createClient, type SanityClient } from '@sanity/client';
import { uniqueSlugs } from './slugs';
import type { ContentSource } from './source';
import type { Board, Event, ImageRef, Metrics, Partner, Project, TextosParciales } from './types';

/** Fija a propósito: una fecha dinámica puede romper el sitio cuando Sanity cambie la API. */
const API_VERSION = '2025-02-06';

export function createSanitySource(projectId: string, dataset: string): ContentSource {
  const client: SanityClient = createClient({
    projectId,
    dataset,
    apiVersion: API_VERSION,
    // El build ocurre tras publicar (webhook): sin CDN para no leer una versión vieja.
    useCdn: false,
    perspective: 'published',
  });
  const fetch = async <T>(query: string): Promise<T> => withoutNulls(await client.fetch(query)) as T;

  return {
    name: 'sanity',
    listEvents: async () => adaptEvents(await fetch<RawEvent[]>(QUERIES.events)),
    listProjects: async () => adaptProjects(await fetch<RawProject[]>(QUERIES.projects)),
    listBoards: async () => adaptBoards(await fetch<RawBoard[]>(QUERIES.boards)),
    listPartners: async () => adaptPartners(await fetch<RawPartner[]>(QUERIES.partners)),
    getMetrics: async () => (await fetch<Metrics | undefined>(QUERIES.metrics)) ?? {},
    getTexts: async () => (await fetch<TextosParciales | undefined>(QUERIES.texts)) ?? {},
  };
}

// ---------------------------------------------------------------------------
// Consultas. Por orden de creación, para que dos títulos iguales no intercambien su dirección.
// ---------------------------------------------------------------------------

const IMAGE = `{ "url": asset->url, alt, "width": asset->metadata.dimensions.width, "height": asset->metadata.dimensions.height }`;

/** Todas las consultas, exportadas para poder validarlas en tests sin una cuenta de Sanity. */
export const QUERIES = {
  events: `*[_type == "event"] | order(_createdAt asc) {
    _id, title, "kind": coalesce(category, "otro"), "audience": coalesce(audience, "publico"), startsAt, endsAt,
    "place": coalesce(place, ""), "summary": coalesce(summary, ""), "coverImage": image${IMAGE}, registrationUrl,
    "gallery": coalesce(photos[]${IMAGE}, [])
  }`,
  projects: `*[_type == "project"] | order(_createdAt asc) {
    _id, title, summary, "temas": coalesce(areas, []), "status": coalesce(status, "desarrollo"), date, "about": coalesce(about, ""),
    "team": coalesce(team, []), "technologies": coalesce(technologies, []), "images": coalesce(images[]${IMAGE}, []), repoUrl, demoUrl
  }`,
  boards: `*[_type == "board"] {
    period,
    "members": coalesce(members[]{ role, "person": person->{ firstNames, lastNames, career, otherCareer, "photo": photo${IMAGE}, linkedin, github } }, [])
  }`,
  partners: `*[_type == "partner"] | order(_createdAt asc) { _id, name, "logo": logo${IMAGE}, "url": href }`,
  metrics: `*[_id == "metrics"][0]{ members, followers }`,
  texts: `*[_id == "texts"][0]`,
} as const;

// ---------------------------------------------------------------------------
// Adaptadores
// ---------------------------------------------------------------------------

type RawImage = Partial<ImageRef>;
type RawEvent = Omit<Event, 'slug' | 'coverImage' | 'gallery'> & { coverImage?: RawImage; gallery: RawImage[] };
type RawProject = Omit<Project, 'slug' | 'images'> & { images: RawImage[] };
interface RawPerson { firstNames: string; lastNames: string; career?: string; otherCareer?: string; photo?: RawImage; linkedin?: string; github?: string }
interface RawBoard { period: string; members: { role: string; person?: RawPerson }[] }
type RawPartner = Omit<Partner, 'logo'> & { logo?: RawImage };

/** Una foto sin archivo se ignora; una sin descripción toma la de su página. */
const toImage = (image: RawImage | undefined, alt: string): ImageRef | undefined =>
  image?.url ? { ...image, url: image.url, alt: image.alt?.trim() || alt } : undefined;
const toImages = (images: RawImage[], title: string) =>
  images.flatMap((image, i) => toImage(image, images.length > 1 ? `${title}, foto ${i + 1}` : `Foto de ${title}`) ?? []);

export function adaptEvents(raw: RawEvent[]): Event[] {
  // `/eventos/pasados` redirige a la biblioteca.
  const slugs = uniqueSlugs(raw.map(({ title }) => title), ['pasados']);
  return raw.map(({ coverImage, gallery, ...event }, i) => {
    const cover = toImage(coverImage, `Afiche de ${event.title}`);
    return { ...event, slug: slugs[i]!, gallery: toImages(gallery, event.title), ...(cover && { coverImage: cover }) };
  });
}

export function adaptProjects(raw: RawProject[]): Project[] {
  const slugs = uniqueSlugs(raw.map(({ title }) => title));
  return raw.map(({ images, ...project }, i) => ({ ...project, slug: slugs[i]!, images: toImages(images, project.title) }));
}

export const adaptBoards = (raw: RawBoard[]): Board[] =>
  raw.map(({ period, members }) => ({
    period,
    members: members.flatMap(({ role, person }) => {
      if (!person) return [];
      const name = `${person.firstNames} ${person.lastNames}`.trim();
      const career = person.career === 'otra' ? person.otherCareer : person.career;
      const photo = toImage(person.photo, `Foto de ${name}`);
      return [{ name, role, ...(career && { career }), ...(photo && { photo }), ...(person.linkedin && { linkedin: person.linkedin }), ...(person.github && { github: person.github }) }];
    }),
  }));

export const adaptPartners = (raw: RawPartner[]): Partner[] =>
  raw.map(({ logo, ...partner }) => {
    const image = toImage(logo, `Logo de ${partner.name}`);
    return { ...partner, ...(image && { logo: image }) };
  });

/** GROQ devuelve `null` en los campos vacíos; los tipos usan campos opcionales. */
export function withoutNulls(value: unknown): unknown {
  if (value === null) return undefined;
  if (Array.isArray(value)) return value.map(withoutNulls).filter((v) => v !== undefined);
  if (typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([key, v]) => [key, withoutNulls(v)] as const).filter(([, v]) => v !== undefined));
  }
  return value;
}
