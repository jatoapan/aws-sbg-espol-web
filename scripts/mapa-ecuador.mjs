/**
 * Dibuja Ecuador con placas hexagonales, como las de un caparazón, y guarda `src/lib/marca/ecuador.json`.
 * Uso: node scripts/mapa-ecuador.mjs <ne_50m_admin_0_countries.geojson>  (Natural Earth, dominio público)
 */
import { readFileSync, writeFileSync } from 'node:fs';

const R = 13; // radio de cada placa; 100 unidades = 1 grado
const ciudades = {
  Guayaquil: [-79.89, -2.19], Quito: [-78.47, -0.18], Cuenca: [-79.0, -2.9], Sangolquí: [-78.45, -0.33], Loja: [-79.2, -3.99], Riobamba: [-78.65, -1.67],
  Machala: [-79.96, -3.26], Milagro: [-79.59, -2.13], Manta: [-80.71, -0.97], Ibarra: [-78.12, 0.35], Urcuquí: [-78.2, 0.42], Tulcán: [-77.72, 0.81],
};
const X0 = -81.3;
const Y0 = 1.65;
const plano = ([lon, lat]) => [(lon - X0) * 100, (Y0 - lat) * 100];

const paises = JSON.parse(readFileSync(process.argv[2], 'utf8'));
const { geometry } = paises.features.find((f) => f.properties.ADM0_A3 === 'ECU');
const anillos = geometry.coordinates.map(([exterior]) => exterior.map(plano)).filter((a) => a.some(([x]) => x > -50));
const dentro = ([x, y]) => anillos.some((a) => a.reduce((si, [xi, yi], i) => {
  const [xj, yj] = a.at(i - 1);
  return yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi ? !si : si;
}, false));

const W = Math.sqrt(3) * R;
const placas = [];
for (let f = 0; f * 1.5 * R < 700; f++) for (let c = 0; c * W < 640; c++) {
  const p = [c * W + (f % 2 ? W / 2 : 0), f * 1.5 * R];
  if (dentro(p)) placas.push(p);
}
const libres = [...placas];
const lugar = {};
for (const [nombre, lonlat] of Object.entries(ciudades)) {
  const [x, y] = plano(lonlat);
  libres.sort((a, b) => Math.hypot(a[0] - x, a[1] - y) - Math.hypot(b[0] - x, b[1] - y));
  lugar[nombre] = libres.shift().map(Math.round);
}
const [gx, gy] = lugar.Guayaquil;
/** Placas sin ciudad, por distancia a Guayaquil: el mapa aparece desde allí. */
const ondas = [];
for (const [x, y] of libres) (ondas[Math.floor(Math.hypot(x - gx, y - gy) / 45)] ??= []).push([Math.round(x), Math.round(y)]);
writeFileSync(new URL('../src/lib/marca/ecuador.json', import.meta.url), JSON.stringify({ radio: R, ondas: ondas.filter(Boolean), ciudades: lugar }) + '\n');
const xs = placas.map(([x]) => x), ys = placas.map(([, y]) => y);
console.log(placas.length, 'placas', Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys), lugar);
