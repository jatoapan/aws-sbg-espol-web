import type { NewsPost } from '../types';
import { paragraphs } from './helpers';

export const news: NewsPost[] = [
  {
    _id: 'news-3', lang: 'es', title: 'Abrimos los grupos de estudio para el segundo semestre', slug: 'grupos-de-estudio-segundo-semestre',
    publishedAt: '2026-10-28T15:00:00.000Z',
    excerpt: 'Tres grupos, tres certificaciones y sesiones semanales en el campus. Las inscripciones van por Meetup.',
    body: paragraphs(
      'Este semestre arrancan grupos para Cloud Practitioner, Solutions Architect Associate y AI Practitioner.',
      'Cada grupo se reúne una vez por semana y hace un simulacro al cierre de cada mes.',
    ),
  },
  {
    _id: 'news-2', lang: 'es', title: 'Así fue el taller de contenedores', slug: 'asi-fue-taller-contenedores',
    publishedAt: '2026-08-25T15:00:00.000Z',
    excerpt: 'Más de ochenta personas, en sala y en línea, desplegaron su primera app en ECS Fargate.',
    body: paragraphs('Fue nuestro primer evento híbrido. Compartimos el repositorio del taller para que puedas repetirlo en casa.'),
    relatedEvent: { title: 'Taller de contenedores', slug: 'taller-contenedores', startsAt: '2026-08-22T22:00:00.000Z' },
  },
  {
    _id: 'news-1', lang: 'es', title: 'Nuevo Core Team 2026', slug: 'nuevo-core-team-2026',
    publishedAt: '2026-01-10T15:00:00.000Z',
    excerpt: 'Conoce a las siete personas que coordinan el grupo este año y qué planean.',
    body: paragraphs('El Core Team 2026 se enfoca en talleres prácticos y en abrir grupos de estudio para certificaciones.'),
  },
];
