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
    'Comunidad de estudiantes de ESPOL que aprende AWS construyendo: talleres prácticos, charlas y proyectos en la nube en Guayaquil.',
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
    primaryCta: { label: 'Únete a la comunidad', url: '/unete/' },
    secondaryCta: { label: 'Ver eventos', url: '/eventos/' },
  },
  pillars: [
    {
      icon: 'build',
      title: 'Talleres prácticos',
      text: 'Aprendemos AWS construyendo, con las manos en la nube.',
    },
    {
      icon: 'talk',
      title: 'Charlas de la comunidad',
      text: 'Estudiantes y profesionales comparten lo que han construido.',
    },
    {
      icon: 'certify',
      title: 'Ruta a la certificación',
      text: 'Nos apoyamos para prepararnos para las certificaciones de AWS.',
    },
    {
      icon: 'community',
      title: 'Red entre carreras',
      text: 'Estudiantes politécnicos de distintas carreras aprendiendo juntos.',
    },
  ],
  about: {
    title: 'Politécnicos construyendo en la nube, juntos',
    body: 'Formamos parte del programa AWS Student Builder Groups. Somos una comunidad de estudiantes politécnicos apasionados por el Cloud Computing: colaboramos, aprendemos y nos apoyamos.',
    stats: [
      { value: '7', label: 'personas en el Core Team' },
      { value: '24 may', label: 'fundación, 2026' },
      { value: '4', label: 'comunidades donde nos encuentras' },
    ],
  },
  faq: [
    {
      question: '¿Necesito saber programar para unirme?',
      answer: 'No hace falta ser experto: somos una comunidad para aprender Cloud Computing juntos.',
    },
    {
      question: '¿Cómo me entero de los próximos eventos?',
      answer: 'Publicamos en Meetup, en nuestra comunidad de WhatsApp y en Instagram. Los enlaces están en esta página.',
    },
  ],
  join: {
    title: 'Súmate al próximo encuentro',
    text: 'Inscríbete en Meetup para recibir cada convocatoria, entra a la comunidad de WhatsApp y síguenos en Instagram.',
  },
};
