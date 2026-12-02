import {defineField, defineType} from 'sanity'

export const speaker = defineType({
  name: 'speaker',
  title: 'Ponente',
  type: 'object',
  fields: [
    defineField({name: 'name', title: 'Nombre', type: 'string', validation: (r) => r.required()}),
    defineField({name: 'role', title: 'Cargo o carrera', type: 'string'}),
    defineField({name: 'organization', title: 'Organización', type: 'string'}),
    defineField({
      name: 'photo',
      title: 'Foto',
      type: 'imageWithAlt',
      description: 'Solo con autorización de la persona.',
    }),
    defineField({name: 'url', title: 'Perfil (LinkedIn, web)', type: 'url'}),
  ],
  preview: {select: {title: 'name', subtitle: 'organization', media: 'photo'}},
})
