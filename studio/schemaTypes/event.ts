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
    defineField({
      name: 'kind',
      title: 'Tipo de evento',
      type: 'string',
      group: 'main',
      initialValue: 'taller',
      description: '«Evento externo» es uno organizado por otros en el que participamos.',
      options: {
        list: [
          {title: 'Taller', value: 'taller'},
          {title: 'Charla', value: 'charla'},
          {title: 'Hackathon', value: 'hackathon'},
          {title: 'Meetup', value: 'meetup'},
          {title: 'Evento externo (participamos)', value: 'externo'},
          {title: 'Otro', value: 'otro'},
        ],
      },
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'organizer',
      title: 'Quién lo organiza',
      type: 'string',
      group: 'main',
      description: 'Sobre todo para eventos externos. Para los propios, déjalo vacío.',
    }),
    defineField({
      name: 'speakers',
      title: 'Ponentes',
      type: 'array',
      group: 'main',
      description: 'Para una sola charla o un taller con ponente. Con varias presentaciones usa «Programa».',
      of: [defineArrayMember({type: 'speaker'})],
    }),
    defineField({
      name: 'program',
      title: 'Programa (varias presentaciones)',
      type: 'array',
      group: 'main',
      description: 'Solo si el evento tiene varias sesiones, por ejemplo un hackathon con charlas.',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'sesion',
          title: 'Sesión',
          fields: [
            defineField({name: 'title', title: 'Título', type: 'string', validation: (r) => r.required()}),
            defineField({name: 'summary', title: 'Resumen', type: 'text', rows: 2}),
            defineField({name: 'speakers', title: 'Ponentes', type: 'array', of: [defineArrayMember({type: 'speaker'})]}),
          ],
          preview: {select: {title: 'title', subtitle: 'speakers.0.name'}},
        }),
      ],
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
      name: 'resources',
      title: 'Material',
      type: 'array',
      group: 'media',
      description: 'Para después del evento: grabación, diapositivas, código o guía. Sale en la biblioteca de eventos.',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'recurso',
          title: 'Material',
          fields: [
            defineField({
              name: 'kind',
              title: 'Tipo',
              type: 'string',
              options: {
                list: [
                  {title: 'Grabación', value: 'grabacion'},
                  {title: 'Diapositivas', value: 'diapositivas'},
                  {title: 'Código', value: 'codigo'},
                  {title: 'Guía', value: 'guia'},
                ],
              },
              validation: (r) => r.required(),
            }),
            defineField({
              name: 'url',
              title: 'Enlace',
              type: 'url',
              description: 'Compruébalo sin tu sesión abierta: debe poder verlo cualquiera.',
              validation: (r) => r.required().uri({scheme: ['https']}),
            }),
            defineField({name: 'label', title: 'Texto propio (opcional)', type: 'string', validation: (r) => r.max(40)}),
          ],
          preview: {select: {title: 'kind', subtitle: 'url'}},
        }),
      ],
    }),

    defineField({
      name: 'isMilestone',
      title: 'Es un evento clave',
      type: 'boolean',
      group: 'home',
      initialValue: false,
      description: 'Se marca de otro color en «Nuestro año» (portada). Úsalo solo para los eventos más importantes.',
    }),
    defineField({
      name: 'milestoneLabel',
      title: 'Frase del evento clave',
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
