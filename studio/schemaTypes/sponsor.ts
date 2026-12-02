import {StarIcon} from '@sanity/icons/Star'
import {defineField, defineType} from 'sanity'
import {languageField, slugField} from './objects/fields'

export const sponsor = defineType({
  name: 'sponsor',
  title: 'Aliado o sponsor',
  type: 'document',
  icon: StarIcon,
  fields: [
    languageField,
    defineField({name: 'name', title: 'Nombre', type: 'string', validation: (r) => r.required()}),
    slugField('name'),
    defineField({
      name: 'kind',
      title: 'Tipo',
      type: 'string',
      initialValue: 'aliado',
      options: {
        list: [
          {title: 'Sponsor', value: 'sponsor'},
          {title: 'Aliado', value: 'aliado'},
          {title: 'Comunidad', value: 'comunidad'},
          {title: 'Institucional', value: 'institucional'},
        ],
        layout: 'radio',
      },
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'logo',
      title: 'Logo',
      type: 'imageWithAlt',
      description: 'Usa el logo oficial que entregó la organización, sin modificarlo. SVG o PNG con fondo transparente.',
    }),
    defineField({name: 'url', title: 'Sitio web', type: 'url'}),
    defineField({name: 'description', title: 'Descripción', type: 'text', rows: 2, validation: (r) => r.max(200)}),
    defineField({
      name: 'active',
      title: 'Activo',
      type: 'boolean',
      initialValue: true,
      description: 'Desmárcalo cuando termine la alianza: deja de mostrarse sin borrar el historial.',
    }),
    defineField({name: 'order', title: 'Orden', type: 'number', initialValue: 10}),
  ],
  preview: {select: {title: 'name', subtitle: 'kind', media: 'logo'}},
})
