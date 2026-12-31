/**
 * Fuente real: Sanity. Solo se usa si PUBLIC_SANITY_PROJECT_ID está definido (D-03).
 *
 * Cada consulta proyecta los documentos a la forma de `types.ts`: imágenes con URL,
 * referencias resueltas. Al cambiar un campo, actualiza también el schema en
 * `studio/schemaTypes/`, `types.ts` y `mock/`.
 */
import { createClient, type SanityClient } from '@sanity/client';
import type { ContentSource } from './source';
import type {
  Event,
  EventSummary,
  NewsPost,
  NewsSummary,
  Project,
  SiteSettings,
  Sponsor,
  TeamMember,
} from './types';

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

  async function fetch<T>(query: string, params: Record<string, unknown> = {}): Promise<T> {
    const result = await client.fetch<T>(query, params);
    return withoutNulls(result) as T;
  }

  return {
    name: 'sanity',
    getSiteSettings: async (lang) => {
      const settings = await fetch<SiteSettings | undefined>(QUERIES.siteSettings, { lang });
      if (!settings) {
        throw new Error(
          'Sanity no tiene el documento "Ajustes del sitio". Créalo en el Studio (docs/sanity-setup.md).',
        );
      }
      const faltan = [
        ['name', settings.name],
        ['shortName', settings.shortName],
        ['hero.title', settings.hero?.title],
        ['hero.lead', settings.hero?.lead],
      ].filter(([, v]) => !v).map(([k]) => k);
      if (faltan.length > 0) {
        throw new Error(`Faltan campos obligatorios en "Ajustes del sitio" de Sanity: ${faltan.join(', ')}. Complétalos en el Studio y vuelve a publicar.`);
      }
      return settings;
    },
    listEvents: (lang) => fetch<EventSummary[]>(QUERIES.events, { lang }),
    getEvent: (slug, lang) => fetch<Event | undefined>(QUERIES.event, { slug, lang }),
    listEventsWithGallery: (lang) => fetch<Event[]>(QUERIES.eventsWithGallery, { lang }),
    listNews: (lang) => fetch<NewsSummary[]>(QUERIES.news, { lang }),
    getNewsPost: (slug, lang) => fetch<NewsPost | undefined>(QUERIES.newsPost, { slug, lang }),
    listTeamMembers: (lang) => fetch<TeamMember[]>(QUERIES.teamMembers, { lang }),
    listSponsors: (lang) => fetch<Sponsor[]>(QUERIES.sponsors, { lang }),
    listProjects: (lang) => fetch<Project[]>(QUERIES.projects, { lang }),
  };
}

// ---------------------------------------------------------------------------
// Proyecciones GROQ
//
// Los *_FIELDS son listas de campos (sin llaves) para poder componerlas: un evento
// completo son los campos del resumen más los suyos.
// ---------------------------------------------------------------------------

/** Documentos sin campo de idioma cuentan como español (D-10). */
const LANG = 'coalesce(language, "es") == $lang';

const IMAGE_FIELDS = `
  "url": asset->url,
  "alt": coalesce(alt, ""),
  caption,
  "width": asset->metadata.dimensions.width,
  "height": asset->metadata.dimensions.height`;
const IMAGE = `{${IMAGE_FIELDS}}`;

/** Bloques de texto tal cual; las imágenes incrustadas, con su URL resuelta. */
const RICH_TEXT = `[]{
  ...,
  _type == "imageWithAlt" => {${IMAGE_FIELDS}}
}`;

const LINK = `{ label, url }`;

const SPONSOR_SUMMARY_FIELDS = `
  _id,
  name,
  "slug": slug.current,
  kind,
  "logo": logo${IMAGE},
  url`;

const SPONSOR = `{${SPONSOR_SUMMARY_FIELDS},
  "lang": coalesce(language, "es"),
  description,
  "active": coalesce(active, true),
  "order": coalesce(order, 10)
}`;

const EVENT_LINK = `{ title, "slug": slug.current, startsAt }`;

const EVENT_SUMMARY_FIELDS = `
  _id,
  "lang": coalesce(language, "es"),
  title,
  "slug": slug.current,
  startsAt,
  endsAt,
  summary,
  format,
  "kind": coalesce(kind, "taller"),
  organizer,
  "speakers": coalesce(speakers[]{ name, role, organization, "photo": photo${IMAGE}, url }, []),
  "venue": venue{ name, address, mapUrl },
  "coverImage": coverImage${IMAGE},
  registrationUrl,
  "isMilestone": coalesce(isMilestone, false),
  milestoneLabel,
  "showOnHome": coalesce(showOnHome, true),
  attendees,
  "tags": coalesce(tags, []),
  "resources": coalesce(resources[]{ kind, url, label }, [])`;
