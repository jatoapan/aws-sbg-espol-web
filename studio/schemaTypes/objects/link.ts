import {defineField, defineType} from 'sanity'

export const link = defineType({
  name: 'link',
  title: 'Enlace',
  type: 'object',
  fields: [
    defineField({name: 'label', title: 'Texto', type: 'string', validation: (r) => r.required()}),
    defineField({
      name: 'url',
      title: 'URL',
      type: 'url',
      validation: (r) => r.required().uri({allowRelative: true, scheme: ['https', 'http', 'mailto']}),
    }),
  ],
})
