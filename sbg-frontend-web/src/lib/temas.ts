/**
 * Los temas del grupo: los de sus charlas y talleres. Cada uno usa un color del logo.
 * Fijos en el código porque el diseño depende de ellos. Al cambiar uno, actualiza también
 * la lista de `sbg-cms/schemas/options.ts`.
 */
import type { EventKind, TemaSlug } from '../types/domain';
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

/** Color y figura de cada categoría de evento. Son las mismas categorías que usa CIAP (D-35). */
export const tipoDeEvento: Record<EventKind, { label: string; tono: Tono; figura: Silueta }> = {
  taller: { label: 'Taller', tono: 'verde', figura: 'portatil' },
  curso: { label: 'Curso o bootcamp', tono: 'verde', figura: 'birrete' },
  charla: { label: 'Charla o panel', tono: 'azul', figura: 'microfono' },
  competencia: { label: 'Hackathon o concurso', tono: 'violeta', figura: 'cohete' },
  jornada: { label: 'Conferencia o jornada', tono: 'naranja', figura: 'boleto' },
  feria: { label: 'Feria o exposición', tono: 'naranja', figura: 'globo' },
  visita: { label: 'Visita técnica', tono: 'azul', figura: 'pin' },
  presentacion: { label: 'Presentación de proyectos', tono: 'violeta', figura: 'foco' },
  induccion: { label: 'Inducción', tono: 'rosa', figura: 'mochila' },
  reconocimiento: { label: 'Reconocimiento', tono: 'naranja', figura: 'trofeo' },
  integracion: { label: 'Integración', tono: 'rosa', figura: 'mensaje' },
  social: { label: 'Labor social', tono: 'rosa', figura: 'corazon' },
  otra: { label: 'Otra actividad', tono: 'azul', figura: 'calendario' },
};

/** Solo los tipos que tienen algo que mostrar, en su orden habitual. */
export const tiposUsados = (items: { kind: EventKind }[]) =>
  (Object.keys(tipoDeEvento) as EventKind[])
    .filter((kind) => items.some((item) => item.kind === kind))
    .map((kind) => ({ value: kind, label: tipoDeEvento[kind].label }));
