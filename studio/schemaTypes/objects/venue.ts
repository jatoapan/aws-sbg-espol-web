import {defineField, defineType} from 'sanity'

export const venue = defineType({
  name: 'venue',
  title: 'Lugar',
  type: 'object',
  fields: [
    defineField({name: 'name', title: 'Nombre', type: 'string', description: 'Ej.: Auditorio FIEC, Campus Gustavo Galindo'}),
    defineField({name: 'address', title: 'Dirección', type: 'string'}),
    defineField({name: 'mapUrl', title: 'Enlace al mapa', type: 'url'}),
  ],
})
