import type { Sponsor } from '../types';

/** Aliados iniciales. CIAP: confirmar el nombre completo con el grupo. */
export const sponsors: Sponsor[] = [
  { _id: 'sponsor-1', lang: 'es', name: 'ESPOL', slug: 'espol', kind: 'institucional', url: 'https://www.instagram.com/espol1/', description: 'Escuela Superior Politécnica del Litoral.', active: true, order: 1 },
  { _id: 'sponsor-2', lang: 'es', name: 'CIAP', slug: 'ciap', kind: 'comunidad', url: 'https://www.instagram.com/ciap_espol/', description: 'Club de Inteligencia Artificial.', active: true, order: 2 },
];
