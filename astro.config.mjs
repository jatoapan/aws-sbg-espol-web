// @ts-check
import { rm } from 'node:fs/promises';
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// URL pública: SITE_URL (definida en Amplify cuando haya dominio) o localhost en desarrollo.
// Se usa para canonical, Open Graph y sitemap. Ver D-07 en docs/decisiones.md.
const site = process.env.SITE_URL || 'http://localhost:4321';

// Un build de producción sin SITE_URL publicaría canonical y sitemap apuntando a localhost.
if (process.env.NODE_ENV === 'production' && !process.env.SITE_URL) {
  console.warn(
    '\n[aviso] SITE_URL no está definida: canonical, Open Graph y sitemap usarán http://localhost:4321.\n' +
      '         Defínela en Amplify → Environment variables (docs/sanity-setup.md, paso 4).\n',
  );
}

export default defineConfig({
  site,
  output: 'static',
  // Cada página sale como carpeta/index.html; Amplify sirve la URL con barra final.
  trailingSlash: 'always',
  // Páginas que pasaron a ser parte de otra (D-27, D-31, D-33).
  redirects: { '/aliados': '/contacto/#aliados', '/equipo': '/nosotros/#equipo', '/eventos/pasados': '/eventos/#biblioteca', '/noticias': '/eventos/#biblioteca', '/eventos/aws-para-principiantes-or-101': '/eventos/aws-para-principiantes-101/' },
  integrations: [
    sitemap({
      // La guía de estilo es interna (noindex).
      filter: (page) => !page.includes('/guia-de-estilo/'),
    }),
    {
      // Las fotos de banco solo sirven a la vista previa en desarrollo: no se publican (D-36).
      name: 'sin-fotos-de-banco',
      hooks: { 'astro:build:done': ({ dir }) => rm(new URL('images/placeholder/', dir), { recursive: true, force: true }) },
    },
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
