# AWS Student Builder Group at ESPOL — sitio web

Sitio estático de una comunidad de estudiantes del programa AWS Student Builder Groups. No es un club
de ESPOL: en los textos se dice «comunidad», y «Group» solo en el nombre oficial (D-33). La web no aclara si es o no un club (D-36). Lo mantiene una directiva que cambia cada año:
prioriza lo simple y documenta cada decisión en `docs/decisiones.md` (D-NN).

## Stack
- Astro 7 + TypeScript (estricto) + Tailwind 4 (`@tailwindcss/vite`), salida estática.
- Identidad: marca AWS Builder, figuras negras sobre cinco colores, con el galápago de ESPOL como símbolo propio (D-28 a D-30, `docs/design-brief.md`).
- La web responde «¿cómo empiezo en la nube?» (D-31): Aprende, Eventos, Proyectos, Nosotros, Únete. No repetir
  las secciones de la web de CIAP. Los datos de AWS de `src/config/learn.ts` se revisan cada semestre.
- Sanity (hospedado) como CMS.
- Despliegue: Cloudflare Pages desde `main` (D-37, `docs/guia-lanzamiento.md`); cabeceras en `public/_headers`. Sin Docker (D-38).
- Node 24 (`.nvmrc`), npm.

## Estructura
Igual que `ciap-web`: un workspace de npm con dos paquetes (D-38). Las rutas de este archivo que empiezan por `src/` o
`public/` son de `sbg-frontend-web/`.

| Carpeta | Qué hay |
|---|---|
| `sbg-frontend-web/src/components/` | `home/`, `interactive/`, `layout/`, `navigation/`, `sections/`, `ui/` |
| `sbg-frontend-web/src/config/` | Datos fijos y textos |
| `sbg-frontend-web/src/lib/data/` | Entrada única de datos; `sanity/` lee el CMS |
| `sbg-frontend-web/src/mocks/` | Contenido de ejemplo |
| `sbg-frontend-web/src/types/` | Tipos de dominio |
| `sbg-cms/` | Panel de Sanity y su guía (`GUIA.md`) |

## Comandos
Se ejecutan en la raíz.

| Comando | Qué hace |
|---|---|
| `npm run dev` | Servidor de desarrollo en http://localhost:4321 |
| `npm run build` | Genera `sbg-frontend-web/dist/` (la verdad: si no compila aquí, no compila en Cloudflare) |
| `npm run preview` | Sirve `dist/` |
| `npm run typecheck` | Tipos de la web y del panel |
| `npm run test:unit` | Tests unitarios (`node:test` + `tsx`), incluye el contrato Sanity ↔ mock |
| `npm run check` | typecheck + tests unitarios + build |
| `npm run dev:cms` | Sanity Studio en http://localhost:3333 (requiere `sbg-cms/.env`) |
| `npm run deploy:cms` | Publica el panel |

## Convenciones
- **Nombres de archivos** en inglés, como en `ciap-web` (D-38); las páginas, en español, porque son la dirección.
- **Datos:** páginas y componentes importan solo de `@/lib/data` (D-03). Nunca
  importes `lib/data/sanity/` ni `src/mocks/` desde fuera de esa carpeta.
- **Un modelo, cuatro lugares:** al cambiar un campo, actualiza a la vez
  `sbg-cms/schemas/`, `src/types/domain.ts`, la consulta en `src/lib/data/sanity/index.ts` y `src/mocks/`.
- **Secciones vacías:** toda sección recibe sus datos por props y no renderiza nada
  (ni el título) si no tiene contenido.
- **Panel:** es el mismo que el de CIAP, con diferencias mínimas (D-34). Antes de añadir un campo, prueba si cabe en la
  descripción. Tras cambiar `sbg-cms/schemas/`, `npm run deploy:cms`.
- **Listas largas:** por partes, con `ui/ShowMore.astro` y los topes de `src/lib/pages.ts` (D-44).
- **Textos editables** en `src/config/texts.ts` (los usan la web y el panel); los fijos, en `labels.ts`.
- **Textos de interfaz** en español, fuera de los componentes cuando se repitan (D-10).
- **Estilos:** solo tokens de `src/styles/tokens.css`; nada de colores sueltos.
- **Enlaces internos** con barra final (`/eventos/`), por `trailingSlash: 'always'` (D-07).
- **Imágenes:** nada de fotos de personas sin autorización ni rostros generados. Toda
  foto de relleno va en `public/images/placeholder/` y `src/lib/photos.ts` (nunca dentro de un evento, D-37) y se registra en `docs/credits.md`.
- **Marca AWS:** solo logos oficiales, sin modificar, según las guías del programa. Hoy
  la marca va solo como texto.
- **`imagenes/`** son capturas de referencia con personas: está en `.gitignore`, no la
  versiones ni la copies a `public/`.
- Commits en español, con prefijo convencional (`feat:`, `fix:`, `docs:`, `chore:`).
