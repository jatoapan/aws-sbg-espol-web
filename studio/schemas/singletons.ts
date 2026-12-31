/** Ficha única: existe una sola vez y no se puede duplicar. */
import { ChartUpwardIcon } from '@sanity/icons/ChartUpward';
import { defineField, defineType } from 'sanity';

const figure = (name: string, title: string, description: string) =>
  defineField({ name, title, description, type: 'string', validation: (rule) => rule.max(8) });

export const metrics = defineType({
  name: 'metrics',
  title: 'La comunidad en cifras',
  type: 'document',
  icon: ChartUpwardIcon,
  description: 'Los eventos y las personas del Core Team se cuentan solos.',
  fields: [
    figure('members', 'Personas en Meetup (opcional)', 'El total que muestra Meetup. Por ejemplo: 248.'),
    figure('followers', 'Seguidores (opcional)', 'En Instagram. Por ejemplo: +500.'),
  ],
  preview: { prepare: () => ({ title: 'La comunidad en cifras' }) },
});