const EVENT_SUMMARY = `{${EVENT_SUMMARY_FIELDS}}`;

const EVENT = `{${EVENT_SUMMARY_FIELDS},
  "body": body${RICH_TEXT},
  "gallery": coalesce(gallery[]${IMAGE}, []),
  "program": coalesce(program[]{ title, summary, "speakers": coalesce(speakers[]{ name, role, organization, "photo": photo${IMAGE}, url }, []) }, []),
  "partners": coalesce(partners[]->{${SPONSOR_SUMMARY_FIELDS}}, [])
}`;

const NEWS_SUMMARY_FIELDS = `
  _id,
  "lang": coalesce(language, "es"),
  title,
  "slug": slug.current,
  publishedAt,
  excerpt,
  "coverImage": coverImage${IMAGE}`;
const NEWS_SUMMARY = `{${NEWS_SUMMARY_FIELDS}}`;

const NEWS = `{${NEWS_SUMMARY_FIELDS},
  "body": coalesce(body${RICH_TEXT}, []),
  "relatedEvent": relatedEvent->${EVENT_LINK}
}`;

const TEAM_MEMBER = `{
  _id,
  "lang": coalesce(language, "es"),
  name,
  "slug": slug.current,
  "photo": photo${IMAGE},
  career,
  bio,
  "links": coalesce(links[]${LINK}, []),
  "terms": coalesce(terms[]{ year, role, area, "order": coalesce(order, 10) }, [])
}`;

const PROJECT = `{
  _id,
  "lang": coalesce(language, "es"),
  title,
  "slug": slug.current,
  summary,
  "temas": coalesce(temas, []),
  "status": coalesce(status, "desarrollo"),
  date,
  "about": coalesce(about, ""),
  "team": coalesce(team, []),
  "technologies": coalesce(technologies, []),
  "images": coalesce(images[]${IMAGE}, []),
  repoUrl,
  demoUrl
}`;

const SITE_SETTINGS = `*[_id == "siteSettings"][0]{
  "lang": coalesce(language, "es"),
  name,
  shortName,
  university,
  city,
  foundedYear,
  description,
  contactEmail,
  "social": coalesce(social{ meetup, whatsapp, instagram, linkedin, github }, {}),
  currentTermYear,
  "defaultOgImage": defaultOgImage${IMAGE},
  "hero": coalesce(hero{ eyebrow, title, lead, "primaryCta": primaryCta${LINK}, "secondaryCta": secondaryCta${LINK} }, {}),
  "pillars": coalesce(pillars[]{ title, text, icon }, []),
  "about": {
    "title": coalesce(about.title, ""),
    "body": coalesce(about.body, ""),
    "stats": coalesce(about.stats[]{ value, label }, [])
  },
  "faq": coalesce(faq[]{ question, answer }, []),
  "join": { "title": coalesce(join.title, ""), "text": coalesce(join.text, "") }
}`;

/** Todas las consultas, exportadas para poder validarlas en tests sin una cuenta de Sanity. */
export const QUERIES = {
  siteSettings: SITE_SETTINGS,
  events: `*[_type == "event" && ${LANG}] | order(startsAt desc) ${EVENT_SUMMARY}`,
  event: `*[_type == "event" && ${LANG} && slug.current == $slug][0] ${EVENT}`,
  eventsWithGallery: `*[_type == "event" && ${LANG} && count(gallery) > 0] | order(startsAt desc) ${EVENT}`,
  news: `*[_type == "news" && ${LANG}] | order(publishedAt desc) ${NEWS_SUMMARY}`,
  newsPost: `*[_type == "news" && ${LANG} && slug.current == $slug][0] ${NEWS}`,
  teamMembers: `*[_type == "teamMember" && ${LANG}] | order(name asc) ${TEAM_MEMBER}`,
  projects: `*[_type == "project" && ${LANG}] | order(date desc) ${PROJECT}`,
  sponsors: `*[_type == "sponsor" && ${LANG}] | order(order asc, name asc) ${SPONSOR}`,
} as const;

// ---------------------------------------------------------------------------

/**
 * GROQ devuelve `null` en los campos vacíos; los tipos usan campos opcionales.
 * Se quitan los null para que Sanity y los datos de ejemplo tengan la misma forma.
 */
function withoutNulls(value: unknown): unknown {
  if (value === null) return undefined;
  if (Array.isArray(value)) return value.map(withoutNulls).filter((v) => v !== undefined);
  if (typeof value === 'object') {
    const out: Record<string, unknown> = {};
    for (const [key, v] of Object.entries(value as Record<string, unknown>)) {
      const clean = withoutNulls(v);
      if (clean !== undefined) out[key] = clean;
    }
    return out;
  }
  return value;
}
