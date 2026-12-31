import type { Project } from '../types';

/** Proyectos de ejemplo: muestran cómo se verá la sección. La web los rotula (`sample`). */
const samples: Omit<Project, '_id' | 'lang' | 'sample'>[] = [
  {
    title: 'Avisos del campus', slug: 'avisos-del-campus',
    summary: 'Reúne los anuncios de las facultades y te envía solo los que te interesan.',
    temas: ['arquitectura', 'nube'], status: 'desarrollo', date: '2026-11-01',
    about: 'Los anuncios de cada facultad salen por canales distintos y es fácil perder una fecha.\n\nUna función los recoge, los clasifica y publica un evento por cada aviso. Quien se suscribe a un tema recibe un correo cuando hay algo nuevo.',
    team: ['Nombre por confirmar', 'Nombre por confirmar', 'Nombre por confirmar'],
    technologies: ['AWS Lambda', 'Amazon EventBridge', 'Amazon SNS'], images: [],
  },
  {
    title: 'Guardián de costos', slug: 'guardian-de-costos',
    summary: 'Apaga los recursos olvidados de una cuenta de pruebas y avisa por WhatsApp.',
    temas: ['seguridad', 'nube'], status: 'terminado', date: '2026-10-01',
    about: 'Una instancia encendida por error puede gastar en un fin de semana los créditos del semestre.\n\nEl proyecto revisa la cuenta cada noche, etiqueta lo que nadie usa y lo apaga si no hay respuesta.',
    team: ['Nombre por confirmar', 'Nombre por confirmar'],
    technologies: ['Python', 'AWS Budgets'], images: [],
  },
  {
    title: 'Preguntas del reglamento', slug: 'preguntas-del-reglamento',
    summary: 'Responde dudas sobre los reglamentos de la universidad y cita el artículo.',
    temas: ['ia', 'codigo'], status: 'desarrollo', date: '2026-09-01',
    about: 'Los reglamentos son públicos, pero encontrar el artículo que aplica toma tiempo.\n\nEl asistente busca en los documentos, responde en lenguaje claro y enlaza la fuente para que cualquiera la verifique.',
    team: ['Nombre por confirmar', 'Nombre por confirmar'],
    technologies: ['Amazon Bedrock', 'TypeScript'], images: [],
  },
];

export const projects: Project[] = samples.map((project, i) => ({ ...project, _id: `project-${i + 1}`, lang: 'es', sample: true }));
