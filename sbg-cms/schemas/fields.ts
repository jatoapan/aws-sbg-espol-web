/** Campos que se repiten en varios formularios. */
import { defineArrayMember, defineField } from 'sanity';

const altField = defineField({
  name: 'alt',
  title: 'Qué se ve en la foto (opcional)',
  description: 'Una frase corta para quienes no pueden ver la imagen.',
  type: 'string',
});
const image = { type: 'image' as const, options: { accept: 'image/*' }, fields: [altField] };

/** Foto que la web recorta: se puede marcar qué parte debe verse siempre. */
const focusedImage = { ...image, options: { ...image.options, hotspot: true } };

/** Máximo de fotos por evento y por proyecto: llenan dos filas de tres. */
const MAX_PHOTOS = 6;

/** Varias fotos en cuadrícula; se pueden arrastrar todas a la vez. */
export const photosField = (name: string, title: string, description: string, max = MAX_PHOTOS) =>
  defineField({
    name,
    title,
    description: `Hasta ${max}. ${description}`,
    type: 'array',
    of: [defineArrayMember(focusedImage)],
    options: { layout: 'grid' },
    validation: (rule) => rule.max(max).error(`Deja ${max} fotos como máximo.`),
  });

export const linkField = (name: string, title: string, description?: string) =>
  defineField({
    name,
    title,
    ...(description && { description }),
    type: 'url',
    validation: (rule) => rule.uri({ scheme: ['https', 'http'] }),
  });

/** Lista de nombres: se escribe uno y se pulsa Enter. */
export const tagsField = (name: string, title: string, example: string, required = true) =>
  defineField({
    name,
    title,
    description: `Escribe uno y pulsa Enter. Por ejemplo: ${example}.`,
    type: 'array',
    of: [defineArrayMember({ type: 'string' })],
    options: { layout: 'tags' },
    validation: (rule) => (required ? rule.required().min(1).unique() : rule.unique()),
  });

/** Hora de Guayaquil, sea cual sea la del equipo de quien edita. */
const guayaquil = {
  dateFormat: 'DD/MM/YYYY',
  timeFormat: 'HH:mm',
  displayTimeZone: 'America/Guayaquil',
  allowTimeZoneSwitch: false,
};

export const startField = (name: string, title: string, description?: string) =>
  defineField({
    name,
    title,
    ...(description && { description }),
    type: 'datetime',
    options: guayaquil,
    validation: (rule) => rule.required(),
  });

export const endField = (name: string, title: string, start: string, description: string) =>
  defineField({
    name,
    title,
    description,
    type: 'datetime',
    options: guayaquil,
    validation: (rule) => [
      rule.required(),
      rule.min(rule.valueOfField(start)).error('Debe ser posterior al inicio.'),
    ],
  });
