import type { ImageRef } from '../types';

/**
 * Fotos de relleno (temporales) de Wikimedia Commons, sin personas. Se reemplazan por
 * fotos del grupo con autorización de quienes aparecen. Autor y licencia: docs/credits.md
 * y src/lib/placeholder-credits.ts. Los textos alternativos son nuevos: describen la foto.
 */
export const fiecFachada: ImageRef = {
  url: '/images/placeholder/photo-f50041916-960.jpg',
  alt: 'Entrada del edificio de la FIEC, con un mural de mosaico sobre la puerta',
  width: 960,
  height: 539,
  placeholder: true,
};

export const pasilloRacks: ImageRef = {
  url: '/images/placeholder/photo-f120800147-960.jpg',
  alt: 'Pasillo de un centro de datos entre dos filas de racks blancos',
  width: 960,
  height: 640,
  placeholder: true,
};
