/**
 * Modelo de contenido del sitio: el mismo del panel de CIAP (D-34).
 *
 * Es lo que entregan `lib/data/sanity/` y `mocks/`, ya listo para mostrar: imágenes con URL, referencias
 * resueltas y direcciones calculadas. Al cambiar un campo, actualiza también `sbg-cms/schemas/`,
 * la consulta en `lib/data/sanity/` y `mocks/` (D-11).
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
  /** Punto que nunca debe recortarse, para `object-position`: «40% 20%». */
  focus?: string;
  /** Autor y licencia, si la licencia pide mostrarlos. */
  credit?: string;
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
  /** Enlace externo de inscripción (Meetup, etc.). No hay registro propio (D-06). */
  registrationUrl?: string;
  /** La primera es la principal: el afiche o la mejor foto. */
  photos: ImageRef[];
  /** Contenido de ejemplo, solo en desarrollo. Nunca viene de Sanity. */
  sample?: true;
}

/** Los temas de la comunidad. Título, texto y color de cada uno: `src/lib/topics.ts`. */
export type TemaSlug = 'nube' | 'arquitectura' | 'seguridad' | 'codigo' | 'ia' | 'certificacion';
export type ProjectStatus = 'desarrollo' | 'terminado';

/** Quien firma un proyecto. La foto sale de su ficha en Personas. */
export interface Autor {
  name: string;
  photo?: ImageRef;
}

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
  team: Autor[];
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

/** Lo que la portada toma del editor, aparte de sus textos. */
export interface Portada {
  /** Personas en Meetup. */
  members?: string;
  /** Seguidores en Instagram. */
  followers?: string;
  /** `_id` de los proyectos destacados, en su orden. */
  destacados: string[];
  /** Las fotos elegidas para los muros. */
  fotos: ImageRef[];
}

export type { Textos, TextosParciales } from '../config/texts';
