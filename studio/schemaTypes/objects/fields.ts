import {defineField} from 'sanity'

/**
 * Campo de idioma. Hoy solo hay español y va oculto con valor fijo; existe para que
 * agregar inglés después sea traducir documentos, no migrar el modelo (D-10, D-11).
 */
export const languageField = defineField({
  name: 'language',
  title: 'Idioma',
  type: 'string',
  initialValue: 'es',
  readOnly: true,
  hidden: true,
  options: {list: [{title: 'Español', value: 'es'}]},
})

/** Slug generado desde el título: forma la URL (/eventos/<slug>/). */
export const slugField = (source = 'title') =>
  defineField({
    name: 'slug',
    title: 'Dirección (URL)',
    type: 'slug',
    description: 'Se genera desde el título. Cambiarlo después rompe los enlaces ya compartidos.',
    options: {source, maxLength: 80},
    validation: (rule) => rule.required(),
  })
