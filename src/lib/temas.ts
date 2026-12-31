/**
 * Los temas del grupo: los de sus charlas y talleres. Cada uno usa un color del logo.
 * Fijos en el código porque el diseño depende de ellos. Al cambiar uno, actualiza también
 * la lista de `studio/schemaTypes/project.ts` y las figuras (`scripts/figuras.mjs`).
 */
import type { EventKind, TemaSlug } from './content/types';
import type { Figura } from './tablero/figuras';

export type Tono = 'naranja' | 'verde' | 'azul' | 'violeta' | 'rosa' | 'blanco';

export interface Tema {
  slug: TemaSlug;
  title: string;
  /** Para filtros y etiquetas. */
  short: string;
  text: string;
  topics: string;
  tono: Tono;
}

export const temas: Tema[] = [
  { slug: 'nube', title: 'Fundamentos de la nube', short: 'Nube', text: 'Qué servicio usar, cuánto cuesta y cómo se conectan entre sí las piezas de una aplicación.', topics: 'Cómputo, almacenamiento, redes, bases de datos', tono: 'azul' },
  { slug: 'arquitectura', title: 'Serverless y arquitectura', short: 'Serverless', text: 'Sistemas que reaccionan a eventos y crecen solo cuando hace falta.', topics: 'Funciones, eventos, contenedores', tono: 'naranja' },
  { slug: 'seguridad', title: 'Seguridad', short: 'Seguridad', text: 'Dar el acceso justo y responder a tiempo cuando algo falla.', topics: 'Accesos, monitoreo, respuesta automática', tono: 'rosa' },
  { slug: 'codigo', title: 'Código abierto', short: 'Código abierto', text: 'Trabajar en equipo sobre un mismo código y contribuir a proyectos de otros.', topics: 'Git, licencias, contribuciones', tono: 'verde' },
  { slug: 'ia', title: 'IA para construir', short: 'IA', text: 'Usar modelos y asistentes para programar mejor, entendiendo lo que hacen.', topics: 'IA generativa, agentes, herramientas de desarrollo', tono: 'violeta' },
  { slug: 'certificacion', title: 'Certificaciones', short: 'Certificación', text: 'Nos acompañamos para preparar los exámenes de AWS.', topics: 'Cloud Practitioner, Solutions Architect', tono: 'blanco' },
];

const porSlug = new Map(temas.map((tema) => [tema.slug, tema]));
/** Un tema desconocido (borrado del código) cuenta como «nube» en vez de romper el build. */
export const temaDe = (slug: TemaSlug | undefined): Tema => (slug && porSlug.get(slug)) || temas[0]!;

/** Color y figura de cada tipo de evento. */
export const tipoDeEvento: Record<EventKind | 'noticia', { label: string; tono: Tono; figura: Figura }> = {
  taller: { label: 'Taller', tono: 'verde', figura: 'taller' },
  charla: { label: 'Charla', tono: 'azul', figura: 'charla' },
  hackathon: { label: 'Hackathon', tono: 'violeta', figura: 'hackathon' },
  meetup: { label: 'Meetup', tono: 'rosa', figura: 'meetup' },
  externo: { label: 'Evento externo', tono: 'naranja', figura: 'externo' },
  otro: { label: 'Evento', tono: 'azul', figura: 'eventos' },
  noticia: { label: 'Noticia', tono: 'naranja', figura: 'noticias' },
};

/** Solo los tipos que tienen algo que mostrar, en su orden habitual. */
export const tiposUsados = (items: { kind: EventKind | 'noticia' }[]) =>
  (Object.keys(tipoDeEvento) as (EventKind | 'noticia')[])
    .filter((kind) => items.some((item) => item.kind === kind))
    .map((kind) => ({ value: kind, label: tipoDeEvento[kind].label }));
