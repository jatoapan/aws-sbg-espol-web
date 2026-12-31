import {RocketIcon} from '@sanity/icons/Rocket'
import {defineArrayMember, defineField, defineType} from 'sanity'
import {languageField, slugField} from './objects/fields'

/** Los mismos valores que `src/lib/temas.ts` en la web. */
const temas = [
  {title: 'Fundamentos de la nube', value: 'nube'},
  {title: 'Serverless y arquitectura', value: 'arquitectura'},
  {title: 'Seguridad', value: 'seguridad'},
  {title: 'Código abierto', value: 'codigo'},
  {title: 'IA para construir', value: 'ia'},
  {title: 'Certificaciones', value: 'certificacion'},
]

export const project = defineType({
  name: 'project',
  title: 'Proyecto',
  type: 'document',
  icon: RocketIcon,
  fields: [
    languageField,
    defineField({name: 'title', title: 'Nombre', type: 'string', validation: (r) => r.required().max(60)}),
    slugField('title'),
    defineField({
      name: 'temas',
      title: 'Temas',
      description: 'De uno a tres. El primero es el principal y da el color; arrástralos para cambiar el orden.',
      type: 'array',
      of: [defineArrayMember({type: 'string', options: {list: temas}})],
      validation: (r) => r.required().min(1).max(3).unique(),
    }),
    defineField({
      name: 'status',
      title: 'Estado',
      type: 'string',
      initialValue: 'desarrollo',
      options: {
        list: [
          {title: 'En desarrollo', value: 'desarrollo'},
          {title: 'Terminado', value: 'terminado'},
        ],
        layout: 'radio',
        direction: 'horizontal',
      },
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'date',
      title: 'Fecha',
      description: 'Cuándo terminó, o cuándo empezó si sigue en desarrollo. La web muestra solo el mes y el año.',
      type: 'date',
      options: {dateFormat: 'DD/MM/YYYY'},
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'summary',
      title: 'Resumen',
      description: 'Una frase que diga qué hace.',
      type: 'text',
      rows: 2,
      validation: (r) => r.required().max(160),
    }),
    defineField({
      name: 'about',
      title: 'Sobre el proyecto',
      description: 'Qué problema resuelve, cómo funciona y qué se logró. Deja una línea en blanco entre párrafos.',
      type: 'text',
      rows: 8,
      validation: (r) => r.required().max(2000),
    }),
    defineField({
      name: 'team',
      title: 'Equipo',
      description: 'Escribe un nombre y pulsa Enter. Solo personas que aceptaron aparecer.',
      type: 'array',
      of: [defineArrayMember({type: 'string'})],
      options: {layout: 'tags'},
    }),
    defineField({
      name: 'technologies',
      title: 'Tecnologías',
      description: 'Por ejemplo: AWS Lambda, Python.',
      type: 'array',
      of: [defineArrayMember({type: 'string'})],
      options: {layout: 'tags'},
    }),
    defineField({
      name: 'images',
      title: 'Imágenes (opcional)',
      description: 'Fotos o capturas. La primera es la principal. Si faltan, la web dibuja la figura del tema.',
      type: 'array',
      of: [defineArrayMember({type: 'imageWithAlt'})],
    }),
    defineField({name: 'repoUrl', title: 'Repositorio (opcional)', type: 'url'}),
    defineField({name: 'demoUrl', title: 'Enlace al proyecto (opcional)', description: 'Para probarlo o ver un video.', type: 'url'}),
  ],
  preview: {select: {title: 'title', subtitle: 'summary', media: 'images.0'}},
})
