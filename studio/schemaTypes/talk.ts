import {PresentationIcon} from '@sanity/icons/Presentation'
import {defineArrayMember, defineField, defineType} from 'sanity'
import {languageField, slugField} from './objects/fields'

export const talk = defineType({
  name: 'talk',
  title: 'Charla',
  type: 'document',
  icon: PresentationIcon,
  fields: [
    languageField,
    defineField({name: 'title', title: 'Título', type: 'string', validation: (r) => r.required().max(110)}),
    slugField(),
    defineField({name: 'date', title: 'Fecha', type: 'date', validation: (r) => r.required()}),
    defineField({name: 'summary', title: 'Resumen', type: 'text', rows: 3, validation: (r) => r.required().max(240)}),
    defineField({
      name: 'level',
      title: 'Nivel',
      type: 'string',
      initialValue: 'introductorio',
      options: {
        list: [
          {title: 'Introductorio', value: 'introductorio'},
          {title: 'Intermedio', value: 'intermedio'},
          {title: 'Avanzado', value: 'avanzado'},
        ],
        layout: 'radio',
        direction: 'horizontal',
      },
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'topics',
      title: 'Temas',
      type: 'array',
      of: [defineArrayMember({type: 'string'})],
      options: {layout: 'tags'},
    }),
    defineField({
      name: 'speakers',
      title: 'Ponentes',
      type: 'array',
      of: [defineArrayMember({type: 'speaker'})],
      validation: (r) => r.required().min(1),
    }),
    defineField({name: 'event', title: 'Evento', type: 'reference', to: [{type: 'event'}]}),
    defineField({name: 'slidesUrl', title: 'Diapositivas', type: 'url'}),
    defineField({name: 'recordingUrl', title: 'Grabación', type: 'url'}),
    defineField({name: 'body', title: 'Detalle', type: 'richText'}),
  ],
  orderings: [{title: 'Fecha, más reciente primero', name: 'dateDesc', by: [{field: 'date', direction: 'desc'}]}],
  preview: {
    select: {title: 'title', date: 'date', speaker: 'speakers.0.name'},
    prepare: ({title, date, speaker}) => ({title, subtitle: [date, speaker].filter(Boolean).join(' · ')}),
  },
})
