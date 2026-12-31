import type { NewsPost } from '../types';
import { paragraphs } from './helpers';

export const news: NewsPost[] = [
  {
    _id: 'news-1', lang: 'es', title: 'Nuevo Core Team 2026', slug: 'nuevo-core-team-2026',
    publishedAt: '2026-05-26T15:00:00.000Z',
    excerpt: 'Conoce a las siete personas que coordinan el grupo este año.',
    body: paragraphs('El Core Team 2026 organiza los eventos del grupo.'),
  },
];
