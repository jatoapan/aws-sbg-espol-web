import type { Event, SponsorSummary } from '../types';
import { daysFromNow, paragraphs } from './helpers';
import { sponsors } from './sponsors';

const partner = (slug: string): SponsorSummary => {
  const { _id, name, kind, logo, url } = sponsors.find((s) => s.slug === slug)!;
  return { _id, name, slug, kind, logo, url };
};

/**
 * Un evento por venir (con fecha relativa al build) y uno pasado con material: lo justo para ver las dos
 * vistas en desarrollo. Todo lo demás de la web es contenido real.
 */
const samples: (Omit<Event, 'resources'> & Partial<Pick<Event, 'resources'>>)[] = [
  {
    _id: 'event-upcoming', lang: 'es', title: 'Construye con IA generativa en AWS', slug: 'ia-generativa-en-aws',
    startsAt: daysFromNow(18, 17), endsAt: daysFromNow(18, 20),
    summary: 'Taller práctico: armamos un asistente con Amazon Bedrock y lo conectamos a una app web.',
    format: 'presencial', kind: 'taller', speakers: [],
    venue: { name: 'Auditorio de ejemplo, Campus Gustavo Galindo', address: 'Km 30.5 vía Perimetral, Guayaquil' },
    registrationUrl: 'https://www.meetup.com/aws-sbg-at-polytech-college-of-the-coast-campus-prosperina/',
    isMilestone: false, showOnHome: true, tags: ['Bedrock', 'IA generativa'],
    body: paragraphs('Trae tu laptop. Te guiamos para crear una cuenta, usar créditos de forma segura y desplegar tu primer asistente.'),
    gallery: [], program: [], partners: [partner('espol')],
  },
  {
    _id: 'event-6', lang: 'es', title: 'Serverless de cero a producción', slug: 'serverless-de-cero', 
    startsAt: '2026-10-17T23:00:00.000Z', endsAt: '2026-10-18T01:00:00.000Z',
    summary: 'Desplegamos APIs sin servidores y aprendimos a vigilar los costos desde el primer día.',
    format: 'presencial', kind: 'charla', speakers: [{ name: 'Persona invitada', role: 'Estudiante de Computación', organization: 'ESPOL' }], venue: { name: 'Laboratorio de ejemplo, FIEC' },
    isMilestone: false, showOnHome: true, attendees: 64, tags: ['Lambda', 'Serverless'],
    resources: [
      { kind: 'grabacion', url: 'https://example.com/grabacion' },
      { kind: 'diapositivas', url: 'https://example.com/diapositivas' },
      { kind: 'codigo', url: 'https://example.com/codigo' },
    ],
    body: paragraphs('Una tarde de manos al teclado con Lambda, API Gateway y DynamoDB.'),
    gallery: [], program: [], partners: [partner('ciap')],
  },
];

/** Todos van marcados como ejemplo: la web los rotula. */
export const events: Event[] = samples.map((event) => ({ resources: [], ...event, sample: true }));
