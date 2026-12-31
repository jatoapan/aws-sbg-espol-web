// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// URL pública para canonical, Open Graph y sitemap (D-07). Se define como SITE_URL en Cloudflare
// Pages; sin ella se usa la dirección que Cloudflare da a cada despliegue, o localhost.
const site = process.env.SITE_URL || process.env.CF_PAGES_URL || 'http://localhost:4321';

if (process.env.CF_PAGES && !process.env.SITE_URL) {
  console.warn('\n[aviso] Falta SITE_URL: los buscadores verán una dirección provisional (docs/guia-lanzamiento.md, C2).\n');
}

export default defineConfig({
  site,
  output: 'static',
  // Cada página sale como carpeta/index.html; Cloudflare sirve la URL con barra final.
  trailingSlash: 'always',
  integrations: [sitemap()],
  // Estilos dentro de cada página: la primera visita no espera otro archivo para pintarse.
  build: { inlineStylesheets: 'always' },
  // La página siguiente se pide al apuntar o tocar su enlace.
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  vite: {
    plugins: [tailwindcss()],
  },
});
