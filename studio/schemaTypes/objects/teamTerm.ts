import {defineField, defineType} from 'sanity'

/** Un año en la directiva. Una persona puede tener varios. */
export const teamTerm = defineType({
  name: 'teamTerm',
  title: 'Periodo en la directiva',
  type: 'object',
  fields: [
    defineField({
      name: 'year',
      title: 'Año de la directiva',
      type: 'number',
      validation: (r) => r.required().integer().min(2020).max(2100),
    }),
    defineField({name: 'role', title: 'Cargo', type: 'string', description: 'Ej.: Líder, Co-líder, Coordinación de eventos', validation: (r) => r.required()}),
    defineField({name: 'area', title: 'Área o comité', type: 'string'}),
    defineField({
      name: 'order',
      title: 'Orden',
      type: 'number',
      description: 'Posición dentro de la directiva de ese año (1 = primero).',
      initialValue: 10,
      validation: (r) => r.required().integer().min(0),
    }),
  ],
  preview: {
    select: {year: 'year', role: 'role'},
    prepare: ({year, role}) => ({title: `${year ?? '—'} · ${role ?? ''}`}),
  },
})
