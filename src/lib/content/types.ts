/**
 * Modelo de contenido del sitio.
 *
 * Estos tipos describen lo que devuelven las consultas GROQ de `sanity.ts` (ya
 * proyectado: imágenes con URL, referencias resueltas). Los datos de `mock/` tienen
 * exactamente esta forma, así que cambiar de fuente no toca componentes (D-03).
 *
 * Al cambiar un campo, actualiza también: `studio/schemaTypes/`, la consulta GROQ en
 * `sanity.ts` y los datos de `mock/`. Ver D-11 en docs/decisiones.md.
 */

/** Idiomas del contenido. Hoy solo español; agregar 'en' aquí y en el Studio (D-10). */
export type Lang = 'es';

/** Fecha ISO 8601 con zona: 2026-03-14T09:00:00-05:00. */
export type IsoDateTime = string;
/** Fecha ISO sin hora: 2026-03-14. */
export type IsoDate = string;

/** Imagen ya resuelta: lista para <img>. */
export interface ImageRef {
  url: string;
  /** Texto alternativo. Vacío solo si la imagen es decorativa. */
  alt: string;
  width?: number;
  height?: number;
  /** Pie de foto opcional (galerías). */
  caption?: string;
  /** Imagen de relleno que se debe reemplazar (ver docs/credits.md). */
  placeholder?: boolean;
}

/**
 * Texto enriquecido en formato Portable Text (el que guarda Sanity).
 * Se deja abierto a propósito: lo interpreta el renderizador, no los componentes.
 */
export type RichText = PortableTextBlock[];

export interface PortableTextBlock {
  _type: string;
  _key: string;
  [key: string]: unknown;
}

export interface Link {
  label: string;
  url: string;
}

// ---------------------------------------------------------------------------
// Eventos
// ---------------------------------------------------------------------------

export type EventFormat = 'presencial' | 'virtual' | 'hibrido';

export interface Venue {
  name: string;
  address?: string;
  mapUrl?: string;
}

export type EventKind = 'taller' | 'charla' | 'hackathon' | 'meetup' | 'externo' | 'otro';

/** Material de un evento que ya pasó. */
export type ResourceKind = 'grabacion' | 'diapositivas' | 'codigo' | 'guia';
export interface EventResource {
  kind: ResourceKind;
  url: string;
  /** Texto propio del enlace, si el del tipo no alcanza. */
  label?: string;
}

/** Resumen de un evento para listados y tarjetas. */
export interface EventSummary {
  _id: string;
  lang: Lang;
  title: string;
  slug: string;
  startsAt: IsoDateTime;
  endsAt?: IsoDateTime;
  /** Una o dos frases; se usa en tarjetas, meta description y Open Graph. */
  summary: string;
  format: EventFormat;
  /** Qué clase de evento es. `externo`: uno en el que participamos, organizado por otros. */
  kind: EventKind;
  /** Quién lo organiza (sobre todo en eventos externos). */
  organizer?: string;
  /** Ponentes del evento. Para varias presentaciones usa `program`. */
  speakers: Speaker[];
  venue?: Venue;
  coverImage?: ImageRef;
  /** Enlace externo de inscripción (Meetup, etc.). No hay registro propio (D-06). */
  registrationUrl?: string;
  /** Aparece en la sección "Trayectoria" de la portada. */
  isMilestone: boolean;
  /** Frase corta para la trayectoria: "Primer evento del grupo". */
  milestoneLabel?: string;
  /** Con `false`, sus fotos no salen en la portada (sigue en /eventos/). */
  showOnHome: boolean;
  attendees?: number;
  tags: string[];
  /** Grabación, diapositivas, código o guía. */
  resources: EventResource[];
  /** Contenido de ejemplo: la web lo rotula. Nunca viene de Sanity. */
  sample?: true;
}

export interface Event extends EventSummary {
  body?: RichText;
  gallery: ImageRef[];
  program: ProgramItem[];
  partners: SponsorSummary[];
}

// ---------------------------------------------------------------------------
// Ponentes y programa (viven dentro de un evento; no hay "charlas" aparte)
// ---------------------------------------------------------------------------

export interface Speaker {
  name: string;
  /** "Estudiante de Computación", "Solutions Architect". */
  role?: string;
  organization?: string;
  /** Solo con autorización de la persona. */
  photo?: ImageRef;
  url?: string;
}

/** Una sesión dentro de un evento con varias presentaciones. */
export interface ProgramItem {
  title: string;
  summary?: string;
  speakers: Speaker[];
}

