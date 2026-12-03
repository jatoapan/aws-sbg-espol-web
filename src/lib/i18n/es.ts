/**
 * Textos fijos de la interfaz, en español (D-10).
 *
 * Los textos que editan las personas del grupo viven en Sanity. Aquí van solo los
 * que fijan el diseño: navegación, títulos de sección, etiquetas. Para agregar
 * inglés: copiar este archivo a `en.ts`, traducirlo y elegir uno según `Lang`.
 */
export const ui = {
  skipToContent: 'Saltar al contenido',
  mockNotice:
    'Datos de ejemplo: la web aún no está conectada a Sanity. Los nombres, fechas y enlaces no son reales.',
  menu: 'Menú',
  newTab: '(se abre en otra pestaña)',
  whatsappFlotante: 'Únete por WhatsApp',
  addToCalendar: 'Añadir a mi calendario',

  nav: [
    { label: 'Eventos', href: '/eventos/' },
    { label: 'Charlas', href: '/charlas/' },
    { label: 'Equipo', href: '/equipo/' },
    { label: 'Noticias', href: '/noticias/' },
    { label: 'Aliados', href: '/aliados/' },
  ],
  joinCta: { label: 'Únete', href: '/unete/' },

  footer: {
    explore: 'Explora',
    follow: 'Síguenos',
    contact: 'Contacto',
    notOfficial:
      'Este sitio lo mantiene el grupo estudiantil y no es un sitio oficial de AWS. «AWS» y «Amazon Web Services» son marcas de Amazon.com, Inc. o sus filiales.',
  },

  formats: { presencial: 'Presencial', virtual: 'Virtual', hibrido: 'Híbrido' },

  upcoming: {
    eyebrow: 'Próximo evento',
    date: 'Fecha',
    time: 'Hora',
    place: 'Lugar',
    format: 'Modalidad',
    register: 'Inscríbete',
    details: 'Ver detalles',
    countdown: { left: 'Faltan', days: 'días', day: 'día', today: 'Es hoy' },
    timeRange: (from: string, to: string) => `${from} a ${to}`,
  },

  whatWeDo: {
    eyebrow: 'Qué hacemos',
    title: 'Así aprendemos la nube: haciendo',
  },

  about: { eyebrow: 'Quiénes somos' },

  journey: {
    eyebrow: 'Nuestro año',
    title: 'Semana a semana',
    lead: 'Cada cuadro es una semana del año. Los de color son las semanas con un evento.',
  },

  recentEvents: {
    eyebrow: 'Eventos recientes',
    title: 'Lo último que armamos juntos',
    all: 'Ver todos los eventos',
    attendees: (n: number) => `${n} asistentes`,
  },

  gallery: {
    eyebrow: 'Galería',
    title: 'Así se ven nuestros talleres',
    from: (event: string) => `De «${event}»`,
  },

  team: {
    eyebrow: 'Equipo actual',
    title: (year: number) => `Core Team ${year}`,
    lead: 'Estudiantes de ESPOL que organizan los talleres, las charlas y los grupos de estudio.',
    all: 'Conoce a todos los Core Team',
  },

  sponsorKinds: {
    sponsor: 'Sponsor',
    aliado: 'Aliado',
    comunidad: 'Comunidad',
    institucional: 'Institucional',
  },

  partners: {
    eyebrow: 'Aliados',
    title: 'Con quién construimos',
    all: 'Ver todos los aliados',
    cta: { title: '¿Tu organización quiere construir con nosotros?', text: 'Escríbenos por nuestras redes y armamos algo juntos.', instagram: 'Escríbenos por Instagram', linkedin: 'Escríbenos por LinkedIn' },
  },

  faq: { eyebrow: 'Preguntas frecuentes', title: 'Antes de venir' },

  join: { eyebrow: 'Únete' },

  events: {
    eyebrow: 'Eventos',
    title: 'Todo lo que hemos hecho y lo que viene',
    lead: 'Talleres, charlas y sesiones de estudio en el campus y en línea.',
    upcoming: 'Próximos',
    past: 'Realizados',
    none: 'Todavía no hay eventos publicados.',
    timeline: 'Nuestro año, semana a semana',
    timelineLead: 'Cada cuadro es una semana del año. Los de color son las semanas con un evento.',
    back: 'Todos los eventos',
    about: 'Sobre el evento',
    talks: 'Charlas del evento',
    partners: 'Con el apoyo de',
    gallery: 'Fotos',
    ended: 'Este evento ya terminó.',
    tags: 'Temas',
  },

  talks: {
    eyebrow: 'Charlas',
    title: 'Lo que nos contaron y lo que aprendimos',
    lead: 'Estudiantes y profesionales cuentan lo que construyeron.',
    none: 'Todavía no hay charlas publicadas.',
    back: 'Todas las charlas',
    speakers: 'Ponentes',
    slides: 'Ver diapositivas',
    recording: 'Ver grabación',
    event: 'Dada en',
    levels: { introductorio: 'Introductorio', intermedio: 'Intermedio', avanzado: 'Avanzado' },
  },

  teamPage: {
    title: 'Las personas detrás del grupo',
    lead: 'Estudiantes politécnicos que organizan el grupo. El Core Team se renueva cada año.',
    current: 'Core Team actual',
    none: 'Todavía no hay Core Teams publicados.',
    links: 'Enlaces de',
  },

  news: {
    eyebrow: 'Noticias',
    title: 'Novedades del grupo',
    lead: 'Anuncios, resúmenes de eventos y convocatorias.',
    none: 'Todavía no hay noticias publicadas.',
    back: 'Todas las noticias',
    related: 'Sobre el evento',
  },

  partnersPage: {
    title: 'Con quién construimos',
    lead: 'Organizaciones, comunidades y empresas que hacen posible los eventos del grupo.',
    none: 'Todavía no hay aliados publicados.',
    groups: {
      sponsor: 'Sponsors',
      aliado: 'Aliados',
      comunidad: 'Comunidades',
      institucional: 'Instituciones',
    },
    visit: 'Visitar sitio',
  },

  joinPage: {
    eyebrow: 'Únete',
    lead: 'Entra por los mismos canales que usamos nosotros.',
    channels: 'Canales',
    contact: '¿Dudas? Escríbenos a',
    none: 'Pronto publicaremos los canales de contacto.',
    about: {
      meetup: 'Mira los próximos eventos e inscríbete.',
      whatsapp: 'Únete a la comunidad del grupo.',
      instagram: 'Fotos y novedades del grupo.',
      linkedin: 'Novedades del grupo y contactos profesionales.',
      github: 'Repositorios y material de los talleres.',
    },
  },

  notFound: {
    eyebrow: 'Error 404',
    title: 'No encontramos esa página',
    lead: 'Puede que el enlace esté mal escrito o que la página ya no exista. Estos lugares sí existen:',
    home: 'Ir al inicio',
  },

  movimiento: {
    pausar: 'Pausar animaciones',
    reanudar: 'Reanudar animaciones',
  },

  bitacora: {
    week: (n: number) => `semana ${n} de 52`,
  },

  social: {
    meetup: 'Meetup',
    whatsapp: 'WhatsApp',
    instagram: 'Instagram',
    linkedin: 'LinkedIn',
    github: 'GitHub',
  },
} as const;
