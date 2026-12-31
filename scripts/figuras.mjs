/**
 * Prepara las figuras del tablero (src/components/ui/Tablero.astro): cada bit es un cuadro.
 * Salen de iconos de Lucide (licencia ISC), reducidos a una rejilla de cuadros enteros.
 *
 * Uso: node scripts/figuras.mjs   (escribe src/lib/tablero/figuras.json)
 */
import { readFileSync, writeFileSync } from 'node:fs';
import sharp from 'sharp';

/** Lado de la rejilla: 40 en páginas y cierres; 90 en la portada, donde comparte tablero con el logo. */
const NORMAL = 40;
const PORTADA = 90;

const iconos = {
  nube: 'cloud',
  arquitectura: 'boxes',
  seguridad: 'shield-check',
  codigo: 'git-branch',
  ia: 'sparkles',
  certificacion: 'award',
  eventos: 'calendar-days',
  archivo: 'history',
  proyectos: 'rocket',
  galeria: 'camera',
  equipo: 'users',
  unete: 'user-plus',
  alianza: 'handshake',
  empresa: 'building-2',
  idea: 'lightbulb',
  mision: 'target',
  vision: 'eye',
  perdido: 'search-x',
  taller: 'laptop',
  charla: 'mic',
  hackathon: 'trophy',
  meetup: 'messages-square',
  externo: 'ticket',
  noticias: 'newspaper',
};
const temas = ['nube', 'arquitectura', 'seguridad', 'codigo', 'ia', 'certificacion'];

async function figura(icono, lado) {
  const svg = readFileSync(`node_modules/lucide-static/icons/${icono}.svg`, 'utf8')
    .replace(/width="24"/, `width="${lado * 8}"`)
    .replace(/height="24"/, `height="${lado * 8}"`)
    .replace(/stroke-width="2"/, 'stroke-width="2.1"')
    .replaceAll('currentColor', '#fff');
  const { data } = await sharp(Buffer.from(svg)).resize(lado, lado, { kernel: 'cubic' }).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  return Array.from({ length: lado }, (_, y) => {
    let fila = '';
    for (let x = 0; x < lado; x += 4) {
      let cuatro = 0;
      for (let i = 0; i < 4; i += 1) cuatro = cuatro * 2 + (x + i < lado && data[(y * lado + x + i) * 4 + 3] > 120 ? 1 : 0);
      fila += cuatro.toString(16);
    }
    return fila;
  }).join('');
}

const salida = { normal: {}, portada: {} };
for (const [nombre, icono] of Object.entries(iconos)) salida.normal[nombre] = await figura(icono, NORMAL);
for (const nombre of temas) salida.portada[nombre] = await figura(iconos[nombre], PORTADA);
writeFileSync('src/lib/tablero/figuras.json', `${JSON.stringify(salida)}\n`);