// ---------------------------------------------------------------------------
// Proyectos
// ---------------------------------------------------------------------------

/** Los temas del grupo. Título, texto y color de cada uno: `src/lib/temas.ts`. */
export type TemaSlug = 'nube' | 'arquitectura' | 'seguridad' | 'codigo' | 'ia' | 'certificacion';

export type ProjectStatus = 'desarrollo' | 'terminado';

export interface Project {
  _id: string;
  lang: Lang;
  title: string;
  slug: string;
  /** Una frase que dice qué hace. */
  summary: string;
  /** De uno a tres. El primero es el principal: da el color y la figura. */
  temas: TemaSlug[];
  status: ProjectStatus;
  /** Cuándo terminó, o cuándo empezó si sigue en desarrollo. */
  date: IsoDate;
  /** Texto plano; una línea en blanco separa párrafos. */
  about: string;
  team: string[];
  technologies: string[];
  /** La primera es la principal. Sin ninguna se dibuja la figura de su tema. */
  images: ImageRef[];
  repoUrl?: string;
  demoUrl?: string;
  sample?: true;
}

// ---------------------------------------------------------------------------
// Equipo
// ---------------------------------------------------------------------------

/** Un periodo en la directiva: una persona puede tener varios (un año como vocal, otro como líder). */
export interface TeamTerm {
  /** Año de la directiva: 2026. */
  year: number;
  /** "Líder", "Co-líder", "Coordinación de eventos". */
  role: string;
  /** Área o comité: "Contenido", "Logística". */
  area?: string;
  /** Orden dentro de la directiva de ese año (menor primero). */
  order: number;
}

export interface TeamMember {
  _id: string;
  lang: Lang;
  name: string;
  slug: string;
  /** Solo con autorización de la persona; sin foto se muestran sus iniciales. */
  photo?: ImageRef;
  /** "Ing. en Computación, 7.º semestre". */
  career?: string;
  bio?: string;
  links: Link[];
  terms: TeamTerm[];
}

/** Una directiva: las personas de un año, con el periodo de ese año ya elegido. */
export interface TeamGeneration {
  year: number;
  members: Array<TeamMember & { term: TeamTerm }>;
}

// ---------------------------------------------------------------------------
// Noticias
// ---------------------------------------------------------------------------

export interface NewsSummary {
  _id: string;
  lang: Lang;
  title: string;
  slug: string;
  publishedAt: IsoDateTime;
  excerpt: string;
  coverImage?: ImageRef;
}

export interface NewsPost extends NewsSummary {
  body: RichText;
  relatedEvent?: Pick<EventSummary, 'title' | 'slug' | 'startsAt'>;
}

// ---------------------------------------------------------------------------
// Aliados y sponsors
// ---------------------------------------------------------------------------

export type SponsorKind = 'sponsor' | 'aliado' | 'comunidad' | 'institucional';

export interface SponsorSummary {
  _id: string;
  name: string;
  slug: string;
  kind: SponsorKind;
  logo?: ImageRef;
  url?: string;
}

export interface Sponsor extends SponsorSummary {
  lang: Lang;
  description?: string;
  /** Sin marcar, deja de mostrarse en la portada y en /aliados/. */
  active: boolean;
  order: number;
}

// ---------------------------------------------------------------------------
// Ajustes del sitio (documento único)
// ---------------------------------------------------------------------------

export interface Pillar {
  title: string;
  text: string;
  /** Ícono elegido en el Studio. La web nueva usa los de `src/lib/temas.ts`. */
  icon: string;
}

export interface Stat {
  value: string;
  label: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface SocialLinks {
  meetup?: string;
  whatsapp?: string;
  instagram?: string;
  linkedin?: string;
  github?: string;
}

export interface SiteSettings {
  lang: Lang;
  /** "AWS Student Builder Group at ESPOL". */
  name: string;
  /** "SBG ESPOL". */
  shortName: string;
  university: string;
  city: string;
  foundedYear?: number;
  /** Meta description por defecto. */
  description: string;
  contactEmail?: string;
  social: SocialLinks;
  /** Año de la directiva que se muestra como "equipo actual". */
  currentTermYear: number;
  defaultOgImage?: ImageRef;
  hero: {
    eyebrow?: string;
    title: string;
    lead: string;
    primaryCta?: Link;
    secondaryCta?: Link;
  };
  pillars: Pillar[];
  about: {
    title: string;
    body: string;
    stats: Stat[];
  };
  faq: FaqItem[];
  join: {
    title: string;
    text: string;
  };
}
