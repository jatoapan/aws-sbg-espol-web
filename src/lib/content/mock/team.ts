import type { TeamMember } from '../types';

/** Core Team 2026 (nombres y cargos dados por el grupo). Sin fotos: solo con autorización de cada persona. */
const m = (
  id: number,
  name: string,
  linkedin: string,
  terms: TeamMember['terms'],
): TeamMember => ({
  _id: `member-${id}`,
  lang: 'es',
  name,
  slug: name.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/\s+/g, '-'),
  links: [{ label: 'LinkedIn', url: linkedin }],
  terms,
});

export const teamMembers: TeamMember[] = [
  m(1, 'Derek Guevara', 'https://www.linkedin.com/in/deguevaraceli/', [{ year: 2026, role: 'Leader', order: 1 }]),
  m(2, 'Kevin Maldonado', 'https://www.linkedin.com/in/kfmaldon/', [{ year: 2026, role: 'Leader', order: 2 }]),
  m(3, 'Fulco Pincay', 'https://www.linkedin.com/in/fulco-alexander-pincay-figueroa-555413213/', [{ year: 2026, role: 'Technical Lead', order: 3 }]),
  m(4, 'Darwin Diaz', 'https://www.linkedin.com/in/darwin-diaz-gonz%C3%A1lez/', [{ year: 2026, role: 'Technical Coordinator', order: 4 }]),
  m(5, 'Milena Pazmiño', 'https://www.linkedin.com/in/milena-pazmino-montes/', [{ year: 2026, role: 'Events Director', order: 5 }]),
  m(6, 'José Toapanta', 'https://www.linkedin.com/in/jose-toapanta/', [{ year: 2026, role: 'Events Coordinator', order: 6 }]),
  m(7, 'Annabella Limón', 'https://www.linkedin.com/in/annabella-limon/', [{ year: 2026, role: 'Marketing Director', order: 7 }]),
];
