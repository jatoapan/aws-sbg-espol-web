/**
 * Modelo de contenido del sitio: el mismo del panel de CIAP (D-34).
 *
 * Es lo que entregan `sanity.ts` y `mock/`, ya listo para mostrar: imágenes con URL, referencias
 * resueltas y direcciones calculadas. Al cambiar un campo, actualiza también `studio/schemas/`,
 * la consulta en `sanity.ts` y `mock/` (D-11).
 */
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
  /** Autor y licencia, si la licencia pide mostrarlos. */
  credit?: string;
  /** Foto de banco para la vista previa. Nunca viene de Sanity. */
  sample?: true;
}

export type EventKind =
  | 'taller'
  | 'curso'
  | 'charla'
  | 'competencia'
  | 'jornada'
  | 'feria'
  | 'visita'
  | 'presentacion'
  | 'induccion'
  | 'reconocimiento'
  | 'integracion'
  | 'social'
  | 'otra';
export type Audience = 'publico' | 'espol' | 'comunidad';

export interface Event {
  _id: string;
  title: string;
  slug: string;
  kind: EventKind;
  audience: Audience;
  startsAt: IsoDateTime;
  endsAt?: IsoDateTime;
  /** «FIEC, aula 101» o «En línea». */
  place: string;
  /** Qué es y quién la da. Puede llevar enlaces a la grabación o las diapositivas. */
  summary: string;
  coverImage?: ImageRef;
  /** Enlace externo de inscripción (Meetup, etc.). No hay registro propio (D-06). */
  registrationUrl?: string;
  gallery: ImageRef[];
  /** Contenido de ejemplo, solo en desarrollo. Nunca viene de Sanity. */
  sample?: true;
}

/** Los temas de la comunidad. Título, texto y color de cada uno: `src/lib/temas.ts`. */
export type TemaSlug = 'nube' | 'arquitectura' | 'seguridad' | 'codigo' | 'ia' | 'certificacion';
export type ProjectStatus = 'desarrollo' | 'terminado';

export interface Project {
  _id: string;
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

export interface BoardMember {
  name: string;
  /** Cargo en ese periodo. */
  role: string;
  career?: string;
  /** Solo con autorización de la persona. */
  photo?: ImageRef;
  linkedin?: string;
  github?: string;
}

/** El Core Team de un periodo, en el orden en que se muestra. */
export interface Board {
  /** 2026 o 2026-2027. */
  period: string;
  members: BoardMember[];
}

export interface Partner {
  _id: string;
  name: string;
  logo?: ImageRef;
  url?: string;
}

export interface Metrics {
  /** Personas en Meetup. */
  members?: string;
  /** Seguidores en Instagram. */
  followers?: string;
}

export type { Textos, TextosParciales } from '../i18n/textos';
