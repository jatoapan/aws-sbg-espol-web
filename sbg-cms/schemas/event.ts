import { CalendarIcon } from '@sanity/icons/Calendar';
import { defineField, defineType } from 'sanity';
import { endField, linkField, photosField, startField } from './fields';
import { audiences, eventCategories } from './options';

export const event = defineType({
  name: 'event',
  title: 'Evento',
  type: 'document',
  icon: CalendarIcon,
  fields: [
    defineField({ name: 'title', title: 'Nombre', type: 'string', validation: (rule) => rule.required().max(80) }),
    defineField({
      name: 'category',
      title: 'Categoría',
      description: 'Si reúne charlas, talleres y concursos a la vez, elige «Conferencia o jornada».',
      type: 'string',
      options: { list: eventCategories },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'audience',
      title: 'Dirigido a',
      type: 'string',
      initialValue: 'publico',
      options: { list: audiences, layout: 'radio', direction: 'horizontal' },
      validation: (rule) => rule.required(),
    }),
    startField('startsAt', 'Inicio'),
    endField('endsAt', 'Fin', 'startsAt', 'Después de esta hora, pasa solo a la biblioteca. Si de un evento pasado solo sabes el día, repite aquí el inicio y la web no mostrará la hora.'),
    defineField({
      name: 'place',
      title: 'Lugar',
      description: 'Por ejemplo: «FIEC, aula 101» o «En línea». No pongas aquí el enlace de la reunión.',
      type: 'string',
      validation: (rule) => rule.required().max(80),
    }),
    defineField({
      name: 'summary',
      title: 'Descripción',
      description: 'Dos o tres frases: de qué trata y quién la da. Si lo organizó otra comunidad, dilo aquí. Al terminar, puedes pegar aquí el enlace a la grabación o las diapositivas.',
      type: 'text',
      rows: 5,
      validation: (rule) => rule.required().max(600),
    }),
    linkField('registrationUrl', 'Enlace de registro (opcional)', 'La página del evento en Meetup. Sin enlace no hay botón.'),
    photosField(
      'photos',
      'Imágenes (opcional)',
      'La primera es la principal: el afiche o la mejor foto. Agrega las demás cuando termine; puedes arrastrarlas todas a la vez. Sin ninguna, la web pone una figura.',
    ),
  ],
  preview: {
    select: { title: 'title', date: 'startsAt', media: 'photos.0' },
    prepare: ({ title, date, media }) => ({
      title,
      media,
      subtitle: date && new Intl.DateTimeFormat('es-EC', { dateStyle: 'long', timeZone: 'America/Guayaquil' }).format(new Date(date)),
    }),
  },
});
