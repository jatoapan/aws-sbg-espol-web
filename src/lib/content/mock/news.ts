import type { NewsPost } from '../types';
import { paragraphs } from './helpers';

export const news: NewsPost[] = [
  {
    _id: 'news-3', lang: 'es', title: 'Abrimos los grupos de estudio para el segundo semestre', slug: 'grupos-de-estudio-segundo-semestre',
    publishedAt: '2026-10-28T15:00:00.000Z',
    excerpt: 'Anunciaremos los grupos de estudio por nuestros canales.',
    body: paragraphs('Las inscripciones y los horarios se publican en Meetup y en nuestra comunidad de WhatsApp.'),
  },
  {
    _id: 'news-2', lang: 'es', title: 'Así fue el taller de contenedores', slug: 'asi-fue-taller-contenedores',
    publishedAt: '2026-08-25T15:00:00.000Z',
    excerpt: 'Resumen del taller de contenedores.',
    body: paragraphs('Resumen del taller de contenedores del grupo.'),
    relatedEvent: { title: 'Taller de contenedores', slug: 'taller-contenedores', startsAt: '2026-08-22T22:00:00.000Z' },
  },
  {
    _id: 'news-1', lang: 'es', title: 'Nuevo Core Team 2026', slug: 'nuevo-core-team-2026',
    publishedAt: '2026-05-26T15:00:00.000Z',
    excerpt: 'Conoce a las siete personas que coordinan el grupo este año.',
    body: paragraphs('El Core Team 2026 organiza los eventos del grupo.'),
  },
];
