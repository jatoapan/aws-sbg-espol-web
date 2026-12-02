import {defineField, defineType} from 'sanity'

/** Imagen con texto alternativo obligatorio (accesibilidad) y pie opcional. */
export const imageWithAlt = defineType({
  name: 'imageWithAlt',
  title: 'Imagen',
  type: 'image',
  options: {hotspot: true},
  fields: [
    defineField({
      name: 'alt',
      title: 'Texto alternativo',
      type: 'string',
      description:
        'Describe la imagen para quien no la ve: "Estudiantes armando un circuito en el laboratorio". Vacío solo si es decorativa.',
      validation: (rule) => rule.max(160),
    }),
    defineField({
      name: 'caption',
      title: 'Pie de foto',
      type: 'string',
    }),
  ],
})
