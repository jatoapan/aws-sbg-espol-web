import {UsersIcon} from '@sanity/icons/Users'
import {defineArrayMember, defineField, defineType} from 'sanity'
import {languageField, slugField} from './objects/fields'

export const teamMember = defineType({
  name: 'teamMember',
  title: 'Miembro del equipo',
  type: 'document',
  icon: UsersIcon,
  fields: [
    languageField,
    defineField({name: 'name', title: 'Nombre', type: 'string', validation: (r) => r.required()}),
    slugField('name'),
    defineField({
      name: 'photo',
      title: 'Foto',
      type: 'imageWithAlt',
      description: 'Solo con autorización de la persona. Sin foto se muestran sus iniciales.',
    }),
    defineField({name: 'career', title: 'Carrera', type: 'string', description: 'Ej.: Ing. en Computación, 7.º semestre'}),
    defineField({name: 'bio', title: 'Bio breve', type: 'text', rows: 3, validation: (r) => r.max(280)}),
    defineField({name: 'links', title: 'Enlaces', type: 'array', of: [defineArrayMember({type: 'link'})]}),
    defineField({
      name: 'terms',
      title: 'Directivas',
      type: 'array',
      description: 'Un periodo por año. Al cambiar la directiva, agrega el año nuevo; no borres los anteriores.',
      of: [defineArrayMember({type: 'teamTerm'})],
      validation: (r) => r.required().min(1),
    }),
  ],
  preview: {
    select: {title: 'name', media: 'photo', year: 'terms.0.year', role: 'terms.0.role'},
    prepare: ({title, media, year, role}) => ({title, media, subtitle: [year, role].filter(Boolean).join(' · ')}),
  },
})
