import {CalendarIcon} from '@sanity/icons/Calendar'
import {defineArrayMember, defineField, defineType} from 'sanity'
import {languageField, slugField} from './objects/fields'

export const event = defineType({
  name: 'event',
  title: 'Evento',
  type: 'document',
  icon: CalendarIcon,
  groups: [
    {name: 'main', title: 'Principal', default: true},
    {name: 'media', title: 'Fotos'},
    {name: 'home', title: 'Portada'},
    {name: 'links', title: 'Relaciones'},
  ],
  fields: [
    languageField,
    defineField({name: 'title', title: 'Título', type: 'string', group: 'main', validation: (r) => r.required().max(90)}),
    {...slugField(), group: 'main'},
    defineField({
      name: 'startsAt',
      title: 'Inicio',
      type: 'datetime',
      group: 'main',
      description: 'Si es futura, el evento sale como "Próximo evento" en la portada.',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'endsAt',
      title: 'Fin',
      type: 'datetime',
      group: 'main',
      validation: (r) =>
        r.custom((endsAt, ctx) => {
          const startsAt = (ctx.document as {startsAt?: string} | undefined)?.startsAt
          if (!endsAt || !startsAt) return true
          return new Date(endsAt as string) >= new Date(startsAt) || 'El fin no puede ser antes del inicio'
        }),
    }),
    defineField({
      name: 'summary',
      title: 'Resumen',
      type: 'text',
      rows: 3,
      group: 'main',
      description: 'Una o dos frases. Se usa en tarjetas y al compartir el enlace.',
      validation: (r) => r.required().max(220),
    }),
    defineField({
      name: 'format',
      title: 'Modalidad',
      type: 'string',
      group: 'main',
      initialValue: 'presencial',
      options: {
        list: [
          {title: 'Presencial', value: 'presencial'},
          {title: 'Virtual', value: 'virtual'},
          {title: 'Híbrido', value: 'hibrido'},
        ],
        layout: 'radio',
        direction: 'horizontal',
      },
      validation: (r) => r.required(),
    }),
    defineField({name: 'venue', title: 'Lugar', type: 'venue', group: 'main'}),
    defineField({
      name: 'registrationUrl',
      title: 'Enlace de inscripción',
      type: 'url',
      group: 'main',
      description: 'Meetup u otra plataforma. El sitio no tiene registro propio.',
    }),
    defineField({name: 'body', title: 'Descripción', type: 'richText', group: 'main'}),
    defineField({
      name: 'tags',
      title: 'Temas',
      type: 'array',
      group: 'main',
      of: [defineArrayMember({type: 'string'})],
      options: {layout: 'tags'},
    }),
    defineField({name: 'attendees', title: 'Asistentes', type: 'number', group: 'main', validation: (r) => r.integer().min(0)}),

    defineField({name: 'coverImage', title: 'Portada', type: 'imageWithAlt', group: 'media'}),
    defineField({
      name: 'gallery',
      title: 'Galería',
      type: 'array',
      group: 'media',
      description: 'Solo fotos con autorización de las personas que aparecen.',
      of: [defineArrayMember({type: 'imageWithAlt'})],
      options: {layout: 'grid'},
    }),

    defineField({
      name: 'isMilestone',
      title: 'Es un hito',
      type: 'boolean',
      group: 'home',
      initialValue: false,
      description: 'Aparece en la sección "Trayectoria" de la portada.',
    }),
    defineField({
      name: 'milestoneLabel',
      title: 'Frase del hito',
      type: 'string',
      group: 'home',
      description: 'Ej.: "Primer taller práctico del grupo".',
      hidden: ({document}) => !document?.isMilestone,
      validation: (r) => r.max(80),
    }),
    defineField({
      name: 'showOnHome',
      title: 'Mostrar fotos en la portada',
      type: 'boolean',
      group: 'home',
      initialValue: true,
      description: 'Desmárcalo para que sus fotos no salgan en la galería de inicio. Sigue en /eventos/.',
    }),

    defineField({
      name: 'talks',
      title: 'Charlas',
      type: 'array',
      group: 'links',
      of: [defineArrayMember({type: 'reference', to: [{type: 'talk'}]})],
    }),
    defineField({
      name: 'partners',
      title: 'Aliados y sponsors del evento',
      type: 'array',
      group: 'links',
      of: [defineArrayMember({type: 'reference', to: [{type: 'sponsor'}]})],
    }),
  ],
  orderings: [{title: 'Fecha, más reciente primero', name: 'startsAtDesc', by: [{field: 'startsAt', direction: 'desc'}]}],
  preview: {
    select: {title: 'title', startsAt: 'startsAt', media: 'coverImage', milestone: 'isMilestone'},
    prepare: ({title, startsAt, media, milestone}) => ({
      title,
      subtitle: [startsAt ? new Date(startsAt).toLocaleDateString('es-EC') : 'Sin fecha', milestone ? 'Hito' : null]
        .filter(Boolean)
        .join(' · '),
      media,
    }),
  },
})
