import type { SiteSettings } from '../types';

/**
 * Datos de ejemplo. Los enlaces y el correo con "TODO" se reemplazan en el Studio
 * de Sanity, no aquí (ver docs/sanity-setup.md). El dominio `.invalid` garantiza que
 * un marcador olvidado nunca apunte a un sitio real.
 */
export const siteSettings: SiteSettings = {
  lang: 'es',
  name: 'AWS Student Builder Group at ESPOL',
  shortName: 'SBG ESPOL',
  university: 'Escuela Superior Politécnica del Litoral',
  city: 'Guayaquil',
  foundedYear: 2026,
  description:
    'Grupo estudiantil de ESPOL que aprende AWS construyendo: talleres prácticos, charlas y proyectos en la nube en Guayaquil.',
    social: {
    meetup: 'https://www.meetup.com/aws-sbg-at-polytech-college-of-the-coast-campus-prosperina/',
    whatsapp: 'https://chat.whatsapp.com/Ek8cwkm5bzTHfHSKfUXvAg',
    instagram: 'https://www.instagram.com/aws.sbg.espol/',
    linkedin: 'https://www.linkedin.com/company/student-builder-group-at-espol',
  },
  currentTermYear: 2026,
  hero: {
    eyebrow: 'Comunidad de estudiantes politécnicos',
    title: 'Aprendemos la nube construyendo',
    lead: 'Estudiantes politécnicos apasionados por el Cloud Computing. Colaboramos, aprendemos y nos apoyamos para llegar más lejos en equipo.',
    primaryCta: { label: 'Únete al grupo', url: '/unete/' },
    secondaryCta: { label: 'Ver eventos', url: '/eventos/' },
  },
  pillars: [
    {
      icon: 'build',
      title: 'Talleres prácticos',
      text: 'Cada sesión termina con algo desplegado en tu propia cuenta: una API, un sitio, un pipeline.',
    },
    {
      icon: 'talk',
      title: 'Charlas de la comunidad',
      text: 'Estudiantes y profesionales cuentan lo que construyeron, lo que falló y cómo lo resolvieron.',
    },
    {
      icon: 'certify',
      title: 'Ruta a la certificación',
      text: 'Grupos de estudio para las certificaciones de AWS, con simulacros y material del grupo.',
    },
    {
      icon: 'community',
      title: 'Red entre carreras',
      text: 'Computación, electrónica, industrial o diseño: la nube se aprende mejor con gente distinta.',
    },
  ],
  about: {
    title: 'Un grupo hecho por estudiantes, para estudiantes',
    body: 'Formamos parte del programa AWS Student Builder Groups. Nos reunimos en el campus Gustavo Galindo para aprender servicios de la nube con las manos en el teclado. No necesitas experiencia previa: solo curiosidad y ganas de construir.',
    stats: [
      { value: '7', label: 'personas en el Core Team' },
      { value: '24 may', label: 'fundación, 2026' },
      { value: '4', label: 'comunidades donde nos encuentras' },
    ],
  },
  faq: [
    {
      question: '¿Necesito saber programar para unirme?',
      answer: 'No. Hay sesiones introductorias pensadas para quien recién empieza, y otras más técnicas para quien ya tiene base.',
    },
    {
      question: '¿Tiene costo?',
      answer: 'No. Los eventos del grupo son gratuitos para estudiantes.',
    },
    {
      question: '¿Debo estudiar en ESPOL?',
      answer: 'El grupo nace en ESPOL, pero la mayoría de eventos están abiertos a estudiantes de otras universidades.',
    },
    {
      question: '¿Cómo me entero de los próximos eventos?',
      answer: 'Publicamos todo en Meetup y en nuestra comunidad de WhatsApp. Los enlaces están en la sección Únete.',
    },
  ],
  join: {
    title: 'Súmate al próximo encuentro',
    text: 'Inscríbete en Meetup para recibir cada convocatoria, entra a la comunidad de WhatsApp y síguenos en Instagram.',
  },
};
