import type { Sponsor } from '../types';

/** Aliados iniciales. CIAP: confirmar el nombre completo y el enlace con el grupo. */
export const sponsors: Sponsor[] = [
  { _id: 'sponsor-1', lang: 'es', name: 'ESPOL', slug: 'espol', kind: 'institucional', description: 'Escuela Superior Politécnica del Litoral.', active: true, order: 1 },
  { _id: 'sponsor-2', lang: 'es', name: 'CIAP', slug: 'ciap', kind: 'comunidad', description: 'Club de Inteligencia Artificial.', active: true, order: 2 },
];
