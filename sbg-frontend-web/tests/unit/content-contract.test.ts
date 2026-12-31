/**
 * Contrato entre Sanity y los datos de ejemplo (D-03).
 *
 * Ejecuta las consultas GROQ reales de `lib/data/sanity/` con groq-js (el motor GROQ oficial, en memoria)
 * sobre documentos con la forma cruda que guarda Sanity y compara el resultado con objetos escritos
 * con los tipos de `types/domain.ts`. Si alguien cambia un esquema o una consulta y rompe la forma que
 * esperan los componentes, falla aquí, sin necesitar una cuenta de Sanity.
 */
import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { evaluate, parse } from 'groq-js';
import { eventEnd } from '../../src/lib/data/dates';
import { mockSource } from '../../src/mocks';
import { adaptBoards, adaptEvents, adaptPartners, adaptProjects, QUERIES, withoutNulls } from '../../src/lib/data/sanity';
import { slugify, uniqueSlugs } from '../../src/lib/data/slugs';
import type { Board, Event, Partner, Project } from '../../src/types/domain';
import { conEnlaces, modalidad, sinEnlaces, ubicacion } from '../../src/lib/events';
import { completarTextos, textosOriginales } from '../../src/config/texts';
import { temas, tipoDeEvento } from '../../src/lib/topics';
import { areas, audiences, eventCategories, projectStatuses } from '../../../sbg-cms/schemas/options';
import { ui } from '../../src/lib/labels';

const asset = (id: string, width: number, height: number) => ({
  _id: id, _type: 'sanity.imageAsset', url: `https://cdn.sanity.io/images/p/d/${id}.jpg`, metadata: { dimensions: { width, height } },
});
const img = (ref: string, alt?: string) => ({ _type: 'image', asset: { _type: 'reference', _ref: ref }, ...(alt && { alt }) });

const dataset = [
  asset('image-a', 1600, 900),
  asset('image-b', 800, 800),
  {
    _id: 'ev1', _type: 'event', _createdAt: '2026-01-01T00:00:00Z', title: 'Evento', category: 'jornada', audience: 'espol', startsAt: '2026-05-01T22:00:00Z',
    endsAt: '2026-05-01T23:00:00Z', place: 'En línea', summary: 'Resumen', image: img('image-a'), photos: [{ _key: 'g1', ...img('image-b', 'Grupo') }],
  },
  { _id: 'ev2', _type: 'event', _createdAt: '2026-01-02T00:00:00Z', title: 'Evento', startsAt: '2026-06-01T22:00:00Z' },
  { _id: 'pr1', _type: 'project', title: 'Proyecto', summary: 'Resumen', areas: ['nube'], date: '2026-05-01', about: 'Texto', images: [{ _key: 'i1', ...img('image-a', 'Captura') }] },
  { _id: 'pe1', _type: 'person', firstNames: 'Ana', lastNames: 'Pérez', career: 'otra', otherCareer: 'Física', linkedin: 'https://l.example/', photo: img('image-b') },
  {
    _id: 'bo1', _type: 'board', period: '2026',
    members: [{ _key: 'm1', role: 'Líder', person: { _type: 'reference', _ref: 'pe1' } }, { _key: 'm2', role: 'Vocal', person: { _type: 'reference', _ref: 'borrada' } }],
  },
  { _id: 'pa1', _type: 'partner', name: 'Aliado', logo: img('image-b'), href: 'https://a.example/' },
  { _id: 'metrics', _type: 'metrics', members: '248' },
  { _id: 'texts', _type: 'texts', home: { title: 'Otro título', intro: '  ' } },
];

async function run<T>(query: string): Promise<T> {
  return withoutNulls(await (await evaluate(parse(query), { dataset })).get()) as T;
}
type Raw<F extends (raw: never) => unknown> = Parameters<F>[0];

const imageA = { url: 'https://cdn.sanity.io/images/p/d/image-a.jpg', width: 1600, height: 900 };
const imageB = { url: 'https://cdn.sanity.io/images/p/d/image-b.jpg', width: 800, height: 800 };

