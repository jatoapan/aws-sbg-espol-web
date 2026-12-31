/** Textos de la web, una sección plegable por página. Se abren con lo que ya dice el sitio. */
import { EditIcon } from '@sanity/icons/Edit';
import { defineArrayMember, defineField, defineType, type FieldDefinition } from 'sanity';
import { textosOriginales } from '../../sbg-frontend-web/src/config/textos';
import { linkField } from './fields';

const line = (name: string, title: string, max = 60) => defineField({ name, title, type: 'string', validation: (rule) => rule.max(max) });
const paragraph = (name: string, title: string, max = 200) => defineField({ name, title, type: 'text', rows: 3, validation: (rule) => rule.max(max) });

const heading = [line('title', 'Título'), paragraph('intro', 'Introducción')];
const closing = [line('closingTitle', 'Invitación final: título'), paragraph('closingText', 'Invitación final: texto')];

/** Cuatro tarjetas fijas: cada una tiene su figura en la web. */
const cards = (name: string, title: string) =>
  defineField({
    name,
    title,
    description: 'Son cuatro y cada una tiene su figura: cambia los textos, no la cantidad.',
    type: 'array',
    of: [
      defineArrayMember({
        name: 'card',
        title: 'Tarjeta',
        type: 'object',
        fields: [
          defineField({ name: 'title', title: 'Título', type: 'string', validation: (rule) => rule.required().max(30) }),
          defineField({ name: 'text', title: 'Texto', type: 'text', rows: 2, validation: (rule) => rule.required().max(120) }),
        ],
      }),
    ],
    validation: (rule) => rule.custom((items) => !items?.length || items.length === 4 || 'Deben ser cuatro, o ninguna para volver a las originales.'),
  });

const page = (name: string, title: string, fields: FieldDefinition[]) =>
  defineField({ name, title, type: 'object', options: { collapsible: true, collapsed: true }, fields });

/** Las listas del editor necesitan una clave por elemento. */
const keyed = <T extends object>(items: T[], type: string) => items.map((item, index) => ({ _type: type, _key: `${type}-${index}`, ...item }));

export const initialTexts = {
  ...textosOriginales,
  learn: { ...textosOriginales.learn, together: keyed(textosOriginales.learn.together, 'card') },
  join: { ...textosOriginales.join, faq: keyed(textosOriginales.join.faq, 'question') },
  contact: {
    // Una red sin enlace se deja sin valor: la dirección vacía no es válida.
    ...Object.fromEntries(Object.entries(textosOriginales.contact).filter(([, value]) => value !== '')),
    ways: keyed(textosOriginales.contact.ways, 'card'),
  },
};

export const texts = defineType({
  name: 'texts',
  title: 'Textos de la web',
  type: 'document',
  icon: EditIcon,
  description: 'Todo ya está escrito. Cambia solo lo que haga falta; si borras un texto, vuelve el original.',
  initialValue: initialTexts,
  fields: [
    page('home', 'Portada', [paragraph('description', 'Descripción para buscadores', 160), line('eyebrow', 'Frase sobre el título'), ...heading, ...closing]),
    page('learn', 'Aprende', [...heading, cards('together', 'Lo que hacemos juntos')]),
    page('about', 'Nosotros', heading),
    page('board', 'Core Team', [...heading, ...closing]),
    page('join', 'Únete', [
      ...heading,
      defineField({
        name: 'faq',
        title: 'Preguntas frecuentes',
        type: 'array',
        of: [
          defineArrayMember({
            name: 'question',
            title: 'Pregunta',
            type: 'object',
            fields: [
              defineField({ name: 'question', title: 'Pregunta', type: 'string', validation: (rule) => rule.required().max(80) }),
              defineField({ name: 'answer', title: 'Respuesta', type: 'text', rows: 3, validation: (rule) => rule.required().max(300) }),
            ],
            preview: { select: { title: 'question' } },
          }),
        ],
        validation: (rule) => rule.max(10),
      }),
      ...closing,
    ]),
    page('contact', 'Contacto', [
      ...heading,
      defineField({ name: 'email', title: 'Correo', type: 'string', validation: (rule) => rule.email() }),
      linkField('whatsapp', 'WhatsApp'),
      linkField('meetup', 'Meetup'),
      linkField('instagram', 'Instagram'),
      linkField('linkedin', 'LinkedIn'),
      linkField('github', 'GitHub'),
      cards('ways', 'Cómo colaboramos'),
      ...closing,
    ]),
    page('projects', 'Proyectos', [...heading, ...closing]),
    page('events', 'Eventos', heading),
    page('past', 'Biblioteca de eventos', [...heading, ...closing]),
    page('gallery', 'Galería', [...heading, ...closing]),
    page('footer', 'Pie de página', [paragraph('phrase', 'Frase', 120)]),
  ],
  preview: { prepare: () => ({ title: 'Textos de la web' }) },
});
