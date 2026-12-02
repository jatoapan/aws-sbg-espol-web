import type { Sponsor } from '../types';

/** Organizaciones ficticias: no usar nombres ni logos reales sin un acuerdo. */
export const sponsors: Sponsor[] = [
  { _id: 'sponsor-1', lang: 'es', name: 'Nube Litoral (ejemplo)', slug: 'nube-litoral', kind: 'sponsor', url: 'https://example.com/', description: 'Empresa ficticia de ejemplo.', active: true, order: 1 },
  { _id: 'sponsor-2', lang: 'es', name: 'Club de Robótica (ejemplo)', slug: 'club-robotica', kind: 'aliado', url: 'https://example.com/', description: 'Club estudiantil ficticio.', active: true, order: 2 },
  { _id: 'sponsor-3', lang: 'es', name: 'Comunidad Dev Guayaquil (ejemplo)', slug: 'comunidad-dev-gye', kind: 'comunidad', url: 'https://example.com/', active: true, order: 3 },
  { _id: 'sponsor-4', lang: 'es', name: 'Laboratorio de Software (ejemplo)', slug: 'laboratorio-software', kind: 'institucional', active: true, order: 4 },
  { _id: 'sponsor-5', lang: 'es', name: 'Aliado anterior (ejemplo)', slug: 'aliado-anterior', kind: 'aliado', active: false, order: 9 },
];
