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

## Gráficos propios

Los íconos pixel (`src/components/ui/pixel-icons.ts`), la cuadrícula y las anotaciones a
mano son SVG y CSS hechos para este proyecto.

## Marcas

"AWS" y "Amazon Web Services" son marcas de Amazon.com, Inc. o sus filiales. El sitio
no incluye logos de AWS (ver `docs/design-brief.md`, sección 5).
