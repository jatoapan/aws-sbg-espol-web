/**
 * Contrato entre Sanity y los datos de ejemplo (D-03).
 *
 * Ejecuta las consultas GROQ reales de `sanity.ts` con groq-js (el motor GROQ oficial,
 * en memoria) sobre documentos con la forma cruda que guarda Sanity, y compara el
 * resultado con objetos escritos con los tipos de `types.ts`. Si alguien cambia un
 * schema o una consulta y rompe la forma que esperan los componentes, falla aquí,
 * sin necesitar una cuenta de Sanity.
 */
import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { evaluate, parse } from 'groq-js';
import { QUERIES } from '../../src/lib/content/sanity';
import { mockSource } from '../../src/lib/content/mock';
import type { Event, EventSummary, NewsPost, Project, SiteSettings, Sponsor, TeamMember } from '../../src/lib/content/types';

// --- Documentos crudos, como los guarda Sanity ------------------------------

const asset = (id: string, w: number, h: number) => ({
  _id: id,
  _type: 'sanity.imageAsset',
  url: `https://cdn.sanity.io/images/p/d/${id}.jpg`,
  metadata: { dimensions: { width: w, height: h } },
});
const img = (ref: string, alt?: string, caption?: string) => ({
  _type: 'imageWithAlt',
  asset: { _type: 'reference', _ref: ref },
  ...(alt !== undefined && { alt }),
  ...(caption && { caption }),
});

const dataset = [
  asset('image-a', 1600, 900),
  asset('image-b', 800, 800),
  {
    _id: 'siteSettings',
    _type: 'siteSettings',
    language: 'es',
    name: 'Grupo',
    shortName: 'G',
    university: 'U',
    city: 'Guayaquil',
    description: 'Desc',
    currentTermYear: 2026,
    social: { _type: 'object', meetup: 'https://m.example/' },
    hero: { title: 'T', lead: 'L', primaryCta: { _type: 'link', label: 'Únete', url: '/unete/' } },
    pillars: [{ _key: 'k1', _type: 'pillar', title: 'P', text: 'X', icon: 'build' }],
    faq: [{ _key: 'f1', _type: 'faqItem', question: 'Q', answer: 'A' }],
  },
  {
    _id: 'sp1',
    _type: 'sponsor',
    name: 'Aliado',
    slug: { _type: 'slug', current: 'aliado' },
    kind: 'aliado',
    logo: img('image-b', 'Logo de Aliado'),
  },
  {
    _id: 'ev1',
    _type: 'event',
    language: 'es',
    title: 'Evento',
    slug: { _type: 'slug', current: 'evento' },
    startsAt: '2026-05-01T22:00:00Z',
    summary: 'Resumen',
    format: 'presencial',
    kind: 'externo',
    organizer: 'Comunidad X',
    speakers: [{ _key: 's1', _type: 'speaker', name: 'Ana' }],
    venue: { _type: 'venue', name: 'Auditorio' },
    coverImage: img('image-a', 'Portada'),
    isMilestone: true,
    milestoneLabel: 'Hito',
    resources: [{ _key: 'm1', _type: 'recurso', kind: 'grabacion', url: 'https://v.example/' }],
    gallery: [{ ...img('image-a', '', 'Pie'), _key: 'g1' }],
    program: [{ _key: 'p1', _type: 'sesion', title: 'Sesión', speakers: [{ _key: 's2', _type: 'speaker', name: 'Beto' }] }],
    partners: [{ _key: 'r2', _type: 'reference', _ref: 'sp1' }],
    body: [
      { _key: 'b1', _type: 'block', style: 'normal', markDefs: [], children: [{ _key: 'c', _type: 'span', text: 'Hola', marks: [] }] },
      { _key: 'b2', ...img('image-b', 'En línea') },
    ],
  },
  {
    _id: 'nw1',
    _type: 'news',
    title: 'Noticia',
    slug: { _type: 'slug', current: 'noticia' },
    publishedAt: '2026-05-02T10:00:00Z',
    excerpt: 'E',
    body: [],
    relatedEvent: { _type: 'reference', _ref: 'ev1' },
  },
  {
    _id: 'pr1',
    _type: 'project',
    title: 'Proyecto',
    slug: { _type: 'slug', current: 'proyecto' },
    summary: 'Resumen',
    temas: ['nube'],
    date: '2026-05-01',
    about: 'Texto',
    images: [{ ...img('image-a', 'Captura'), _key: 'i1' }],
  },
  {
    _id: 'tm1',
    _type: 'teamMember',
    name: 'Ana',
    slug: { _type: 'slug', current: 'ana' },
    terms: [{ _key: 't1', _type: 'teamTerm', year: 2026, role: 'Líder' }],
  },
  // Un documento en otro idioma no debe aparecer en consultas en español.
  { _id: 'ev-en', _type: 'event', language: 'en', title: 'Event', slug: { _type: 'slug', current: 'event' }, startsAt: '2026-01-01T00:00:00Z' },
];

/** Igual que `withoutNulls` en sanity.ts: GROQ devuelve null en campos vacíos. */
function clean(value: unknown): unknown {
  if (value === null) return undefined;
  if (Array.isArray(value)) return value.map(clean).filter((v) => v !== undefined);
  if (typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value as Record<string, unknown>)
        .map(([k, v]) => [k, clean(v)] as const)
        .filter(([, v]) => v !== undefined),
    );
  }
  return value;
}

async function run(query: string, params: Record<string, unknown> = {}) {
  const result = await evaluate(parse(query), { dataset, params: { lang: 'es', ...params } });
  return clean(await result.get());
}

// --- Resultados esperados, escritos con los tipos del sitio ------------------

