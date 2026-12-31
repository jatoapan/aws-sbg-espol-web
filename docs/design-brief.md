# Identidad visual · AWS Student Builder Group at ESPOL

Los tokens viven en `src/styles/tokens.css`. Se ve en vivo en `/guia-de-estilo/` (página interna,
`noindex`). El porqué está en D-27 (`docs/decisiones.md`).

## 1. La idea

Todo sale del **logo**: 5 × 5 cuadros de cinco colores sobre negro. La web es un tablero de cuadros que
se encienden. El tablero dibuja el logo de la portada, la figura de cada página, las fechas de los
eventos y el campus del pie. Fuera de eso no hay adornos.

La estructura de las páginas es la de la web de CIAP. Lo que cambia es la forma: allí hay puntos y
esquinas redondas; aquí, cuadros y esquinas rectas.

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
- El color dice el tema o el tipo de evento, y el nombre siempre está escrito al lado.
- Los enlaces de texto van en verde.

## 3. Tipografía y forma

- Schibsted Grotesk en todo; títulos en 650. JetBrains Mono solo para código.
- Sin mayúsculas sostenidas ni etiquetas de adorno sobre los títulos.
- Todo es recto: sin esquinas redondeadas ni degradados.
- Botón principal blanco con texto negro; sobre una pieza de color, negro.

## 4. Movimiento

El tablero se enciende al entrar en pantalla y deja una estela al paso del cursor. Las secciones entran
una vez. Nada se mueve solo. Con movimiento reducido se ve el resultado final.

## 5. Marca

- El logo del grupo no se recolorea, recorta ni deforma. El favicon es el mismo mosaico sin letras,
  porque a ese tamaño no se leen.
- AWS va solo como texto. No se usan su logo, su fuente ni sus símbolos sin confirmación del programa.
- Los logos de aliados van sin modificar, sobre blanco.
