# Registro de decisiones

Cada decisión que cambia cómo se construye, publica o mantiene el sitio queda aquí,
numerada y con su porqué. Sirve para el traspaso anual: quien llegue a la directiva
debería poder entender el proyecto leyendo este archivo.

**Cómo agregar una:** usa el siguiente número libre (D-NN), no reutilices números y no
borres decisiones viejas: si una cambia, márcala como _Reemplazada por D-NN_ y escribe
la nueva.

Formato: **Contexto** (qué problema había) · **Decisión** · **Consecuencias**.

---

## D-01 · Astro como framework, web 100 % estática
_Fecha: 2026-12-02 · Estado: vigente_

**Contexto.** La web muestra contenido (eventos, equipo, charlas, noticias) que cambia
pocas veces por semana. Es un grupo estudiantil: el costo de operación debe ser casi
cero y la directiva cambia cada año.

**Decisión.** Astro con TypeScript, salida `static`. Sin servidor, sin base de datos propia.

**Consecuencias.** Nada que parchar en producción. Cada cambio de contenido requiere un
rebuild (ver D-05). No hay lógica de servidor: no se pueden tener formularios propios
sin agregar otro servicio (ver D-06).

## D-02 · Sanity como CMS hospedado (plan gratuito)
_Fecha: 2026-12-02 · Estado: vigente_

**Contexto.** De 2 a 5 editores deben publicar sin usar GitHub ni tocar código.

**Decisión.** Sanity, hospedado por Sanity, plan gratuito. El Studio (panel de edición)
vive en `studio/` y se publica en un subdominio `*.sanity.studio`.

**Consecuencias.** El contenido vive fuera de AWS, en la cuenta de Sanity del grupo.
Los límites del plan gratuito deben revisarse en sanity.io/pricing (no verificados aquí).
La cuenta debe estar a nombre del grupo, no de una persona.

## D-03 · Todo el acceso a datos pasa por `src/lib/content`
_Fecha: 2026-12-02 · Estado: vigente_

**Contexto.** Sanity aún no está configurado y la web debe funcionar ya.

**Decisión.** Las páginas y componentes solo importan de `src/lib/content` (`index.ts`).
Esa carpeta elige la fuente: Sanity si `PUBLIC_SANITY_PROJECT_ID` está definido; si no,
los datos de ejemplo de `src/lib/content/mock/`, que tienen la misma forma que los
schemas de Sanity.

**Consecuencias.** Cambiar de fuente no toca componentes. Cualquier campo nuevo se agrega
en tres lugares a la vez: schema de Sanity, `types.ts` y la consulta GROQ (y el mock).

## D-04 · Despliegue en AWS Amplify Hosting, sin contenedores en producción
_Fecha: 2026-12-02 · Estado: vigente_

**Contexto.** Se busca costo mínimo y nada que administrar.

**Decisión.** Amplify Hosting construye con `amplify.yml` y sirve `dist/`. El
`Dockerfile` y `docker-compose.yml` existen solo para desarrollo local.

**Consecuencias.** No hay servidor que mantener. La cuenta de AWS y la app de Amplify las
configura la directiva, a nombre del grupo.

## D-05 · Publicar en Sanity dispara un rebuild por webhook
_Fecha: 2026-12-02 · Estado: vigente_

**Decisión.** Un webhook de Sanity llama al _incoming webhook_ de Amplify al publicar.
Pasos en `docs/sanity-setup.md`.

**Consecuencias.** Un cambio tarda lo que dure el build (minutos) en verse. Cada build
consume minutos de build de Amplify.

## D-06 · Sin formularios ni registro propios
_Fecha: 2026-12-02 · Estado: vigente_

**Decisión.** "Únete" enlaza a Meetup, WhatsApp e Instagram. No se recogen datos
personales en el sitio.

**Consecuencias.** Sin captcha, sin base de datos, sin política de datos que mantener.

## D-07 · URL pública por variable `SITE_URL` y barra final en todas las rutas
_Fecha: 2026-12-02 · Estado: vigente_

**Decisión.** `astro.config.mjs` toma la URL de `SITE_URL` (o localhost en desarrollo).
`trailingSlash: 'always'`: cada página sale como `carpeta/index.html` y los enlaces
internos siempre terminan en `/`.

**Consecuencias.** Canonical, Open Graph y sitemap usan esa URL: si cambia el dominio,
solo se cambia la variable en Amplify. Un enlace interno sin barra final provoca una
redirección; el servidor de desarrollo avisa.

## D-08 · npm como gestor de paquetes, Node 24
_Fecha: 2026-12-02 · Estado: vigente_

**Decisión.** npm (viene con Node, nada extra que instalar) y Node 24 fijado en `.nvmrc`.

**Consecuencias.** `npm ci` en CI y en Amplify, con `package-lock.json` versionado.

## D-09 · TypeScript ^6 en lugar de 7
_Fecha: 2026-12-02 · Estado: vigente_

**Contexto.** `@astrojs/check` (que valida los tipos en `.astro`) admite TypeScript
`^5 || ^6`, no la 7.

**Decisión.** Fijar `typescript@^6`. Revisar cuando `@astrojs/check` admita la 7.

## D-10 · Solo español, con el contenido preparado para otro idioma
_Fecha: 2026-12-02 · Estado: vigente_

**Decisión.** El sitio está en español (`lang="es"`). Los textos fijos de la interfaz no
se escriben dentro de los componentes, sino en un diccionario (`src/lib/i18n`), y el
modelo de contenido está pensado para poder agregar un campo de idioma por documento
(ver la decisión del modelo de contenido, D-11).

**Consecuencias.** Agregar inglés después significa traducir el diccionario y los
documentos, no reescribir componentes.
