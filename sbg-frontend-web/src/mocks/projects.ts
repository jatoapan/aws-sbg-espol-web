import type { Project } from '../types/domain';

/** Dos proyectos de ejemplo: muestran cómo se verá la sección. Solo salen en desarrollo. */
const samples: Omit<Project, '_id' | 'sample'>[] = [
  {
    title: 'Avisos del campus', slug: 'avisos-del-campus',
    summary: 'Reúne los anuncios de las facultades y te envía solo los que te interesan.',
    temas: ['arquitectura', 'nube'], status: 'desarrollo', date: '2026-11-01',
    about: 'Los anuncios de cada facultad salen por canales distintos y es fácil perder una fecha.\n\nUna función los recoge, los clasifica y publica un evento por cada aviso. Quien se suscribe a un tema recibe un correo cuando hay algo nuevo.',
    team: [{ name: 'Nombre por confirmar' }, { name: 'Nombre por confirmar' }, { name: 'Nombre por confirmar' }],
    technologies: ['AWS Lambda', 'Amazon EventBridge', 'Amazon SNS'], images: [],
  },
  {
    title: 'Guardián de costos', slug: 'guardian-de-costos',
    summary: 'Apaga los recursos olvidados de una cuenta de pruebas y avisa por WhatsApp.',
    temas: ['seguridad', 'nube'], status: 'terminado', date: '2026-10-01',
    about: 'Una instancia encendida por error puede gastar en un fin de semana los créditos del semestre.\n\nEl proyecto revisa la cuenta cada noche, etiqueta lo que nadie usa y lo apaga si no hay respuesta.',
    team: [{ name: 'Nombre por confirmar' }, { name: 'Nombre por confirmar' }],
    technologies: ['Python', 'AWS Budgets'], images: [],
  },
];

export const projects: Project[] = samples.map((project, i) => ({ ...project, _id: `project-${i + 1}`, sample: true }));
