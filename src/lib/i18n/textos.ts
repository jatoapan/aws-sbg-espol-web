/**
 * Textos de la web que se pueden cambiar desde Sanity («Textos de la web»).
 * Son también el valor inicial del editor: si allí se borra uno, vuelve el de aquí (D-34).
 */
export interface Tarjeta {
  title: string;
  text: string;
}
export interface Pregunta {
  question: string;
  answer: string;
}

export const textosOriginales = {
  home: {
    description: 'Comunidad de estudiantes politécnicos apasionados por el Cloud Computing. Colaboramos, aprendemos y nos apoyamos.',
    eyebrow: 'Comunidad de estudiantes politécnicos',
    title: 'Aprendemos la nube construyendo',
    intro: 'Estudiantes politécnicos apasionados por el Cloud Computing. Colaboramos, aprendemos y nos apoyamos para llegar más lejos en equipo.',
    closingTitle: 'Tu primera placa es entrar a la comunidad',
    closingText: 'Está abierta todo el año, para cualquier carrera y semestre.',
  },
  learn: {
    title: '¿Cómo empiezo en la nube?',
    intro: 'Una ruta de seis pasos para estudiantes de ESPOL. Puedes hacerla en un semestre o a tu ritmo.',
    together: [
      { title: 'Talleres prácticos', text: 'Aprendemos AWS construyendo, con las manos en la nube.' },
      { title: 'Charlas de la comunidad', text: 'Estudiantes y profesionales comparten lo que han construido.' },
      { title: 'Ruta a la certificación', text: 'Nos apoyamos para prepararnos para las certificaciones de AWS.' },
      { title: 'Red entre carreras', text: 'Estudiantes politécnicos de distintas carreras aprendiendo juntos.' },
    ] as Tarjeta[],
  },
  about: {
    title: 'Politécnicos construyendo en la nube, juntos',
    intro:
      'Formamos parte del programa AWS Student Builder Groups. Somos una comunidad de estudiantes politécnicos apasionados por el Cloud Computing: colaboramos, aprendemos y nos apoyamos.',
  },
  board: {
    title: 'Quiénes lo organizan',
    intro: 'Eligen los temas, invitan a los ponentes y preparan cada evento.',
    closingTitle: '¿Quieres dar una charla?',
    closingText: 'Buscamos estudiantes y profesionales que quieran contar algo que hayan construido.',
  },
  join: {
    title: 'Súmate al próximo encuentro',
    intro: 'Inscríbete en Meetup para recibir cada convocatoria, entra a la comunidad de WhatsApp y síguenos en Instagram.',
    faq: [
      { question: '¿Son un club de ESPOL?', answer: 'No. Somos una comunidad de estudiantes de ESPOL dentro de AWS Student Builder Groups, un programa externo a la universidad.' },
      { question: '¿Necesito saber programar para unirme?', answer: 'No hace falta ser experto: somos una comunidad para aprender Cloud Computing juntos.' },
      { question: '¿Cómo me entero de los próximos eventos?', answer: 'Publicamos en Meetup, en nuestra comunidad de WhatsApp y en Instagram. Los enlaces están en esta página.' },
      { question: '¿Los eventos son presenciales o en línea?', answer: 'Hay de los dos tipos. Cada evento dice dónde es, y te inscribes desde su página en Meetup.' },
      { question: 'Me perdí una charla, ¿dónde la busco?', answer: 'En la biblioteca de Eventos están todas las anteriores, con su resumen y su página en Meetup.' },
      { question: '¿Necesito una cuenta de AWS o una tarjeta?', answer: 'Para empezar, no. Los cursos y talleres gratuitos de AWS se hacen con un Builder ID y sin tarjeta. En «Aprende» está el paso a paso.' },
      { question: '¿Puedo dar una charla?', answer: 'Proponla. Escríbenos desde Contacto y cuéntanos el tema.' },
    ] as Pregunta[],
    closingTitle: '¿Quieres sumar a tu organización?',
    closingText: 'Trabajamos con empresas, clubes y otras comunidades en charlas y eventos.',
  },
  contact: {
    title: 'Hablemos',
    intro: 'Cuéntanos tu idea, tu duda o tu propuesta.',
    email: '',
    whatsapp: 'https://chat.whatsapp.com/Ek8cwkm5bzTHfHSKfUXvAg',
    meetup: 'https://www.meetup.com/aws-sbg-at-polytech-college-of-the-coast-campus-prosperina/',
    instagram: 'https://www.instagram.com/aws.sbg.espol/',
    linkedin: 'https://www.linkedin.com/company/student-builder-group-at-espol',
    github: '',
    ways: [
      { title: 'Charlas', text: 'Cuentas algo que hayas construido o aprendido. En persona o en línea.' },
      { title: 'Talleres', text: 'Preparamos juntos una práctica para que la gente se lleve algo hecho.' },
      { title: 'Eventos en conjunto', text: 'Sumamos comunidades para organizar encuentros más grandes.' },
      { title: 'Espacios y recursos', text: 'Aulas, herramientas o patrocinio para que un evento sea posible.' },
    ] as Tarjeta[],
    closingTitle: '¿Tienes una colaboración en mente?',
    closingText: 'Cuéntanos la idea. Lo que aporta cada parte se acuerda en conjunto.',
  },
  projects: {
    title: 'Proyectos de la comunidad',
    intro: 'Cada uno parte de un problema concreto. Aquí ves cómo se resolvió y quiénes lo hicieron.',
    closingTitle: '¿Tienes una idea para un proyecto?',
    closingText: 'Cuéntanos qué quieres construir y vemos juntos por dónde empezar.',
  },
  events: {
    title: 'Eventos',
    intro: 'Charlas y talleres para aprender algo nuevo en una tarde. No necesitas experiencia previa.',
  },
  past: {
    title: 'Biblioteca',
    intro: 'Lo que ya hicimos, con sus fotos y su página en Meetup.',
    closingTitle: '¿Qué tema falta aquí?',
    closingText: 'Propón una charla o un taller, aunque sea tu primera vez.',
  },
  gallery: {
    title: 'Galería de la comunidad',
    intro: 'Fotos de los eventos que organizamos y de los que visitamos.',
    closingTitle: '¿Quieres salir en la próxima foto?',
    closingText: 'Revisa la agenda y elige a qué evento venir.',
  },
  footer: { phrase: 'Estudiantes de ESPOL que aprenden la nube construyendo. Nos encuentras en Guayaquil y en línea.' },
};
export type Textos = typeof textosOriginales;

/** Lo que llega de Sanity puede venir incompleto: página por página, un texto vacío deja el original. */
export type TextosParciales = { [P in keyof Textos]?: Partial<Textos[P]> | undefined };

export function completarTextos(editados: TextosParciales = {}): Textos {
  const paginas = Object.entries(textosOriginales).map(([pagina, originales]) => {
    const cambios = Object.entries(editados[pagina as keyof Textos] ?? {}).filter(
      ([campo, valor]) => campo in originales && (Array.isArray(valor) ? valor.length > 0 : typeof valor === 'string' && valor.trim() !== ''),
    );
    return [pagina, { ...originales, ...Object.fromEntries(cambios) }];
  });
  return Object.fromEntries(paginas) as Textos;
}
