import {defineArrayMember, defineType} from 'sanity'

/** Texto enriquecido acotado: títulos de nivel 2 y 3, listas, enlaces, imágenes. */
export const richText = defineType({
  name: 'richText',
  title: 'Texto',
  type: 'array',
  of: [
    defineArrayMember({
      type: 'block',
      styles: [
        {title: 'Normal', value: 'normal'},
        {title: 'Subtítulo', value: 'h2'},
        {title: 'Subtítulo menor', value: 'h3'},
        {title: 'Cita', value: 'blockquote'},
      ],
      marks: {
        decorators: [
          {title: 'Negrita', value: 'strong'},
          {title: 'Cursiva', value: 'em'},
          {title: 'Código', value: 'code'},
        ],
        annotations: [
          {
            name: 'link',
            title: 'Enlace',
            type: 'object',
            fields: [{name: 'href', title: 'URL', type: 'url', validation: (r) => r.uri({allowRelative: true, scheme: ['https', 'http', 'mailto']})}],
          },
        ],
      },
    }),
    defineArrayMember({type: 'imageWithAlt'}),
  ],
})
