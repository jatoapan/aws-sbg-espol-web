import type { TeamMember } from '../types';

/** Personas ficticias. Sin fotos: en la web real, solo con autorización de cada persona. */
const m = (
  id: number,
  name: string,
  career: string,
  terms: TeamMember['terms'],
  bio?: string,
): TeamMember => ({
  _id: `member-${id}`,
  lang: 'es',
  name,
  slug: name.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/\s+/g, '-'),
  career,
  bio,
  links: [{ label: 'LinkedIn', url: 'https://example.com/' }],
  terms,
});

export const teamMembers: TeamMember[] = [
  m(1, 'Andrea Morales', 'Ing. en Computación', [
    { year: 2025, role: 'Coordinación de contenido', order: 3 },
    { year: 2026, role: 'Líder', order: 1 },
  ], 'Le gusta romper cosas en entornos de prueba para entender cómo funcionan.'),
  m(2, 'Diego Paredes', 'Telemática', [{ year: 2026, role: 'Co-líder', order: 2 }]),
  m(3, 'Valeria Cedeño', 'Ing. Industrial', [{ year: 2026, role: 'Coordinación de eventos', area: 'Eventos', order: 3 }]),
  m(4, 'Mateo Villacís', 'Electrónica y Automatización', [{ year: 2026, role: 'Coordinación técnica', area: 'Contenido', order: 4 }]),
  m(5, 'Sofía Andrade', 'Diseño de Productos', [{ year: 2026, role: 'Diseño y comunicación', area: 'Comunicación', order: 5 }]),
  m(6, 'Joel Bajaña', 'Ing. en Computación', [{ year: 2026, role: 'Alianzas', area: 'Relaciones', order: 6 }]),
  m(7, 'Daniela Loor', 'Ciencia de Datos', [{ year: 2026, role: 'Grupos de estudio', area: 'Contenido', order: 7 }]),
  m(8, 'Kevin Zambrano', 'Ing. en Computación', [
    { year: 2025, role: 'Líder fundador', order: 1 },
  ]),
  m(9, 'Paula Mendoza', 'Telemática', [{ year: 2025, role: 'Co-líder', order: 2 }]),
  m(10, 'Luis Carrasco', 'Ing. Mecánica', [{ year: 2025, role: 'Logística', area: 'Eventos', order: 4 }]),
];
