import type { Event, SponsorSummary } from '../types';
import { daysFromNow, paragraphs } from './helpers';
import { conmutadorCables, fiecFachada, guayasDesdeSantaAna, lasPenas, pasilloRacks, placaCircuito } from './images';
import { sponsors } from './sponsors';

const partner = (slug: string): SponsorSummary => {
  const { _id, name, kind, logo, url } = sponsors.find((s) => s.slug === slug)!;
  return { _id, name, slug, kind, logo, url };
};

/**
 * Eventos de ejemplo. El primero siempre es futuro (fecha relativa al build) para
 * que la sección "Próximo evento" tenga algo que mostrar en desarrollo.
 * Dos eventos llevan fotos de relleno (mock/images.ts, docs/credits.md).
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
    _id: 'event-upcoming-2', lang: 'es', title: 'Costos bajo control desde el primer día', slug: 'costos-bajo-control',
    startsAt: daysFromNow(32, 19), endsAt: daysFromNow(32, 20),
    summary: 'Presupuestos, alertas y etiquetas para experimentar sin sorpresas en la factura.',
    format: 'virtual', kind: 'charla', speakers: [], isMilestone: false, showOnHome: true, tags: ['Costos'],
    gallery: [], program: [], partners: [],
  },
  {
    _id: 'event-upcoming-3', lang: 'es', title: 'Reto de un día: tu primera app serverless', slug: 'reto-app-serverless',
    startsAt: daysFromNow(47, 9), endsAt: daysFromNow(47, 17),
    summary: 'Equipos de tres personas, un problema del campus y ocho horas para desplegar una solución.',
    format: 'hibrido', kind: 'hackathon', speakers: [], venue: { name: 'Laboratorio de ejemplo, FIEC' },
    isMilestone: false, showOnHome: true, tags: ['Serverless'],
    gallery: [], program: [], partners: [partner('ciap')],
  },
  {
    _id: 'event-6', lang: 'es', title: 'Serverless de cero a producción', slug: 'serverless-de-cero', 
    startsAt: '2026-10-17T23:00:00.000Z', endsAt: '2026-10-18T01:00:00.000Z',
    summary: 'Desplegamos APIs sin servidores y aprendimos a vigilar los costos desde el primer día.',
    format: 'presencial', kind: 'charla', speakers: [{ name: 'Persona invitada', role: 'Estudiante de Computación', organization: 'ESPOL' }], venue: { name: 'Laboratorio de ejemplo, FIEC' },
    coverImage: pasilloRacks,
    isMilestone: false, showOnHome: true, attendees: 64, tags: ['Lambda', 'Serverless'],
    resources: [
      { kind: 'grabacion', url: 'https://example.com/grabacion' },
      { kind: 'diapositivas', url: 'https://example.com/diapositivas' },
      { kind: 'codigo', url: 'https://example.com/codigo' },
    ],
    body: paragraphs('Una tarde de manos al teclado con Lambda, API Gateway y DynamoDB.'),
    gallery: [pasilloRacks], program: [], partners: [partner('ciap')],
  },
  {
    _id: 'event-5', lang: 'es', title: 'Taller de contenedores', slug: 'taller-contenedores',
    startsAt: '2026-08-22T22:00:00.000Z',
    summary: 'Docker, ECR y ECS Fargate en un solo taller, con una app de ejemplo del grupo.',
    format: 'hibrido', kind: 'taller', speakers: [], venue: { name: 'Sala de ejemplo, Biblioteca Central' },
    coverImage: fiecFachada,
    isMilestone: true, milestoneLabel: 'Primer evento híbrido del grupo',
    showOnHome: true, attendees: 85, tags: ['Contenedores', 'ECS'],
    gallery: [fiecFachada], program: [], partners: [],
  },
  {
    _id: 'event-4', lang: 'es', title: 'Noche de certificaciones', slug: 'noche-de-certificaciones',
    startsAt: '2026-06-12T23:00:00.000Z',
    summary: 'Personas certificadas contaron cómo estudiaron y armamos grupos de estudio por examen.',
    format: 'presencial', kind: 'taller', speakers: [], isMilestone: true, milestoneLabel: 'Arrancan los grupos de estudio',
    coverImage: lasPenas,
    showOnHome: true, attendees: 52, tags: ['Certificación'],
    gallery: [lasPenas, conmutadorCables], program: [], partners: [],
  },
  {
    _id: 'event-3', lang: 'es', title: 'Datos en tiempo real desde el campus', slug: 'datos-tiempo-real',
    startsAt: '2026-09-19T22:00:00.000Z',
    summary: 'Sensores, streaming y un tablero en vivo: un caso armado con datos del propio campus.',
    format: 'presencial', kind: 'taller', speakers: [], coverImage: placaCircuito, isMilestone: false, showOnHome: true, attendees: 38, tags: ['IoT', 'Kinesis'],
    gallery: [placaCircuito], program: [], partners: [partner('ciap')],
  },
  {
    _id: 'event-2', lang: 'es', title: 'Introducción a la nube de AWS', slug: 'introduccion-a-la-nube',
    startsAt: '2026-07-11T22:00:00.000Z',
    summary: 'La primera sesión abierta: qué es la nube, cómo crear una cuenta y cómo no gastar de más.',
    format: 'presencial', kind: 'taller', speakers: [], isMilestone: true, milestoneLabel: 'Primera sesión abierta a todo el campus',
    coverImage: guayasDesdeSantaAna,
    showOnHome: true, attendees: 120, tags: ['Fundamentos'],
    gallery: [guayasDesdeSantaAna], program: [], partners: [partner('espol')],
  },
  {
    _id: 'event-1', lang: 'es', title: 'Lanzamiento del grupo', slug: 'lanzamiento-del-grupo',
    startsAt: '2026-05-24T22:00:00.000Z',
    summary: 'Presentamos el grupo, su Core Team y el plan del primer año.',
    format: 'presencial', kind: 'taller', speakers: [], isMilestone: true, milestoneLabel: 'Nace el SBG en ESPOL',
    showOnHome: true, attendees: 70, tags: ['Comunidad'],
    gallery: [], program: [], partners: [],
  },
  {
    _id: 'event-externo', lang: 'es', title: 'Participamos en un encuentro de la comunidad cloud', slug: 'encuentro-comunidad-cloud',
    startsAt: '2026-06-13T15:00:00.000Z', endsAt: '2026-06-13T22:00:00.000Z',
    summary: 'Evento de ejemplo: así se verá un evento organizado por otra comunidad en el que participó el grupo.',
    format: 'presencial', kind: 'externo', organizer: 'Comunidad organizadora (ejemplo)', speakers: [],
    venue: { name: 'Sede de ejemplo, Guayaquil' },
    isMilestone: false, showOnHome: false, tags: ['Comunidad'],
    body: paragraphs('Fuimos como grupo a conocer otras comunidades y a compartir lo que hacemos.'),
    gallery: [], program: [], partners: [],
  },
];

/** Todos van marcados como ejemplo: la web los rotula. */
export const events: Event[] = samples.map((event) => ({ resources: [], ...event, sample: true }));
