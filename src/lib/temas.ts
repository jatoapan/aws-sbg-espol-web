/**
 * Los temas del grupo: los de sus charlas y talleres. Cada uno usa un color del logo.
 * Fijos en el código porque el diseño depende de ellos. Al cambiar uno, actualiza también
 * la lista de `studio/schemaTypes/project.ts`.
 */
import type { EventKind, TemaSlug } from './content/types';
import type { Silueta } from './marca/figuras';

export type Tono = 'naranja' | 'verde' | 'azul' | 'violeta' | 'rosa' | 'blanco';

export interface Tema {
  slug: TemaSlug;
  title: string;
  /** Para filtros y etiquetas. */
  short: string;
  text: string;
  topics: string;
  /** Primera lectura, en español. */
  start: { label: string; href: string };
  tono: Tono;
  figura: Silueta;
}

export const temas: Tema[] = [
  { slug: 'nube', title: 'Fundamentos de la nube', short: 'Nube', text: 'Qué servicio usar, cuánto cuesta y cómo se conectan entre sí las piezas de una aplicación.', topics: 'Cómputo, almacenamiento, redes, bases de datos', start: { label: 'Qué es la computación en la nube', href: 'https://aws.amazon.com/es/what-is-cloud-computing/' }, tono: 'azul', figura: 'nube' },
  { slug: 'arquitectura', title: 'Serverless y arquitectura', short: 'Serverless', text: 'Sistemas que reaccionan a eventos y crecen solo cuando hace falta.', topics: 'Funciones, eventos, contenedores', start: { label: 'Serverless en AWS', href: 'https://aws.amazon.com/es/serverless/' }, tono: 'naranja', figura: 'rayo' },
  { slug: 'seguridad', title: 'Seguridad', short: 'Seguridad', text: 'Dar el acceso justo y responder a tiempo cuando algo falla.', topics: 'Accesos, monitoreo, respuesta automática', start: { label: 'Buenas prácticas de accesos', href: 'https://docs.aws.amazon.com/es_es/IAM/latest/UserGuide/best-practices.html' }, tono: 'rosa', figura: 'candado' },
  { slug: 'codigo', title: 'Código abierto', short: 'Código abierto', text: 'Trabajar en equipo sobre un mismo código y contribuir a proyectos de otros.', topics: 'Git, licencias, contribuciones', start: { label: 'Cómo contribuir a un proyecto', href: 'https://opensource.guide/es/how-to-contribute/' }, tono: 'verde', figura: 'rama' },
  { slug: 'ia', title: 'IA para construir', short: 'IA', text: 'Usar modelos y asistentes para programar mejor, entendiendo lo que hacen.', topics: 'IA generativa, agentes, herramientas de desarrollo', start: { label: 'Qué es la IA generativa', href: 'https://aws.amazon.com/es/what-is/generative-ai/' }, tono: 'violeta', figura: 'robot' },
  { slug: 'certificacion', title: 'Certificaciones', short: 'Certificación', text: 'Nos acompañamos para preparar los exámenes de AWS.', topics: 'Cloud Practitioner, Solutions Architect', start: { label: 'Cuál elegir primero', href: '/aprende/certificaciones/' }, tono: 'blanco', figura: 'medalla' },
];

const porSlug = new Map(temas.map((tema) => [tema.slug, tema]));
/** Un tema desconocido (borrado del código) cuenta como «nube» en vez de romper el build. */
export const temaDe = (slug: TemaSlug | undefined): Tema => (slug && porSlug.get(slug)) || temas[0]!;

/** Color y figura de cada tipo de evento. */
export const tipoDeEvento: Record<EventKind | 'noticia', { label: string; tono: Tono; figura: Silueta }> = {
  taller: { label: 'Taller', tono: 'verde', figura: 'portatil' },
  charla: { label: 'Charla', tono: 'azul', figura: 'microfono' },
  hackathon: { label: 'Hackathon', tono: 'violeta', figura: 'cohete' },
  meetup: { label: 'Meetup', tono: 'rosa', figura: 'mensaje' },
  externo: { label: 'Evento externo', tono: 'naranja', figura: 'boleto' },
  otro: { label: 'Evento', tono: 'azul', figura: 'calendario' },
  noticia: { label: 'Noticia', tono: 'naranja', figura: 'megafono' },
};

/** Solo los tipos que tienen algo que mostrar, en su orden habitual. */
export const tiposUsados = (items: { kind: EventKind | 'noticia' }[]) =>
  (Object.keys(tipoDeEvento) as (EventKind | 'noticia')[])
    .filter((kind) => items.some((item) => item.kind === kind))
    .map((kind) => ({ value: kind, label: tipoDeEvento[kind].label }));
