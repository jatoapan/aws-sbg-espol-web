import type { TeamMember } from '../types';

/** Core Team 2026 (nombres y cargos dados por el grupo). Sin fotos: solo con autorización de cada persona. */
const m = (
  id: number,
  name: string,
  terms: TeamMember['terms'],
): TeamMember => ({
  _id: `member-${id}`,
  lang: 'es',
  name,
  slug: name.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/\s+/g, '-'),
  links: [],
  terms,
});

export const teamMembers: TeamMember[] = [
  m(1, 'Derek Guevara', [{ year: 2026, role: 'Leader', order: 1 }]),
  m(2, 'Kevin Maldonado', [{ year: 2026, role: 'Leader', order: 2 }]),
  m(3, 'Fulco Pincay', [{ year: 2026, role: 'Technical Lead', area: 'Technical', order: 3 }]),
  m(4, 'Darwin Diaz', [{ year: 2026, role: 'Technical Coordinator', area: 'Technical', order: 4 }]),
  m(5, 'Milena Pazmiño', [{ year: 2026, role: 'Events Director', area: 'Events', order: 5 }]),
  m(6, 'José Toapanta', [{ year: 2026, role: 'Events Coordinator', area: 'Events', order: 6 }]),
  m(7, 'Annabella Limón', [{ year: 2026, role: 'Marketing Director', area: 'Marketing', order: 7 }]),
];
