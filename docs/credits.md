# Créditos de imágenes, fuentes y material de terceros

Toda imagen, fuente o recurso de terceros que use el sitio queda registrado aquí, con su
fuente, autor y licencia. Las fotos de relleno se marcan como **temporales**: se
reemplazan por fotos propias del grupo con autorización de quienes aparecen.

## Fuentes

| Fuente | Archivo | Autor | Licencia | Origen |
|---|---|---|---|---|
| Schibsted Grotesk (variable) | `public/fonts/schibsted-grotesk-latin-wght-normal.woff2` | The Schibsted-Grotesk Project Authors | SIL OFL 1.1 (`public/fonts/OFL-schibsted-grotesk.txt`) | npm `@fontsource-variable/schibsted-grotesk@5.3.0` |
| JetBrains Mono (variable) | `public/fonts/jetbrains-mono-latin-wght-normal.woff2` | The JetBrains Mono Project Authors | SIL OFL 1.1 (`public/fonts/OFL-jetbrains-mono.txt`) | npm `@fontsource-variable/jetbrains-mono@5.3.0` |

## Fotos de lugares y objetos

En `public/images/lugares/`, sin personas reconocibles. **Sí se publican** y completan los muros de fotos.

| Archivo | Qué muestra | Autor | Origen | Licencia |
|---|---|---|---|---|
| `fiec-*.jpg` | Entrada de la FIEC, recortada | Yesi B. Valdez | https://commons.wikimedia.org/wiki/File:FACHADA_DE_FIEC2.jpg | CC BY-SA 4.0: el crédito sale junto a la foto |
| `mesa-*.jpg` | Mesa con laptops | Sin anotar | https://images.unsplash.com/photo-1519389950473-47ba0277781c | Licencia de Unsplash |
| `microfono-*.jpg` | Micrófono | Sin anotar | https://images.unsplash.com/photo-1475721027785-f74eccf877e2 | Licencia de Unsplash |

## Fotos de relleno

En `public/images/placeholder/`. Son de Unsplash (su licencia no obliga a citar al autor, que no se anotó) y salen
personas ajenas a la comunidad. **Solo se ven en desarrollo**, con `PUBLIC_CONTENT_MIX=1`; el build las borra de `dist/`.
Desaparecen de cada evento al subirle fotos propias en el panel.

| Archivo | Origen |
|---|---|
| `equipo-*.jpg` | https://images.unsplash.com/photo-1522071820081-009f0129c71c |
| `ayuda-*.jpg` | https://images.unsplash.com/photo-1531482615713-2afd69097998 |
| `charla-*.jpg` | https://images.unsplash.com/photo-1524178232363-1fb2b075b655 |
| `auditorio-*.jpg` | https://images.unsplash.com/photo-1540575467063-178a50c2df87 |
| `taller-*.jpg` | https://images.unsplash.com/photo-1504384308090-c894fdcc538d |
| `risas-*.jpg` | https://images.unsplash.com/photo-1523240795612-9a054b0db644 |
| `ideas-*.jpg` | https://images.unsplash.com/photo-1552664730-d307ca884978 |
| `servidores-*.jpg` | https://images.unsplash.com/photo-1573164713988-8665fc963095 |
| `conversatorio-*.jpg` | https://images.unsplash.com/photo-1515187029135-18ee286d815b |
| `amigos-*.jpg` | https://images.unsplash.com/photo-1529156069898-49953e39b3ac |
| `presentacion-*.jpg` | https://images.unsplash.com/photo-1505373877841-8d25f7d46678 |
| `manos-*.jpg` | https://images.unsplash.com/photo-1517245386807-bb43f82c33c4 |

## Gráficos propios

El logo del grupo está redibujado en `src/components/layout/Logo.astro`.

Son dibujos propios el galápago, el caparazón, las olas, el bosque y el cerro
(`src/lib/marca/propios.json` y `src/components/sections/GalapagoDibujo.astro`).

## Figuras de AWS Builder

| Recurso | Dónde | Origen | Licencia |
|---|---|---|---|
| 12 fichas geométricas | `src/lib/marca/glifos.json` | Herramienta de diseño de AWS Builder (`awsbuildercommunitydesign.manyone.com`) | **Por confirmar**: la herramienta no muestra condiciones de uso |
| 26 siluetas | `src/lib/marca/siluetas.json` | La misma herramienta | **Por confirmar** |

## Íconos y mapa

| Recurso | Dónde | Autor | Licencia |
|---|---|---|---|
| Íconos de interfaz | `src/components/ui/iconos.ts` | Lucide (npm `lucide-static`) | ISC |
| Mapa del campus | `src/assets/mapa-campus.svg` | Colaboradores de OpenStreetMap; dibujo de la web de CIAP con otros colores | ODbL: la atribución se muestra junto al mapa |

## Marcas

"AWS" y "Amazon Web Services" son marcas de Amazon.com, Inc. o sus filiales. El sitio
no incluye logos de AWS (ver `docs/design-brief.md`, sección 5).

El mapa de Ecuador (`src/lib/marca/ecuador.json`) se genera con `scripts/mapa-ecuador.mjs` desde Natural Earth (dominio
público).