const imageA = { url: 'https://cdn.sanity.io/images/p/d/image-a.jpg', width: 1600, height: 900 };
const imageB = { url: 'https://cdn.sanity.io/images/p/d/image-b.jpg', width: 800, height: 800 };

const eventSummary = {
  _id: 'ev1',
  lang: 'es',
  title: 'Evento',
  slug: 'evento',
  startsAt: '2026-05-01T22:00:00Z',
  summary: 'Resumen',
  format: 'presencial',
  kind: 'externo',
  organizer: 'Comunidad X',
  speakers: [{ name: 'Ana' }],
  venue: { name: 'Auditorio' },
  coverImage: { ...imageA, alt: 'Portada' },
  isMilestone: true,
  milestoneLabel: 'Hito',
  showOnHome: true,
  tags: [],
  resources: [{ kind: 'grabacion', url: 'https://v.example/' }],
} satisfies EventSummary;

describe('consultas GROQ', () => {
  test('todas se pueden analizar', () => {
    for (const [name, query] of Object.entries(QUERIES)) {
      assert.doesNotThrow(() => parse(query), `la consulta "${name}" no es GROQ válido`);
    }
  });

  test('evento completo', async () => {
    const expected = {
      ...eventSummary,
      body: [
        { _key: 'b1', _type: 'block', style: 'normal', markDefs: [], children: [{ _key: 'c', _type: 'span', text: 'Hola', marks: [] }] },
        { _key: 'b2', _type: 'imageWithAlt', asset: { _type: 'reference', _ref: 'image-b' }, ...imageB, alt: 'En línea' },
      ],
      gallery: [{ ...imageA, alt: '', caption: 'Pie' }],
      program: [{ title: 'Sesión', speakers: [{ name: 'Beto' }] }],
      partners: [{ _id: 'sp1', name: 'Aliado', slug: 'aliado', kind: 'aliado', logo: { ...imageB, alt: 'Logo de Aliado' } }],
    } satisfies Event;
    assert.deepEqual(await run(QUERIES.event, { slug: 'evento' }), expected);
  });

  test('listado de eventos filtra por idioma', async () => {
    assert.deepEqual(await run(QUERIES.events), [eventSummary]);
  });

  test('noticia sin idioma cuenta como español', async () => {
    const expected = {
      _id: 'nw1',
      lang: 'es',
      title: 'Noticia',
      slug: 'noticia',
      publishedAt: '2026-05-02T10:00:00Z',
      excerpt: 'E',
      body: [],
      relatedEvent: { title: 'Evento', slug: 'evento', startsAt: '2026-05-01T22:00:00Z' },
    } satisfies NewsPost;
    assert.deepEqual(await run(QUERIES.newsPost, { slug: 'noticia' }), expected);
  });

  test('miembro del equipo con valores por defecto', async () => {
    const expected = [
      { _id: 'tm1', lang: 'es', name: 'Ana', slug: 'ana', links: [], terms: [{ year: 2026, role: 'Líder', order: 10 }] },
    ] satisfies TeamMember[];
    assert.deepEqual(await run(QUERIES.teamMembers), expected);
  });

  test('aliado con valores por defecto', async () => {
    const expected = [
      { _id: 'sp1', lang: 'es', name: 'Aliado', slug: 'aliado', kind: 'aliado', logo: { ...imageB, alt: 'Logo de Aliado' }, active: true, order: 10 },
    ] satisfies Sponsor[];
    assert.deepEqual(await run(QUERIES.sponsors), expected);
  });

  test('proyecto con valores por defecto', async () => {
    const expected = [
      {
        _id: 'pr1', lang: 'es', title: 'Proyecto', slug: 'proyecto', summary: 'Resumen', temas: ['nube'], status: 'desarrollo',
        date: '2026-05-01', about: 'Texto', team: [], technologies: [], images: [{ ...imageA, alt: 'Captura' }],
      },
    ] satisfies Project[];
    assert.deepEqual(await run(QUERIES.projects), expected);
  });

  test('ajustes del sitio', async () => {
    const expected = {
      lang: 'es',
      name: 'Grupo',
      shortName: 'G',
      university: 'U',
      city: 'Guayaquil',
      description: 'Desc',
      social: { meetup: 'https://m.example/' },
      currentTermYear: 2026,
      hero: { title: 'T', lead: 'L', primaryCta: { label: 'Únete', url: '/unete/' } },
      pillars: [{ title: 'P', text: 'X', icon: 'build' }],
      about: { title: '', body: '', stats: [] },
      faq: [{ question: 'Q', answer: 'A' }],
      join: { title: '', text: '' },
    } satisfies SiteSettings;
    assert.deepEqual(await run(QUERIES.siteSettings), expected);
  });
});

describe('datos de ejemplo', () => {
  test('hay al menos un evento futuro y uno pasado', async () => {
    const events = await mockSource.listEvents('es');
    const now = Date.now();
    assert.ok(events.some((e) => new Date(e.endsAt ?? e.startsAt).getTime() > now));
    assert.ok(events.some((e) => new Date(e.endsAt ?? e.startsAt).getTime() <= now));
  });

  test('los slugs son únicos por tipo', async () => {
    const groups = [
      await mockSource.listEvents('es'),
      await mockSource.listNews('es'),
      await mockSource.listTeamMembers('es'),
      await mockSource.listSponsors('es'),
      await mockSource.listProjects('es'),
    ];
    for (const items of groups) {
      const slugs = items.map((i) => i.slug);
      assert.equal(new Set(slugs).size, slugs.length, `slugs repetidos: ${slugs.join(', ')}`);
    }
  });

  test('los eventos y proyectos de ejemplo van rotulados', async () => {
    const items = [...(await mockSource.listEvents('es')), ...(await mockSource.listProjects('es'))];
    assert.ok(items.every((item) => item.sample));
  });
});
