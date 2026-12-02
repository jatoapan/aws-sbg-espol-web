import {CogIcon} from '@sanity/icons/Cog'
import {defineArrayMember, defineField, defineType} from 'sanity'
import {languageField} from './objects/fields'

/** Documento único con los textos y enlaces generales del sitio. */
export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Ajustes del sitio',
  type: 'document',
  icon: CogIcon,
  groups: [
    {name: 'general', title: 'General', default: true},
    {name: 'home', title: 'Portada'},
    {name: 'social', title: 'Redes y contacto'},
  ],
  fields: [
    languageField,
    defineField({name: 'name', title: 'Nombre del grupo', type: 'string', group: 'general', validation: (r) => r.required()}),
    defineField({name: 'shortName', title: 'Nombre corto', type: 'string', group: 'general', validation: (r) => r.required().max(20)}),
    defineField({name: 'university', title: 'Universidad', type: 'string', group: 'general', validation: (r) => r.required()}),
    defineField({name: 'city', title: 'Ciudad', type: 'string', group: 'general', validation: (r) => r.required()}),
    defineField({name: 'foundedYear', title: 'Año de fundación', type: 'number', group: 'general'}),
    defineField({
      name: 'description',
      title: 'Descripción para buscadores',
      type: 'text',
      rows: 3,
      group: 'general',
      validation: (r) => r.required().max(160),
    }),
    defineField({
      name: 'currentTermYear',
      title: 'Año de la directiva actual',
      type: 'number',
      group: 'general',
      description: 'Cambia este número al entrar la nueva directiva. Decide quién sale como "equipo actual".',
      validation: (r) => r.required().integer(),
    }),
    defineField({name: 'defaultOgImage', title: 'Imagen al compartir', type: 'imageWithAlt', group: 'general', description: '1200 × 630 px.'}),

    defineField({
      name: 'hero',
      title: 'Cabecera',
      type: 'object',
      group: 'home',
      fields: [
        defineField({name: 'eyebrow', title: 'Antetítulo', type: 'string'}),
        defineField({name: 'title', title: 'Título', type: 'string', validation: (r) => r.required().max(80)}),
        defineField({name: 'lead', title: 'Bajada', type: 'text', rows: 2, validation: (r) => r.required().max(200)}),
        defineField({name: 'primaryCta', title: 'Botón principal', type: 'link'}),
        defineField({name: 'secondaryCta', title: 'Botón secundario', type: 'link'}),
      ],
    }),
    defineField({
      name: 'pillars',
      title: 'Qué hacemos (pilares)',
      type: 'array',
      group: 'home',
      validation: (r) => r.max(4),
      of: [
        defineArrayMember({
          type: 'object',
          name: 'pillar',
          fields: [
            defineField({name: 'title', title: 'Título', type: 'string', validation: (r) => r.required()}),
            defineField({name: 'text', title: 'Texto', type: 'text', rows: 2, validation: (r) => r.required().max(180)}),
            defineField({
              name: 'icon',
              title: 'Ícono',
              type: 'string',
              options: {list: ['build', 'learn', 'community', 'certify', 'talk', 'network']},
              validation: (r) => r.required(),
            }),
          ],
        }),
      ],
    }),
    defineField({
      name: 'about',
      title: 'Nosotros',
      type: 'object',
      group: 'home',
      fields: [
        defineField({name: 'title', title: 'Título', type: 'string'}),
        defineField({name: 'body', title: 'Texto', type: 'text', rows: 5}),
        defineField({
          name: 'stats',
          title: 'Cifras',
          type: 'array',
          validation: (r) => r.max(4),
          of: [
            defineArrayMember({
              type: 'object',
              name: 'stat',
              fields: [
                defineField({name: 'value', title: 'Valor', type: 'string', description: 'Ej.: 300+'}),
                defineField({name: 'label', title: 'Etiqueta', type: 'string'}),
              ],
            }),
          ],
        }),
      ],
    }),
    defineField({
      name: 'faq',
      title: 'Preguntas frecuentes',
      type: 'array',
      group: 'home',
      validation: (r) => r.max(6),
      of: [
        defineArrayMember({
          type: 'object',
          name: 'faqItem',
          fields: [
            defineField({name: 'question', title: 'Pregunta', type: 'string', validation: (r) => r.required()}),
            defineField({name: 'answer', title: 'Respuesta', type: 'text', rows: 3, validation: (r) => r.required()}),
          ],
          preview: {select: {title: 'question'}},
        }),
      ],
    }),
    defineField({
      name: 'join',
      title: 'Únete',
      type: 'object',
      group: 'home',
      fields: [
        defineField({name: 'title', title: 'Título', type: 'string'}),
        defineField({name: 'text', title: 'Texto', type: 'text', rows: 3}),
      ],
    }),

    defineField({name: 'contactEmail', title: 'Correo de contacto', type: 'email', group: 'social'}),
    defineField({
      name: 'social',
      title: 'Redes',
      type: 'object',
      group: 'social',
      fields: [
        defineField({name: 'meetup', title: 'Meetup', type: 'url'}),
        defineField({name: 'whatsapp', title: 'Comunidad de WhatsApp', type: 'url'}),
        defineField({name: 'instagram', title: 'Instagram', type: 'url'}),
        defineField({name: 'linkedin', title: 'LinkedIn', type: 'url'}),
        defineField({name: 'github', title: 'GitHub', type: 'url'}),
      ],
    }),
  ],
  preview: {prepare: () => ({title: 'Ajustes del sitio'})},
})
