# aws-sbg-espol-web

Sitio web del AWS Student Builder Group at ESPOL. Dos paquetes en un workspace de npm: `sbg-frontend-web` (la web, en
Astro y Tailwind) y `sbg-cms` (el panel de Sanity). Se publica en Cloudflare Pages.

```bash
npm install
cp sbg-frontend-web/.env.example sbg-frontend-web/.env   # y completa PUBLIC_SANITY_PROJECT_ID
npm run dev            # la web, en http://localhost:4321
npm run dev:cms        # el panel, en http://localhost:3333
npm run check          # tipos, pruebas y build
```

- [Guía para editores](sbg-cms/GUIA.md): cómo cargar contenido en el panel.
- [Guía de lanzamiento](docs/guia-lanzamiento.md): Sanity, Cloudflare Pages y dominio.
- [Decisiones](docs/decisiones.md) y [créditos](docs/credits.md).
