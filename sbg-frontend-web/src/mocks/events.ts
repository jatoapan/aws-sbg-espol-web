import type { Event } from '../types/domain';
import { daysFromNow } from './helpers';

/**
 * Un evento por venir (con fecha relativa al build) y uno pasado: lo justo para ver las dos
 * vistas en desarrollo. Todo lo demás de la web es contenido real.
 */
const samples: Omit<Event, 'sample' | 'gallery'>[] = [
  {
    _id: 'event-upcoming', title: 'Construye con IA generativa en AWS', slug: 'construye-con-ia-generativa-en-aws',
    kind: 'taller', audience: 'publico', startsAt: daysFromNow(18, 17), endsAt: daysFromNow(18, 20), place: 'Laboratorio de ejemplo, FIEC',
    summary: 'Taller práctico: armamos un asistente con Amazon Bedrock y lo conectamos a una app web. Trae tu laptop.',
    registrationUrl: 'https://www.meetup.com/aws-sbg-at-polytech-college-of-the-coast-campus-prosperina/',
  },
  {
    _id: 'event-past', title: 'Serverless de cero a producción', slug: 'serverless-de-cero-a-produccion',
    kind: 'charla', audience: 'publico', startsAt: '2026-10-17T23:00:00.000Z', endsAt: '2026-10-18T01:00:00.000Z', place: 'En línea',
    summary: 'Desplegamos APIs sin servidores y aprendimos a vigilar los costos desde el primer día. Grabación: https://example.com/grabacion',
  },
];

/** Todos van marcados como ejemplo (`sample`): no cuentan en las cifras ni salen en buscadores. */
export const events: Event[] = samples.map((event) => ({ gallery: [], ...event, sample: true }));
