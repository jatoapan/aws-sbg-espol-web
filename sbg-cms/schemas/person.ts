import { UserIcon } from '@sanity/icons/User';
import { defineField, defineType } from 'sanity';
import { linkField } from './fields';
import { careers, faculties, isCareerOf, OTHER_CAREER } from './options';

export const person = defineType({
  name: 'person',
  title: 'Persona',
  type: 'document',
  icon: UserIcon,
  fields: [
    defineField({ name: 'firstNames', title: 'Nombres', type: 'string', validation: (rule) => rule.required().max(40) }),
    defineField({ name: 'lastNames', title: 'Apellidos', type: 'string', validation: (rule) => rule.required().max(40) }),
    defineField({
      name: 'faculty',
      title: 'Facultad',
      type: 'string',
      options: { list: faculties },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'career',
      title: 'Carrera',
      description: 'Si no está en la lista, elige «Otra».',
      type: 'string',
      options: { list: careers },
      validation: (rule) => [
        rule.required(),
        rule.custom((career: string | undefined, { document }) => {
          const faculty = document?.['faculty'];
          if (!career || typeof faculty !== 'string') return true;
          return isCareerOf(career, faculty) || 'Esta carrera es de otra facultad. Revisa las dos.';
        }),
      ],
    }),
    defineField({
      name: 'otherCareer',
      title: '¿Cuál?',
      type: 'string',
      hidden: ({ document }) => document?.['career'] !== OTHER_CAREER,
      validation: (rule) =>
        rule.max(60).custom((value, { document }) => document?.['career'] !== OTHER_CAREER || Boolean(value?.trim()) || 'Escribe la carrera.'),
    }),
    defineField({
      name: 'photo',
      title: 'Foto (opcional)',
      description: 'Retrato, con permiso de la persona. Si falta, la web pone una figura. También sale en los proyectos que firma.',
      type: 'image',
      options: { accept: 'image/*', hotspot: true },
    }),
    linkField('linkedin', 'LinkedIn (opcional)'),
    linkField('github', 'GitHub (opcional)'),
  ],
  orderings: [{ title: 'Apellidos', name: 'lastNames', by: [{ field: 'lastNames', direction: 'asc' }] }],
  preview: {
    select: { first: 'firstNames', last: 'lastNames', career: 'career', media: 'photo' },
    prepare: ({ first, last, career, media }) => ({
      title: [first, last].filter(Boolean).join(' '),
      subtitle: career,
      media,
    }),
  },
});
