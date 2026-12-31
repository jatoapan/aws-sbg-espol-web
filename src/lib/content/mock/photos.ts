import type { ImageRef } from '../types';

/**
 * Fotos de banco (Unsplash) para ver en desarrollo cómo queda la web con más fotos. No son de la
 * comunidad: nunca llegan al sitio publicado. Se reemplazan solas al subir fotos a cada evento.
 */
const foto = (name: string, alt: string): ImageRef => ({ url: `/images/placeholder/${name}-1600.jpg`, alt, width: 1600, height: 1067, sample: true });

export const photos: ImageRef[] = [
  foto('ayuda', 'Dos personas resuelven un problema frente a una laptop'),
  foto('charla', 'Una persona da una charla en un aula llena'),
  foto('equipo', 'Un grupo programa alrededor de una mesa'),
  foto('conversatorio', 'Público en un conversatorio'),
  foto('risas', 'Tres personas se ríen frente a una laptop'),
  foto('auditorio', 'Público sentado en un auditorio'),
  foto('ideas', 'Una persona ordena ideas con notas en la pared'),
  foto('taller', 'Sala con personas trabajando en sus computadoras'),
  foto('servidores', 'Una persona con una laptop junto a un pasillo de servidores'),
  foto('presentacion', 'Presentación en una pantalla grande frente al público'),
  foto('manos', 'Manos que explican una idea junto a una laptop'),
  foto('amigos', 'Un grupo de amigos de espaldas, abrazados'),
];
