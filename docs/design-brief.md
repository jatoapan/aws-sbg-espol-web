# Identidad visual · AWS Student Builder Group at ESPOL

Los tokens viven en `src/styles/tokens.css`. Se ve en vivo en `/guia-de-estilo/` (página interna,
`noindex`). El porqué está en D-26 (`docs/decisiones.md`).

## 1. La idea

Cada evento del grupo es una **ficha**: un cuadro recto de color con una figura negra. Juntas forman
el mosaico de la portada, que crece solo con cada evento publicado.

- El **color** dice el tipo: azul charla, verde taller, naranja hackathon, violeta meetup, rosa
  evento externo, blanco otro. No se usa un color de ficha para decorar un evento de otro tipo.
- La **figura** es la del evento y se repite en la portada, los listados y el año en semanas.
- El color nunca va solo: el tipo siempre está escrito.
- Fuera de los eventos, las fichas van en blanco (pilares de «Quiénes somos»).

## 2. Color

| Token | Vivo | Hondo | Tinta sobre vivo | Hondo sobre blanco |
|---|---|---|---|---|
| azul | `#0578ff` | `#013357` | 5,1:1 | 13,0:1 |
| verde | `#6ee750` | `#3b4400` | 13,2:1 | 10,4:1 |
| naranja | `#ff6200` | `#a6360d` | 7,0:1 | 6,7:1 |
| violeta | `#b052ff` | `#580e98` | 5,5:1 | 10,9:1 |
| rosa | `#ff4d8b` | `#8f0a3e` | 6,7:1 | 9,2:1 |

El vivo es relleno, siempre con tinta encima, nunca texto blanco. Para texto sobre claro, el hondo.
Las bandas alternan blanco, `superficie` y negro; el cierre «Únete» va en naranja.

## 3. Tipografía y forma

- Titulares, botones y datos cortos: JetBrains Mono, peso normal. Textos: Schibsted Grotesk.
- Sin mayúsculas sostenidas ni etiquetas encima de los títulos.
- Todo es recto: sin esquinas redondeadas, sombras ni degradados.
- Botón principal negro sobre claro y blanco sobre negro.

## 4. Movimiento

Las fichas se colocan una vez al cargar y la figura crece un poco al señalarla. Nada se mueve solo,
y con movimiento reducido no hay animación.

## 5. Marca AWS

AWS va solo como texto. No se usan su logo, su fuente ni sus símbolos sin confirmación del programa.
El logo del sitio es el chip del grupo (`src/components/ui/Chip.astro`).
