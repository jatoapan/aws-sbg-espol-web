# AWS Student Builder Group at ESPOL — sitio web

Sitio estático de una comunidad de estudiantes del programa AWS Student Builder Groups. No es un club
de ESPOL: en los textos se dice «comunidad», y «Group» solo en el nombre oficial (D-33). La web no aclara si es o no un club (D-36). Lo mantiene una directiva que cambia cada año:
prioriza lo simple y documenta cada decisión en `docs/decisiones.md` (D-NN).

## Stack
- Astro 7 + TypeScript (estricto) + Tailwind 4 (`@tailwindcss/vite`), salida estática.
- Identidad: marca AWS Builder, figuras negras sobre cinco colores, con el galápago de ESPOL como símbolo propio (D-28 a D-30, `docs/design-brief.md`).
- La web responde «¿cómo empiezo en la nube?» (D-31): Aprende, Eventos, Proyectos, Nosotros, Únete. No repetir
  las secciones de la web de CIAP. Los datos de AWS de `src/lib/aprende.ts` se revisan cada semestre.
- React solo en islands de `src/components/islands/`, y solo para animación.
- Sanity (hospedado) como CMS. Studio en `studio/` (paquete aparte).
- Despliegue: Cloudflare Pages desde `main` (D-37, `docs/guia-lanzamiento.md`); cabeceras en `public/_headers`. Docker solo para desarrollo.
- Node 24 (`.nvmrc`), npm.

## Comandos
| Comando | Qué hace |
|---|---|
| `npm run dev` | Servidor de desarrollo en http://localhost:4321 |
| `npm run build` | Genera `dist/` (la verdad: si no compila aquí, no compila en Cloudflare) |
| `npm run preview` | Sirve `dist/` |
| `npm run typecheck` | `astro check`: tipos en `.ts` y `.astro` |
| `npm run test:unit` | Tests unitarios (`node:test` + `tsx`), incluye el contrato Sanity ↔ mock |
| `npm run check` | typecheck + tests unitarios + build |
| `cd studio && npm run dev` | Sanity Studio en http://localhost:3333 (requiere `studio/.env`) |
| `docker compose up` | Lo mismo que `npm run dev`, dentro de un contenedor |

## Convenciones
- **Datos:** páginas y componentes importan solo de `@/lib/content` (D-03). Nunca
  importes `sanity.ts` ni `mock/` desde fuera de esa carpeta.
- **Un modelo, cuatro lugares:** al cambiar un campo, actualiza a la vez
  `studio/schemas/`, `src/lib/content/types.ts`, la consulta en `sanity.ts` y `mock/`.
- **Secciones vacías:** toda sección recibe sus datos por props y no renderiza nada
  (ni el título) si no tiene contenido.
- **Panel:** es el mismo que el de CIAP, con diferencias mínimas (D-34). Antes de añadir un campo, prueba si cabe en la
  descripción. Tras cambiar `studio/schemas/`, `cd studio && npm run deploy`.
- **Textos editables** en `src/lib/i18n/textos.ts` (los usan la web y el panel); los fijos, en `es.ts`.
- **Textos de interfaz** en español, fuera de los componentes cuando se repitan (D-10).
- **Estilos:** solo tokens de `src/styles/tokens.css`; nada de colores sueltos.
- **Enlaces internos** con barra final (`/eventos/`), por `trailingSlash: 'always'` (D-07).
- **Imágenes:** nada de fotos de personas sin autorización ni rostros generados. Toda
  foto de relleno va en `public/images/placeholder/` y `src/lib/fotos.ts` (nunca dentro de un evento, D-37) y se registra en `docs/credits.md`.
- **Marca AWS:** solo logos oficiales, sin modificar, según las guías del programa. Hoy
  la marca va solo como texto.
- **`imagenes/`** son capturas de referencia con personas: está en `.gitignore`, no la
  versiones ni la copies a `public/`.
- Commits en español, con prefijo convencional (`feat:`, `fix:`, `docs:`, `chore:`).
