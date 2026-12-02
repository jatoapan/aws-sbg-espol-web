import {DocumentTextIcon} from '@sanity/icons/DocumentText'
import {defineField, defineType} from 'sanity'
import {languageField, slugField} from './objects/fields'

export const news = defineType({
  name: 'news',
  title: 'Noticia',
  type: 'document',
  icon: DocumentTextIcon,
  fields: [
    languageField,
    defineField({name: 'title', title: 'Título', type: 'string', validation: (r) => r.required().max(110)}),
    slugField(),
    defineField({
      name: 'publishedAt',
      title: 'Fecha de publicación',
      type: 'datetime',
      initialValue: () => new Date().toISOString(),
      validation: (r) => r.required(),
    }),
    defineField({name: 'excerpt', title: 'Entradilla', type: 'text', rows: 3, validation: (r) => r.required().max(240)}),
    defineField({name: 'coverImage', title: 'Imagen', type: 'imageWithAlt'}),
    defineField({name: 'body', title: 'Contenido', type: 'richText', validation: (r) => r.required()}),
    defineField({name: 'relatedEvent', title: 'Evento relacionado', type: 'reference', to: [{type: 'event'}]}),
  ],
  orderings: [{title: 'Más reciente primero', name: 'publishedAtDesc', by: [{field: 'publishedAt', direction: 'desc'}]}],
  preview: {select: {title: 'title', subtitle: 'publishedAt', media: 'coverImage'}},
})