describe('consultas GROQ', () => {
  test('todas se pueden analizar', () => {
    for (const [name, query] of Object.entries(QUERIES)) assert.doesNotThrow(() => parse(query), `la consulta "${name}" no es GROQ válido`);
  });

  test('eventos: completo y con valores por defecto', async () => {
    const expected = [
      {
        _id: 'ev1', title: 'Evento', slug: 'evento', kind: 'jornada', audience: 'espol', startsAt: '2026-05-01T22:00:00Z', endsAt: '2026-05-01T23:00:00Z',
        place: 'En línea', summary: 'Resumen', coverImage: { ...imageA, alt: 'Afiche de Evento' }, gallery: [{ ...imageB, alt: 'Grupo' }],
      },
      { _id: 'ev2', title: 'Evento', slug: 'evento-2', kind: 'otra', audience: 'publico', startsAt: '2026-06-01T22:00:00Z', place: '', summary: '', gallery: [] },
    ] satisfies Event[];
    assert.deepEqual(adaptEvents(await run<Raw<typeof adaptEvents>>(QUERIES.events)), expected);
  });

  test('proyecto con valores por defecto', async () => {
    const expected = [
      {
        _id: 'pr1', title: 'Proyecto', slug: 'proyecto', summary: 'Resumen', temas: ['nube'], status: 'desarrollo', date: '2026-05-01', about: 'Texto',
        team: [], technologies: [], images: [{ ...imageA, alt: 'Captura' }],
      },
    ] satisfies Project[];
    assert.deepEqual(adaptProjects(await run<Raw<typeof adaptProjects>>(QUERIES.projects)), expected);
  });

  test('Core Team: une cargo y persona, y omite a quien ya no existe', async () => {
    const expected = [
      { period: '2026', members: [{ name: 'Ana Pérez', role: 'Líder', career: 'Física', photo: { ...imageB, alt: 'Foto de Ana Pérez' }, linkedin: 'https://l.example/' }] },
    ] satisfies Board[];
    assert.deepEqual(adaptBoards(await run<Raw<typeof adaptBoards>>(QUERIES.boards)), expected);
  });

  test('aliado', async () => {
    const expected = [{ _id: 'pa1', name: 'Aliado', url: 'https://a.example/', logo: { ...imageB, alt: 'Logo de Aliado' } }] satisfies Partner[];
    assert.deepEqual(adaptPartners(await run<Raw<typeof adaptPartners>>(QUERIES.partners)), expected);
  });

  test('cifras y textos', async () => {
    assert.deepEqual(await run(QUERIES.metrics), { members: '248' });
    const { home, join } = completarTextos(await run(QUERIES.texts));
    assert.equal(home.title, 'Otro título');
    assert.equal(home.intro, textosOriginales.home.intro, 'un texto en blanco deja el original');
    assert.deepEqual(join, textosOriginales.join);
  });
});

describe('listas del panel', () => {
  const values = (list: { value: string }[]) => list.map(({ value }) => value).sort();
  test('coinciden con las de la web', () => {
    assert.deepEqual(values(areas), temas.map(({ slug }) => slug as string).sort());
    assert.deepEqual(values(eventCategories), Object.keys(tipoDeEvento).sort());
    assert.deepEqual(values(audiences), Object.keys(ui.events.audiences).sort());
    assert.deepEqual(values(projectStatuses), Object.keys(ui.projects.states).sort());
  });
});

describe('direcciones', () => {
  test('salen del título', () => assert.equal(slugify('AWS para principiantes | 101: ¿qué es?'), 'aws-para-principiantes-101-que-es'));
  test('no se repiten', () => assert.deepEqual(uniqueSlugs(['A', 'a']), ['a', 'a-2']));
});

describe('descripción y lugar de un evento', () => {
  const text = 'Con Ana.\nGrabación: https://youtu.be/abc.';
  test('las direcciones se vuelven enlaces, sin el punto final', () =>
    assert.deepEqual(conEnlaces(text), [{ text: 'Con Ana.\nGrabación: ' }, { text: 'youtu.be', href: 'https://youtu.be/abc' }, { text: '.' }]));
  test('no son enlaces otros protocolos', () => assert.deepEqual(conEnlaces('javascript:alert(1)'), [{ text: 'javascript:alert(1)' }]));
  test('una dirección mal escrita queda como texto', () => assert.ok(conEnlaces('mira https://[ y ya').every(({ href }) => !href)));
  test('las tarjetas no muestran direcciones', () => assert.equal(sinEnlaces(text), 'Con Ana.'));
  test('la modalidad sale del lugar', () => {
    assert.equal(modalidad('En línea'), 'Online');
    assert.equal(modalidad('FIEC, aula 101'), 'Offline');
    assert.equal(modalidad('Aula 101 y Zoom'), 'Mixed');
  });
  test('todo evento tiene ubicación para los buscadores', () => {
    assert.deepEqual(ubicacion('En línea', 'https://a.b/'), { '@type': 'VirtualLocation', url: 'https://a.b/' });
    assert.equal([ubicacion('Aula 101 y Zoom', 'https://a.b/')].flat().length, 2);
  });
});

describe('datos de ejemplo', () => {
  test('hay al menos un evento futuro y uno pasado', async () => {
    const events = await mockSource.listEvents();
    assert.ok(events.some((e) => eventEnd(e) > new Date()));
    assert.ok(events.some((e) => eventEnd(e) <= new Date()));
  });

  test('las direcciones son las que saldrían de su título', async () => {
    for (const items of [await mockSource.listEvents(), await mockSource.listProjects()]) {
      assert.deepEqual(items.map(({ slug }) => slug), uniqueSlugs(items.map(({ title }) => title)));
    }
  });

  test('los eventos y proyectos de ejemplo van rotulados', async () => {
    assert.ok([...(await mockSource.listEvents()), ...(await mockSource.listProjects())].every((item) => item.sample));
  });
});
