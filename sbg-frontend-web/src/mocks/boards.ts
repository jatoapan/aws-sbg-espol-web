import type { Board, BoardMember } from '../types/domain';

/** Core Team 2026 (nombres y cargos dados por la comunidad). Sin fotos: solo con autorización de cada persona. */
const m = (name: string, role: string, perfil: string): BoardMember => ({ name, role, linkedin: `https://www.linkedin.com/in/${perfil}/` });

export const boards: Board[] = [
  {
    period: '2026',
    members: [
      m('Derek Guevara', 'Leader', 'deguevaraceli'),
      m('Kevin Maldonado', 'Leader', 'kfmaldon'),
      m('Fulco Pincay', 'Technical Lead', 'fulco-alexander-pincay-figueroa-555413213'),
      m('Darwin Diaz', 'Technical Coordinator', 'darwin-diaz-gonz%C3%A1lez'),
      m('Milena Pazmiño', 'Events Director', 'milena-pazmino-montes'),
      m('José Toapanta', 'Events Coordinator', 'jose-toapanta'),
      m('Annabella Limón', 'Marketing Director', 'annabella-limon'),
    ],
  },
];
