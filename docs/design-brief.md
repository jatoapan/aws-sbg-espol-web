# Identidad visual · AWS Student Builder Group at ESPOL

Los tokens viven en `src/styles/tokens.css`. Se ve en vivo en `/guia-de-estilo/` (página interna,
`noindex`). El porqué está en D-28 a D-31 (`docs/decisiones.md`).

## 1. La idea

La marca **AWS Builder** con aire: figuras negras sobre fichas de color, páginas claras y titulares
monoespaciados. El negro queda para la cabecera, la portada, el galápago y el pie (D-30). Hay dos familias de figuras, en `src/lib/marca/`:

- **Fichas** (`Glifo`): doce formas geométricas. Van en muros, escaleras, el cierre de cada página y el pie.
- **Siluetas** (`Silueta`): objetos que dicen de qué trata algo, como un micrófono para una charla.

Cada página abre con su color aguado, la trama del caparazón y su silueta en una escalera de fichas. No se usan puntos, tableros de cuadros ni el menú en
cápsula: son de la web de CIAP o de versiones anteriores.

El toque propio es el **galápago** de ESPOL (D-29): su caparazón suma una ficha por cada evento y, en Aprende,
una placa por cada paso que completa quien visita (D-31). Lo acompañan
cuatro fichas más del grupo: caparazón, olas, bosque y cerro.

## 2. Color

| Token | Vivo | Hondo | Negro sobre vivo | Blanco sobre hondo |
|---|---|---|---|---|
| naranja | `#ff6200` | `#a6360d` | 7,0:1 | 6,7:1 |
| verde | `#6ee750` | `#3b4400` | 13,2:1 | 10,4:1 |
| azul | `#0578ff` | `#013357` | 5,1:1 | 13,0:1 |
| violeta | `#b052ff` | `#580e98` | 5,5:1 | 10,9:1 |
| rosa | `#ff4d8b` | `#8f0a3e` | 6,7:1 | 9,2:1 |

- El vivo es relleno con texto negro, nunca blanco. También sirve como texto sobre negro.
- El hondo solo es relleno.
- El aguado (`--tinte`) es fondo de encabezados y dibujos, con texto oscuro.
- El color dice el tema o el tipo de evento, y el nombre siempre está escrito al lado.
- Los enlaces de texto van en verde sobre negro y en azul hondo sobre claro.

## 3. Tipografía y forma

- JetBrains Mono 400 en titulares, botones y datos, con espaciado negativo en los títulos grandes.
- Schibsted Grotesk en los textos.
- Sin mayúsculas sostenidas ni etiquetas de adorno sobre los títulos.
- Todo es recto: sin esquinas redondeadas ni degradados.
- Botón principal: blanco sobre negro y negro sobre claro o sobre color.

## 4. Movimiento

Las fichas giran un cuarto de vuelta al pasar el cursor. Las franjas de temas se abren con clic o teclado.
Las secciones entran una vez. Con movimiento reducido se ve el resultado final.

## 5. Marca

- El logo del grupo no se recolorea, recorta ni deforma. El favicon es el mismo mosaico sin letras,
  porque a ese tamaño no se leen.
- AWS va solo como texto. No se usan su logo ni su fuente.
- Las fichas y siluetas son de la herramienta de diseño de AWS Builder. Van siempre negras sobre un color
  y sin deformar. Falta confirmar su permiso de uso (D-28).
- Los logos de aliados van sin modificar, sobre blanco.
