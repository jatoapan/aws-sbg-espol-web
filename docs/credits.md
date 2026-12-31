# Créditos de imágenes, fuentes y material de terceros

Toda imagen, fuente o recurso de terceros que use el sitio queda registrado aquí, con su
fuente, autor y licencia. Las fotos de relleno se marcan como **temporales**: se
reemplazan por fotos propias del grupo con autorización de quienes aparecen.

## Fuentes

| Fuente | Archivo | Autor | Licencia | Origen |
|---|---|---|---|---|
| Schibsted Grotesk (variable) | `public/fonts/schibsted-grotesk-latin-wght-normal.woff2` | The Schibsted-Grotesk Project Authors | SIL OFL 1.1 (`public/fonts/OFL-schibsted-grotesk.txt`) | npm `@fontsource-variable/schibsted-grotesk@5.3.0` |
| JetBrains Mono (variable) | `public/fonts/jetbrains-mono-latin-wght-normal.woff2` | The JetBrains Mono Project Authors | SIL OFL 1.1 (`public/fonts/OFL-jetbrains-mono.txt`) | npm `@fontsource-variable/jetbrains-mono@5.3.0` |

## Fotos de relleno (temporales)

Solo se usan en los datos de ejemplo (`src/lib/content/mock/images.ts`) y se muestran
únicamente mientras la web usa esos datos. Sin personas. Buscadas en Wikimedia Commons
con `photos.mjs search` (solo licencias CC0, CC BY, CC BY-SA o dominio público) y revisadas
a tamaño completo. La atribución se muestra en el pie (`src/lib/placeholder-credits.ts`):
mantener las dos listas iguales.

| Archivo | Qué muestra | Autor | Fuente (URL) | Licencia | Temporal |
|---|---|---|---|---|---|
| `photo-f50041916*.jpg` | Entrada del edificio de la FIEC (ESPOL), con un mural de mosaico | Yesi B. Valdez | https://commons.wikimedia.org/wiki/File:FACHADA_DE_FIEC2.jpg | CC BY-SA 4.0 | Sí: reemplazar por foto propia |
| `photo-f120800147*.jpg` | Pasillo de un centro de datos entre racks (no es de ESPOL) | PiDatacenters | https://commons.wikimedia.org/wiki/File:Racks_Amravati_Data_Center.jpg | CC BY-SA 4.0 | Sí: reemplazar por foto propia |
| `photo-f736187*.jpg` | Vista del río Guayas y el centro de Guayaquil desde el cerro Santa Ana | Marc Figueras (Oersted) | https://commons.wikimedia.org/wiki/File:Guayas_from_Santa_Ana.JPG | Dominio público | Sí: reemplazar por foto propia |
| `photo-f113714930*.jpg` | Placa de circuito grabada a mano | Tinux | https://commons.wikimedia.org/wiki/File:Circuit_board_after_manual_etching.jpg | CC0 | Sí: reemplazar por foto propia |
| `photo-f4556037*.jpg` | Cables de red en un conmutador | ShakataGaNai | https://commons.wikimedia.org/wiki/File:Network_switches.jpg | CC BY-SA 3.0 | Sí: reemplazar por foto propia |
| `photo-f59899878*.jpg` | Vista desde las Peñas (Guayaquil) hacia el río | Diegoarielvega | https://commons.wikimedia.org/wiki/File:Barrio_Las_Pe%C3%B1as,_Guayaquil,_Ecuador.jpg | CC BY-SA 4.0 | Sí: reemplazar por foto propia |

## Gráficos propios

El logo del grupo está redibujado en `src/components/layout/Logo.astro`.

Son dibujos propios el galápago, el caparazón, las olas, el bosque y el cerro
(`src/lib/marca/propios.json` y `src/components/home/Galapago.astro`).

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
