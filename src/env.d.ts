interface ImportMetaEnv {
  readonly PUBLIC_SANITY_PROJECT_ID?: string;
  readonly PUBLIC_SANITY_DATASET?: string;
  readonly PUBLIC_CONTENT_MIX?: string;
  readonly SITE_URL?: string;
}

declare namespace App {
  interface Locals {
    /** Ruta que marca el menú cuando no es la de la página (eventos ya terminados). */
    navPath?: string;
  }
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
