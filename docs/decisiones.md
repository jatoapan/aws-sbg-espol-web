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
_Fecha: 2026-12-02 · Estado: reemplazada por D-37_

**Contexto.** Se busca costo mínimo y nada que administrar.

**Decisión.** Amplify Hosting construye con `amplify.yml` y sirve `dist/`. El
`Dockerfile` y `docker-compose.yml` existen solo para desarrollo local.

**Consecuencias.** No hay servidor que mantener. La cuenta de AWS y la app de Amplify las
configura la directiva, a nombre del grupo.

## D-05 · Publicar en Sanity dispara un rebuild por webhook
_Fecha: 2026-12-02 · Estado: vigente, con Cloudflare en lugar de Amplify (D-37)_

**Decisión.** Un webhook de Sanity llama al _incoming webhook_ de Amplify al publicar.
Pasos en `docs/guia-lanzamiento.md`.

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

## D-11 · Un solo modelo de contenido, en cuatro lugares sincronizados
_Fecha: 2026-12-02 · Estado: vigente_

**Contexto.** Los datos deben poder venir de Sanity o de ejemplos locales sin tocar
componentes (D-03).

**Decisión.**
- `src/lib/content/types.ts` define la forma que ven los componentes.
- `studio/schemaTypes/` define cómo se editan en Sanity.
- `src/lib/content/sanity.ts` proyecta con GROQ los documentos de Sanity a esa forma
  (imágenes con URL, referencias resueltas, `null` convertidos en campos ausentes).
- `src/lib/content/mock/` tiene datos de ejemplo con esa misma forma.
- `tests/unit/content-contract.test.ts` ejecuta las consultas GROQ reales con
  `groq-js` sobre documentos con la forma de Sanity y compara el resultado con objetos
  tipados. Si un cambio rompe la forma, falla el test sin necesitar cuenta de Sanity.

Modelo: **evento** (con hito, "mostrar en portada", portada y galería), **charla**
(con ponentes y evento), **miembro del equipo** (con un periodo por año en la
directiva: una persona puede tener varios), **noticia**, **aliado o sponsor** (con
tipo y "activo") y **ajustes del sitio** (documento único con los textos de portada).

Idioma: cada documento tiene un campo `language` oculto con valor `es`, y las
consultas filtran por él (los documentos sin el campo cuentan como español). Agregar
inglés es habilitar ese campo en el Studio y traducir; no hay que migrar el modelo.

**Consecuencias.** Un campo nuevo se toca en los cuatro lugares (y el test). Es más
trabajo que un CMS acoplado, pero la web nunca depende de que Sanity esté configurado.

## D-12 · "Próximo evento" caduca también en el navegador
_Fecha: 2026-12-02 · Estado: vigente_

**Contexto.** La web es estática: el próximo evento se elige durante el build. Sin
otro build, un evento ya terminado seguiría anunciado como "próximo".

**Decisión.** La sección lleva la fecha de fin del evento y un script mínimo la oculta
cuando pasa. Se recomienda además un rebuild diario (docs/guia-lanzamiento.md, C6).

**Consecuencias.** Sin rebuild diario, entre que termina un evento y el siguiente
build, la sección simplemente no aparece (no muestra el siguiente evento).

## D-13 · Tests unitarios con el runner de Node y `tsx`
_Fecha: 2026-12-02 · Estado: vigente_

**Decisión.** `node:test` + `tsx` (sin Vitest ni Jest): una dependencia menos y nada
que configurar. Viven en `tests/unit/`, junto a `tests/e2e/` y `tests/a11y/`.

## D-14 · Avisos de `npm audit` en el Studio
_Fecha: 2026-12-02 · Estado: vigente, revisar en cada actualización_

**Contexto.** `npm audit` en `studio/` reporta vulnerabilidades (altas y moderadas) en
dependencias transitivas de `sanity` 6.27 (`tar`, `ws`, `js-yaml`, `smol-toml`,
`minimatch`). Son herramientas de la CLI y del servidor de desarrollo del Studio.

**Decisión.** No usar `npm audit fix --force` (instalaría versiones incompatibles de
`sanity`). Actualizar `sanity` cuando publique versiones con las dependencias corregidas.
La web pública (`dist/`) no incluye nada del Studio.

## D-15 · Identidad visual: "cuaderno de ingeniería"
_Fecha: 2026-12-02 · Estado: reemplazada por D-26_

**Contexto.** El sitio debe distinguirse de las webs de otros SBG, que comparten el kit de
marca de AWS (morado, íconos oficiales), partículas, marquees y la misma plantilla.

**Decisión.** Partir de la identidad que el grupo ya usa en Instagram (cuadrícula, celeste,
menta, tipografía firme, firma monoespaciada, íconos pixel) y convertirla en un sistema:
la cuadrícula es estructura y cada celda llena significa un evento o un hito. Sin violeta.
Fuentes: Schibsted Grotesk y JetBrains Mono, alojadas en el sitio. Detalle completo en
`docs/design-brief.md`; tokens en `src/styles/tokens.css`.

La paleta que propuso taste-skill para el tipo de página (piedra cálida con acento
amarillo) se descartó porque choca con los colores que el grupo ya usa. Se usaron los
colores propios del grupo (`start.mjs brand`), que la skill permite para este caso.

**Consecuencias.** La paleta por defecto de Tailwind está desactivada: cualquier color
nuevo se agrega como token y se documenta con su contraste medido.

## D-16 · Guía de estilo viva en `/guia-de-estilo/`
_Fecha: 2026-12-02 · Estado: retirada en D-37_

**Decisión.** Una página interna muestra paleta, tipografía, íconos y patrones con los
tokens reales. Lleva `noindex` y está excluida del sitemap.

**Consecuencias.** Quien herede el sitio ve el sistema funcionando sin leer el CSS. Si
algún día no se quiere pública, basta borrar `src/pages/guia-de-estilo.astro`.

## D-17 · Correcciones de la identidad tras revisar capturas
_Fecha: 2026-12-02 · Estado: reemplazada por D-26_

**Contexto.** Las capturas de Playwright de `/guia-de-estilo/` a 375 y 1280 px mostraron
cinco puntos que contradecían el design-brief.

**Decisión.**
1. La cuadrícula solo va detrás de la bitácora; el texto va sobre papel liso.
2. Contenedor de 1200 px y layout en múltiplos de 24 px. El hero pasa a dos columnas
   desde 1280 px (480 + 48 + 672) y los bloques con cuadrícula usan `.lienzo` o `.modular`.
3. Los eventos futuros se muestran con borde celeste y sin relleno, y el contador separa
   realizados y próximos.
4. La anotación a mano es un subrayado bajo la última palabra del titular. Por eso el
   titular de ejemplo pasa a "Aprendemos la nube construyendo".
5. Se redibujaron los íconos de comunidad, red y certificar, revisados a 48 y 24 px.

**Consecuencias.** El h1 baja de 80 a 68 px como máximo. Por debajo de 360 px de ancho
la bitácora se achica y deja de coincidir con el módulo (excepción documentada).
Quien escriba el titular en Sanity debe terminarlo en la palabra clave.

## D-18 · Resultado del gate de taste-skill y fotos de relleno
_Fecha: 2026-12-03 · Estado: vigente_

**Contexto.** Al cerrar la Fase 4, el gate de taste-skill dio `FAIL` con 45 hallazgos. La
mayoría exige un modelo de página distinto al aprobado (D-15, D-17): una pantalla por
sección, hero de `100svh`, imagen en cada sección, un contenedor `.wrap` único. La skill
admite como máximo 5 excepciones por fallo, así que el gate no puede quedar en `PASS`
sin rehacer la identidad.

**Decisión.** Mantener la identidad y no tratar el gate como bloqueante en este proyecto.
Se corrigieron los hallazgos reales:
- `tenue` sube de `#565d6b` a `#474e5a` (7,2:1 sobre superficie, el fondo más exigente), así
  el texto de párrafo cumple 7:1 (AAA) sobre todos los fondos.
- Foco visible de las tarjetas de evento dibujado en el `::after` que cubre toda la tarjeta.
- El eyebrow del hero dice qué es el grupo ("Grupo estudiantil de AWS · ESPOL"); el titular
  se mantiene.
- Objetivo táctil del logo de 44 px.
Fotos de relleno de Wikimedia Commons (sin personas) en `public/images/placeholder/`,
con su atribución en el pie solo mientras la web usa datos de ejemplo.

**Consecuencias.** El gate seguirá marcando fallos de estructura (alturas de sección,
`.wrap`, imágenes por sección). Ver `.taste-skill/gate.json` tras cada ronda. Cualquier
foto nueva se registra en `docs/credits.md` y en `src/lib/placeholder-credits.ts`.

## D-19 · Revisión de movimiento y paleta, por etapas
_Fecha: 2026-12-03 · Estado: reemplazada por D-26 (se conserva la bitácora de 52 semanas)_

**Contexto.** Tras la Fase 5 se revisó el sitio contra las referencias: las 10 páginas de
contenido son 100 % papel y se ven planas (tarjeta blanca sobre papel: 1,08:1). El usuario
aprobó una mejora en tres etapas; D-15 y D-17 **no cambian** hasta que él lo apruebe.

**Decisión (etapa 1).**
- Cuatro tokens nuevos, sin uso visible todavía: `pizarra-3`, `tiza-tenue-2`, `azul-claro`
  y `borde`. Su contraste lo fija `tests/unit/contraste.test.ts`.
- Subrayado del titular que se dibuja y entrada escalonada del hero: una vez por carga,
  `transform`/`opacity`/`stroke-dashoffset`, con movimiento reducido ya terminados.
- "Semana X de 52" y un cursor sobre la semana en curso en la bitácora.

**Consecuencias.** La semana en curso se calcula en el build y un script mínimo la corrige
en el navegador (hora de Guayaquil), igual que D-12; sin él quedaría vieja entre builds.
Etapas 2 y 3 (tarjetas con borde, franja por año, hero sobre pizarra) esperan aprobación.

**Etapa 2.** Borde de tarjeta propio (`borde`, 1,5:1 frente a 1,2:1) y una franja de bitácora
por año en `/eventos/` (`getBitacoras`, variante `anio` de la bitácora).

**Etapa 3 (aprobada por el usuario).** Reemplaza el punto 1 de D-17 ("la cuadrícula solo va
detrás de la bitácora"): el hero de la portada pasa a la banda pizarra con la cuadrícula
visible detrás del texto. Las líneas de la cuadrícula miden 1,3:1 frente al fondo y no
compiten con el texto (16,7:1). El pie pasa a `pizarra-3` en todas las páginas y "Únete" de
la portada va sobre papel para que no se junten dos bandas oscuras. La bitácora del hero usa
celdas vacías en `pizarra-2` y líneas `cuadricula-oscura-2`; el cursor de la semana en curso
va en tiza. Dentro de una banda pizarra, `text-tenue` se lee como `tiza-tenue-2`.
**Consecuencias.** Portada: hero, Trayectoria y pie oscuros; el resto, papel. Las demás
páginas siguen con encabezado en papel y solo el pie oscuro.

## D-20 · Más oscuro y más color, con los colores del grupo
_Fecha: 2026-12-03 · Estado: reemplazada por D-26_

**Contexto.** Las referencias (flyer del grupo, logos de AWS, los otros cuatro repositorios)
son casi todas oscuras y con bloques de color. El sitio seguía viéndose claro y plano. El
usuario pidió más bandas oscuras, alternar claro y oscuro, y usar esos colores.

**Decisión.** Tres colores nuevos medidos de las capturas: `violeta #9048fc`, `magenta
#e4306c`, `naranja #ed7100`. Igual que celeste y menta, son **rellenos** y no texto. Cada
uno lleva una restricción de contraste fijada en `tests/unit/contraste.test.ts`. Las bandas
oscuras dejan de limitarse a "no seguidas": se alternan oscuro, claro y color.
No se usan logos ni gráficos de AWS: solo sus colores, como paleta.

**Consecuencias.** El significado de la bitácora (celeste evento, menta hito, borde próximo)
no cambia; los colores nuevos son para modalidad, mosaico y bandas.

## D-21 · Movimiento ambiental (partículas, figura flotante, cinta) con pausa y medición
_Fecha: 2026-12-03 · Estado: reemplazada por D-26 (ya no hay movimiento ambiental)_

**Decisión.** Tres elementos decorativos, todos propios y con las mismas reglas:
- **Partículas** (`Particulas.astro`): canvas 2D detrás del hero, hasta 36 cuadros de 4 a
  6 px a 30 cuadros por segundo; se detienen fuera de pantalla, con la pestaña oculta y en pausa.
- **Figura flotante**: el mosaico de bloques sube y baja 8 px en 7 s (`transform`).
- **Cinta** (`Cinta.astro`): franja naranja bajo el hero con los eventos realizados,
  `transform` lineal, 60 s por vuelta; se frena con el puntero; va oculta a lectores de pantalla.

Los tres duran más de 5 s y se ven junto a otro contenido, así que WCAG 2.2.2 exige poder
pausarlos: botón "Pausar movimiento" en el pie de todas las páginas (`aria-pressed`,
`data-pausa` en `<html>`, recordado en `localStorage`, aplicado antes de pintar). Con
`prefers-reduced-motion` no existen (el botón tampoco).

**Medición** (Chromium sin GPU en WSL2, 1280×800, 6 s por corrida, 2 corridas; CPU = tiempo
de tareas del hilo principal / tiempo real, incluye mi contador de cuadros, que es ~2 %):

| Configuración | CPU | Mejor / peor de 2 | Cuadro más lento |
|---|---|---|---|
| Base (todo pausado) | 2,0 % | 1,8 – 2,0 | 17 ms |
| Solo partículas | 3,2 % | 3,0 – 3,4 | 17 ms |
| Solo cinta | 1,8 % | 1,6 – 2,0 | 17 ms |
| Solo figura flotante | 2,2 % | 2,1 – 2,2 | 17 ms |
| Todo activo | 3,9 % | 3,3 – 4,5 | 17 ms |
| Móvil: 375 px y CPU ×4 más lenta, pausado | 5,4 % | 5,3 – 5,4 | 17 ms |
| Móvil: 375 px y CPU ×4 más lenta, todo activo | 7,4 % | 6,0 – 8,7 | 17 ms |

Sin tareas largas (> 50 ms) en ninguna corrida. Lo más caro son las partículas (≈ +1,2 puntos
de CPU); cinta y figura cuestan menos que el ruido de la medición. No se midió en un
teléfono real, con GPU ni batería: estos números sirven para comparar, no para prometer.

## D-22 · Identidad y decoración variada (ronda de mejoras)
_Estado: reemplazada por D-26, salvo el chip, «Core Team» y los íconos sociales_
- **Marca en el encabezado:** chip pixel propio (`Chip.astro`, no es un logo de AWS) + «AWS Student Builder Group at ESPOL».
- **Decoración por página** (`Decoracion.astro`: cuadritos, garabatos, nodos, pixeles) en vez de repetir un mosaico; resplandor de color y esquinas de color en las fotos de la galería. Color rojo agregado como relleno (`--color-rojo`).
- **Jerga AWS:** «Directiva» pasa a «Core Team».
- **Íconos sociales** (`SocialIcon.astro`, SVG Logos/Simple Icons, CC0) en pie y «Únete».
- **Pie sin avisos visibles** por pedido de la directiva: se quitaron el aviso de marcas y el enlace «Créditos de imágenes» (la página `/creditos/` sigue existiendo). **Riesgo aceptado:** las fotos CC BY-SA exigen atribución; al sustituirlas por fotos propias deja de aplicar. «Pausar movimiento» queda como botón solo con ícono y `aria-label` (WCAG 2.2.2 sigue cumplido).

## D-23 · Revisión de contenido y estructura de la portada
_Estado: el orden de la portada lo reemplaza D-26; siguen vigentes los criterios de texto_
- **Portada:** hero con fotos → cinta → próximo evento (con cuenta regresiva) → Core Team → «Quiénes somos» (fusiona «Qué hacemos» y «Nosotros») → «Nuestro año» (bitácora, reemplaza a «Trayectoria») → eventos recientes → fotos → aliados → únete. La FAQ queda solo en `/unete/`.
- **Lenguaje:** «bitácora/hito» pasan a «Nuestro año» y «Evento clave»; la leyenda se explica en una frase.
- **Pausa de animaciones:** botón con ícono en la cinta y en el pie (con texto desde 1024 px); ambos comparten estado (`PausaBoton.astro`).
- **Textos sin afirmaciones no confirmadas:** se quitaron costos, campus, simulacros y cifras inventadas de FAQ, pilares, noticias y Únete. Los eventos, charlas y noticias de ejemplo siguen siendo de ejemplo.
- **Título de pestaña y pie** usan el nombre completo del grupo. La decoración «nube» pasó a ser el chip del grupo.

## D-24 · Todo es un evento (adiós a «Charlas»)
- **Decisión:** no hay documento ni páginas de «Charla». Todo es un **evento** con un **tipo** (Taller, Charla, Hackathon, Meetup, Evento externo, Otro). Un evento puede tener **ponentes** (una sola charla) y un **programa** de sesiones (varias presentaciones, p. ej. un hackathon).
- **Eventos externos:** los organizados por otros en los que participamos llevan el tipo «Evento externo» y el campo «Quién lo organiza»; el botón dice «Ver el evento» en lugar de «Inscríbete en Meetup».
- **Por qué:** la directiva no distinguía evento de charla; en Meetup y en el calendario lo que existe es el evento.
- **Cambio de modelo (cuatro lugares):** `studio/schemaTypes/event.ts`, `types.ts`, `sanity.ts` y `mock/`; se borraron `talk.ts`, `mock/talks.ts` y `src/pages/charlas/`.

## D-25 · SEO y compartir (Fase 6)
- **robots.txt** generado (`src/pages/robots.txt.ts`) con la URL pública de `SITE_URL`; excluye `/guia-de-estilo/` y `/creditos/`, igual que el sitemap.
- **Imagen al compartir:** `public/og-default.png` (1200×630, hecha para este proyecto con el chip, sin fotos de personas). Se usa si el evento o Ajustes no traen una propia. Se puede reemplazar subiendo «Imagen al compartir» en Sanity.
- **Etiquetas:** `og:image` con tamaño y texto alternativo, y `twitter:*` completas (`summary_large_image`).
- **Datos estructurados (schema.org):** `Organization` en la portada y `Event` en cada evento.
- **Pendiente de datos reales:** la descripción para buscadores y la URL pública (`SITE_URL`) se definen al conectar Sanity y el dominio.

## D-26 · Rediseño por la marca nueva de AWS Builder: el mosaico
_Fecha: 2026-12-30 · Estado: no aprobada, reemplazada por D-27. Reemplazó D-15, D-17, D-19 a D-22_

**Contexto.** AWS renovó la imagen de sus comunidades: fondo negro, cuadros rectos de color con
figuras negras y titulares monoespaciados. Otros grupos ya la usan y la web no debe parecer la misma.

**Decisión.**
- **Idea central:** cada evento es una ficha del mosaico. El color dice su tipo (azul charla, verde
  taller, naranja hackathon, violeta meetup, rosa externo) y la figura sale de su dirección web, así
  que es la misma en toda la web. Código en `src/components/ui/fichas.ts`.
- **Paleta:** los cinco colores de la herramienta de diseño de AWS Builder, en versión viva (relleno
  con tinta encima) y honda (texto sobre claro), más blanco y negro.
- **Tipografía:** JetBrains Mono en titulares y botones; Schibsted Grotesk en textos. No se usa la
  fuente Ember de AWS: no tenemos confirmada su licencia.
- **Logo y figuras:** el logo sigue siendo el chip del grupo. Las figuras son propias. AWS va solo como
  texto hasta que el programa confirme el uso de su logo y de sus símbolos.
- **Portada:** mosaico, evento destacado, quiénes somos, eventos recientes, el año en semanas,
  Core Team, fotos (si hay), aliados y únete.
- **Sin próximo evento** se muestra el último realizado y dónde se anuncia el siguiente (amplía D-12).
- **Afiches:** solo en la página de cada evento. En los listados repetían el título.
- **Sin movimiento ambiental:** se quitan partículas, cinta y su botón de pausa. Las fichas se
  colocan una vez al cargar.
- **Noticias** sale del menú. Las páginas se quitan junto con el modelo de Sanity (etapa 2).

**Consecuencias.** Un tipo de evento nuevo necesita un color en `fichas.ts`. Los tokens van en
`@theme static`: sin eso, el build descarta los colores que solo se usan en estilos en línea.

## D-27 · Las secciones de CIAP con el logo nuevo
_Fecha: 2026-12-30 · Estado: no aprobada en lo visual (parecía una copia de CIAP), reemplazada por D-28. Siguen vigentes el modelo, los temas, el menú, los proyectos, la galería automática y los ejemplos rotulados. Reemplazó D-26_

**Contexto.** CIAP administra ahora el grupo y el logo cambió: 5 × 5 cuadros de cinco colores sobre
negro. Se pidió usar las mismas secciones e interfaces que la web de CIAP en todas las páginas.

**Decisión.**
- **Misma estructura que CIAP:** inicio, nosotros, Core Team, proyectos, próximos eventos, eventos
  pasados, galería, únete y contacto. Los tokens también se llaman igual. No hay página de miembros.
- **Identidad propia:** los puntos de CIAP aquí son cuadros. El mismo recurso dibuja el logo de la
  portada, la figura de cada página, las fechas de los eventos y el campus del pie.
- **Motor del tablero:** `src/scripts/tablero.ts`, sin librerías. Dibuja solo cuando algo cambia. Las
  figuras se generan con `scripts/figuras.mjs` a partir de íconos de Lucide.
- **Tipografía:** Schibsted Grotesk en todo, como la letra del logo.
- **Seis temas** fijos en `src/lib/temas.ts`, cada uno con un color. El tipo de evento también da color.
- **Proyectos:** tipo nuevo (`project`) en el Studio, los tipos, la consulta y los ejemplos.
- **Galería automática:** un álbum por evento con fotos y otro por noticia con imagen.
- **Menú según el contenido:** Proyectos, Galería y Noticias aparecen al publicar lo primero.
- **Aliados** pasa a Contacto (`/aliados/` redirige). **Noticias** se conserva.
- **Un evento sin hora de fin** se da por terminado a las dos horas.
- **Enlaces de Meetup** sin `member_id`: identificaba a quien los copió.
- **Ejemplos rotulados:** los eventos y proyectos de ejemplo llevan la etiqueta «Ejemplo».

**Pendiente de confirmar por la directiva:** los seis temas, la misión y la visión (son un borrador), y un
correo de contacto. Mientras no haya correo, los botones de escribir llevan a LinkedIn.

**Consecuencias.** Un tema o tipo nuevo se agrega en `temas.ts` (y el tema, también en
`studio/schemaTypes/project.ts`). El tipo Proyecto no se ve en el panel hasta volver a publicar el Studio.

## D-28 · La marca AWS Builder, sin parecerse a CIAP
_Fecha: 2026-12-31 · Estado: aprobada como base; D-29 la amplía. Reemplaza lo visual de D-27_

**Contexto.** La versión D-27 se sentía como una copia de la web de CIAP. Se pidió dejar los puntos y los
cuadros y usar la nueva marca de AWS Builder.

**Decisión.**
- **Figuras de la marca:** doce fichas geométricas y veintiséis siluetas de la herramienta de diseño de
  AWS Builder, en negro sobre los cinco colores. Datos en `src/lib/marca/`. Reemplaza la regla de D-26
  de usar solo figuras propias.
- **Color a gran tamaño:** cada página abre con un campo de color y una silueta grande. La portada abre con
  un muro de fichas que lleva dentro una foto y el evento más cercano (o el último).
- **Tipografía:** titulares, botones y datos en JetBrains Mono; textos en Schibsted Grotesk. No se usa
  Ember, la fuente de Amazon.
- **Propio de este sitio:** la frase con siluetas entre palabras, los seis temas en franjas que se abren y
  la agenda en filas que se inundan del color de su tipo.
- **Fuera:** el tablero y su motor, los números en cuadros, el paisaje del campus, la cinta de álbumes y el
  menú en cápsula.

**Pendiente de confirmar por la directiva:** el permiso para usar las figuras. La herramienta no muestra
una licencia. Si el programa no lo permite, se cambian los dibujos de `src/lib/marca/glifos.json` y
`siluetas.json` sin tocar las páginas. Siguen pendientes los puntos de D-27.

**Consecuencias.** Un tema o tipo de evento nuevo necesita también una silueta en `temas.ts`.

## D-29 · El galápago: lo propio de ESPOL dentro de la marca
_Fecha: 2026-12-31 · Estado: vigente; D-30 cambia la forma. Amplía D-28_

**Contexto.** D-28 gustó, pero se apegaba tanto a la marca AWS Builder que podía ser de cualquier grupo.
Se pidió más identidad de ESPOL y tomar ideas de contenido de la web del grupo de la UG.

**Decisión.**
- **El galápago** es el símbolo del sitio. ESPOL lo adoptó como emblema en 1974. El dibujo es propio: no
  copia el sello de ESPOL ni la tortuga de CIAP.
- **Caparazón de fichas** en la portada (`home/Galapago.astro`): una ficha por evento realizado, con enlace
  a su página. Sale del contenido; cuando se llena, el caparazón crece solo.
- **Cinco fichas y una silueta propias** (`src/lib/marca/propios.json`): galápago, caparazón, olas (Litoral),
  bosque (Prosperina) y cerro. Se mezclan con las de la marca en todo el sitio.
- **De la UG, con otra forma:** la comunidad AWS del país (`src/lib/comunidad.ts`, en Nosotros) y una ruta
  para empezar (`sections/Ruta.astro`, en Únete). No se copian su mapa ni sus cifras de beneficios, que no
  pudimos comprobar.

**Consecuencias.** La lista de grupos es fija: conviene revisarla cada año. Meetup responde 200 aunque un
grupo no exista, así que hay que abrir cada enlace.

**Fuentes.** Emblema de 1974: https://flagspot.net/flags/ec_espol.html y El Telégrafo, «Las tortugas
desplazaron al burro en el logotipo de la Espol».

## D-30 · Interior claro y piezas más finas
_Fecha: 2026-12-31 · Estado: vigente en lo visual; D-31 cambia las secciones. Ajusta D-28 y D-29_

**Contexto.** La web se sentía tosca junto a la del grupo de la UG: todo en negro, bloques enormes a todo
color y titulares gigantes en cada sección. Se pidió un punto medio, sin copiarla.

**Decisión.**
- **Negro solo donde pesa:** cabecera, portada, galápago, visor y pie. El resto va en claro (`.claro` y
  `.oscuro` en `global.css`; los tokens cambian solos y los componentes no saben en cuál están).
- **Color en dos dosis:** vivo en fichas, rótulos, la franja abierta y el cierre; aguado (`--tinte`) en encabezados,
  dibujos y estados al pasar el cursor.
- **Trama del caparazón:** hexágonos en línea fina como fondo. Es nuestra versión de la cuadrícula.
- **Letra más contenida,** tarjetas blancas con filete y filas de agenda más bajas: cabe más por pantalla.
- **Beneficios de AWS para estudiantes** (`sections/Beneficios.astro`), en Inicio y Únete. Fuente:
  https://builder.aws.com/learn/students y https://builder.aws.com/student-rewards. Corrige D-29, donde
  decíamos no haberlos podido comprobar.
- **No se toma de la UG:** barra lateral, líneas de código sobre los títulos, reglas, rayas diagonales ni mapa.

**Consecuencias.** Una pieza oscura dentro de una página lleva la clase `oscuro`. Los beneficios son de AWS y
cambian: hay que revisarlos cada semestre junto con su fecha en `es.ts`.

## D-31 · La web responde «¿cómo empiezo en la nube?»
_Fecha: 2026-12-31 · Estado: pendiente de aprobación visual. Cambia las secciones de D-27 a D-30_

**Contexto.** Con otros colores, la web seguía pareciendo la de CIAP: mismo menú, mismas secciones y en el mismo
orden. La web de la UG es útil porque buena parte es una guía para el estudiante, no una presentación del grupo.

**Decisión.**
- **Menú:** Aprende, Eventos, Proyectos, Nosotros y Únete. Contacto, Galería y Noticias quedan en el pie.
- **Aprende** (nueva): seis pasos que encienden placas del galápago (`Avance.astro`), beneficios de AWS y
  certificaciones. Los datos están en `src/lib/aprende.ts`. El avance se guarda en el navegador, sin cuentas.
- **Inicio:** portada, lo próximo, empieza aquí, galápago, lo último, proyectos, comunidad e invitación.
- **Eventos** en una sola página: lo que viene y la biblioteca. Un evento puede llevar material (`resources`:
  grabación, diapositivas, código o guía). `/eventos/pasados/` redirige.
- **Nosotros** en una sola página: frase, historia por eventos y equipo. Salen misión y visión. `/equipo/` redirige.
- **Únete** se queda con los canales y las preguntas.
- **Proyectos** se mantiene. En desarrollo se ven los reales junto a los de ejemplo, rotulados; lo mismo con un
  evento pasado de ejemplo que lleva material. El sitio publicado muestra solo lo real.
- **No se toma de la UG** el catálogo de microcredenciales: habría que actualizarlo a cada rato.

**Consecuencias.** Los $30 en créditos ya están confirmados en https://builder.aws.com/student-rewards. Hay que
revisar `aprende.ts` cada semestre y cambiar `REVISADO`. Para cargar material falta publicar el esquema del Studio.

## D-32 · Todo desde el menú y el mínimo de ejemplos
_Fecha: 2026-12-31 · Estado: pendiente de aprobación visual. Ajusta D-31_

**Contexto.** Galería, Noticias y Contacto solo se alcanzaban desde el pie y parecían secciones ocultas. Además
había demasiado contenido de ejemplo.

**Decisión.**
- **Menú:** Inicio, Aprende, Eventos, Proyectos, Nosotros y Únete. Eventos abre la agenda, la biblioteca, Galería y
  Noticias; Nosotros abre el grupo, el Core Team y Contacto. Galería, Noticias y Proyectos salen solo si tienen contenido.
- **Ejemplos:** dos proyectos, un evento por venir, uno pasado y una noticia. En cuanto hay algo real de un tipo, sus
  ejemplos desaparecen, también en proyectos (cambia D-31).
- **Sin fotos de relleno:** se borraron, junto con `/creditos/`, que solo servía para atribuirlas.
- **Se completa con lo comprobable:** cada tema enlaza una primera lectura en español, la biblioteca enlaza la página
  de Meetup de cada evento y Únete suma cuatro preguntas (`moreFaq` en `es.ts`).

**Consecuencias.** El sitio publicado sigue mostrando solo lo real: Proyectos aparece cuando se cargue el primero.

## D-33 · Comunidad, no club, y sin Noticias
_Fecha: 2026-12-31 · Estado: vigente. Ajusta D-31 y D-32_

**Contexto.** AWS Student Builder Groups es un programa externo a ESPOL: esto es una comunidad, todavía no un club.
Los textos decían «el grupo» o «grupo estudiantil». Además, Noticias tenía una sola entrada.

**Decisión.**
- En los textos se dice «comunidad». «Group» queda solo en el nombre oficial. Se mantiene «Core Team».
- Nosotros, el pie y las preguntas frecuentes aclaran que es un programa externo y no un club de ESPOL.
- CIAP figura como alianza. ESPOL se desactivó en Sanity: no hay un respaldo formal que mostrar.
- Se quitan las páginas de Noticias. `/noticias/` redirige a la biblioteca.

**Consecuencias.** AWS Community Day pasó a evento externo (5 de septiembre de 2026, fecha de
https://www.awsugecuador.com/aws-community-day/). La noticia original sigue guardada en Sanity, pero la web no la
lee. También se cargaron en Sanity los ponentes de los seis eventos, con su permiso, y se corrigió la fecha de
Kirologo (16 de diciembre).

## D-34 · El mismo panel que CIAP
_Fecha: 2026-12-31 · Estado: vigente. Reemplaza el modelo de contenido anterior; ajusta D-03, D-10 y D-31_

**Contexto.** CIAP y esta comunidad los llevan personas cercanas. El panel tenía muchos campos que nadie llenaba y
otro orden. Se pidió que fuera una copia del de CIAP, aunque hubiera que quitar campos con datos.

**Decisión.**
- **Panel:** Eventos (próximos y pasados), Proyectos, Personas, Core Team, Aliados, «La comunidad en cifras» y «Textos
  de la web». Está en español y sin las funciones de Sanity que no se usan.
- **Diferencias con CIAP:** categorías de evento y áreas propias; sin Convocatoria (se entra todo el año); sin «vínculo»
  en Personas (no hay página de miembros); el periodo admite un solo año; preguntas frecuentes y tarjetas en los textos.
- **Evento:** los mismos campos que CIAP. Ponentes y material van en la descripción, cuyos enlaces la web hace pulsables.
- **Fuera:** dirección escrita a mano, idioma, modalidad, organizador, programa, texto largo, etiquetas, asistentes,
  hitos, aliados por evento, Noticias y Ajustes del sitio.
- **Direcciones** calculadas desde el título (`slugs.ts`). **Textos** originales en `src/lib/i18n/textos.ts`, que usan la
  web y el panel. Nombre y fecha de inicio, en `src/lib/site.ts`.

**Consecuencias.** Los datos se migraron ese día. Los respaldos previos se borraron al
cerrar el rediseño (D-37); las descripciones largas siguen en Meetup. Se corrigieron horas y lugares con los de Meetup: Open Source 101
empezó a las 9:00, no a las 10:30. Dos eventos cambian de dirección. Las ramas anteriores a esta no compilan con los
datos nuevos.

## D-35 · Categorías de CIAP y revisión de la interfaz
_Fecha: 2026-12-31 · Estado: vigente. Ajusta D-34_

**Contexto.** Se pidió usar en los eventos las mismas categorías que CIAP y revisar la web con todas las guías de diseño,
accesibilidad y movimiento disponibles.

**Decisión.**
- **Categorías:** las trece de CIAP. Cada una tiene color y figura en `src/lib/temas.ts`. «Evento externo» desaparece: AWS
  Community Day pasa a «Conferencia o jornada», y la descripción dice quién lo organizó.
- **Áreas:** se quedan las nuestras, que son temas de nube y ordenan «Aprende». **«Dirigido a»** se queda.
- **Correcciones:** los afiches de la biblioteca se ven enteros; una foto que ya es portada no se repite debajo; el menú
  del móvil cabe sin deslizar; la letra agrandada ya no ensancha la página.

## D-36 · Más fotos, mapa de Ecuador y web lista para publicar
_Fecha: 2026-12-31 · Estado: vigente. Ajusta D-32 y D-33_

**Contexto.** Faltaban fotos y movimiento frente a las webs de otras comunidades del país, y quedaban avisos de borrador.

**Decisión.**
- **Club:** la web no dice si la comunidad es o no un club de ESPOL, porque puede cambiar.
- **Sin avisos de borrador** ni etiquetas «Ejemplo». Los ejemplos solo existen en desarrollo: con el proyecto de Sanity
  configurado el build no los usa. Tampoco va el descargo de marca del pie.
- **Fotos:** muro en la portada, tiras en Nosotros y Únete, tarjetas en Aprende. Salen de los eventos
  (`getMomentos`) y se completan con tres de lugares. (Las de banco: ver D-37.)
- **Portada:** sin próximo evento queda una franja, y «Empieza aquí» sube. Las otras comunidades van en un mapa de placas
  con la lista plegada por ciudad.
- **Nosotros:** cuatro momentos en vez de repetir la biblioteca. **Contacto** ofrece WhatsApp además de LinkedIn.
- **Movimiento:** las fotos se acercan y las figuras giran con el desplazamiento; el mapa se arma desde Guayaquil; las
  preguntas se abren con una transición. Nada se repite solo y todo respeta `prefers-reduced-motion`.

**Pendiente.** Correo de la comunidad y fotos propias de los eventos.

## D-37 · Cloudflare Pages, fotos híbridas y limpieza para producción
_Fecha: 2026-12-31 · Estado: vigente. Reemplaza D-04 y ajusta D-05, D-16 y D-36_

**Contexto.** El rediseño se aprobó y la web se publicará en Cloudflare Pages.

**Decisión.**
- **Despliegue:** Cloudflare Pages construye `main` con `npm run build` y sirve `dist/`. Las cabeceras están en
  `public/_headers`. Si falta el proyecto de Sanity, el build se detiene.
- **Fotos híbridas:** los muros usan primero las fotos de los eventos y completan con seis de banco, sin nadie en primer
  plano. Cada foto propia desplaza a una de ellas. Nunca van dentro de un evento, para que no parezcan suyas.
- **Fuera:** configuración de Amplify, redirecciones de direcciones que nunca se publicaron, la guía de estilo en vivo, la
  guía técnica de Sanity (unida a la de lanzamiento), `@sanity/image-url` y los respaldos locales.

## D-38 · Misma estructura de carpetas que CIAP, sin Docker
_Fecha: 2026-12-31 · Estado: vigente. Ajusta D-04 y D-37_

**Contexto.** Las dos webs las mantienen personas cercanas y conviene que un cambio se encuentre en el mismo sitio en
ambas. CIAP no usa Docker y aquí nadie lo usaba: con Node y `npm install` basta.

**Decisión.** Un workspace de npm con `sbg-frontend-web/` y `sbg-cms/`, un solo `package-lock.json` y comandos desde la
raíz. Los archivos llevan nombre en inglés, el mismo que en CIAP cuando hacen lo mismo; las direcciones de las páginas
siguen en español. Se quitan `Dockerfile`, `docker-compose.yml` y `.dockerignore`. Cloudflare publica `sbg-frontend-web/dist`.

Las decisiones anteriores citan las rutas viejas:

| Antes | Ahora |
|---|---|
| `src/`, `public/`, `tests/`, `scripts/` | dentro de `sbg-frontend-web/` |
| `studio/` | `sbg-cms/` |
| `docs/guia-editores.md` | `sbg-cms/GUIA.md` |
| `src/lib/content/` | `src/lib/data/` (`sanity.ts` y `mixed.ts`, en `sanity/`) |
| `src/lib/content/mock/` | `src/mocks/` |
| `src/lib/content/types.ts` | `src/types/domain.ts` |
| `src/lib/i18n/textos.ts`, `site.ts`, `comunidad.ts`, `aprende.ts` | `src/config/` (`texts.ts`, `site.ts`, `community.ts`, `learn.ts`) |
| `src/lib/i18n/es.ts` | `src/lib/labels.ts` |
| `src/lib/marca/` | `src/lib/brand/` |
| `Empieza.astro` | `StartHere.astro` |
| `Galapago.astro` | `Tortoise.astro` |
| `Muro.astro` | `PhotoWall.astro` |
| `SinFecha.astro` | `NoUpcoming.astro` |
| `Ultimo.astro` | `LatestEvents.astro` |
| `Avance.astro` | `Progress.astro` |
| `Cierre.astro` | `CallToAction.astro` |
| `Cifras.astro` | `MetricStrip.astro` |
| `Comunidad.astro` | `CommunityMap.astro` |
| `EnlaceFoto.astro` | `PhotoLink.astro` |
| `EquipoGrid.astro` | `BoardGrid.astro` |
| `EventoBiblioteca.astro` | `ArchiveRow.astro` |
| `Frase.astro` | `Statement.astro` |
| `GalapagoDibujo.astro` | `TortoiseArt.astro` |
| `Persona.astro` | `Profile.astro` |
| `Temas.astro` | `TopicPanels.astro` |
| `Tira.astro` | `PhotoStrip.astro` |
| `Visor.astro` | `Lightbox.astro` |
| `FiguraPanel.astro` | `FigurePanel.astro` |
| `Foto.astro` | `PhotoImage.astro` |
| `Glifo.astro` | `Glyph.astro` |
| `Icono.astro` | `Icon.astro` |
| `Rotulo.astro` | `Label.astro` |
| `Silueta.astro` | `Silhouette.astro` |
| `iconos.ts` | `icons.ts` |
| `movimiento.ts` | `motion.ts` |
| `mapa-ecuador.mjs` | `ecuador-map.mjs` |
| `contraste.test.ts` | `contrast.test.ts` |
| `cifras.ts` | `metrics.ts` |
| `eventos.ts` | `events.ts` |
| `fotos.ts` | `photos.ts` |
| `imagen.ts` | `image.ts` |
| `navegacion.ts` | `navigation.ts` |
| `redes.ts` | `social.ts` |
| `temas.ts` | `topics.ts` |
| `visor.ts` | `viewer.ts` |

## D-39 · Carga y conexión lenta
_Fecha: 2026-12-31 · Estado: vigente_

**Contexto.** Se revisó la web antes de publicarla, también con una conexión 3G lenta y un teléfono modesto.

**Decisión.**
- **Sin pantalla de carga:** cada página llega ya armada y su texto se ve de inmediato. Una pantalla previa solo la
  retrasaría.
- Los estilos van dentro de cada página (`inlineStylesheets`): la primera pintura pasó de 2,1 a 0,9 segundos en esa prueba.
- La página siguiente se pide al apuntar o tocar su enlace (`prefetch`).
- Las fotos muestran un marco mientras llegan. El visor avisa si la foto tarda o falla.

## D-40 · Entrada del galápago en la primera visita
_Fecha: 2026-12-31 · Estado: vigente. Ajusta D-39_

**Contexto.** Se quiso un momento de bienvenida como el de la web de la UG, sin hacer esperar.

**Decisión.** En la primera visita a la portada, el galápago arma su caparazón y el telón sube, en menos de un segundo
(`Intro.astro`). No es una pantalla de carga: la página ya está debajo. No sale al llegar desde otra página del sitio, sin
JavaScript ni con movimiento reducido, y se salta con cualquier tecla, toque o desplazamiento. `/?entrada` la repite.

## D-41 · Revisión antes de producción
_Fecha: 2026-12-31 · Estado: vigente_

**Contexto.** Última revisión de datos, servidor, interfaz y uso, también con la fecha movida a cuando había eventos por venir.

**Decisión.**
- **Al compartir:** la tarjeta usa la imagen del evento a 1200 × 630 y en JPG. Antes iba el original, de hasta 350 KB.
- **Cabeceras:** política de contenido, HTTPS obligatorio y permisos cerrados en `public/_headers`. Un servicio externo nuevo
  (mapa, video, formulario) no carga hasta añadirlo ahí.
- **Portada:** si el próximo evento termina antes del siguiente build, muestra el que sigue.
- **Buscadores:** todo evento lleva ubicación, también en línea; el mapa del sitio omite las páginas con `noindex`.
- **Letra al 200 %:** el equipo pasa a una columna y los rótulos del mapa se parten en líneas.
- **Pie sin año:** en un sitio estático queda viejo cada enero.

## D-42 · Respaldo semanal de Sanity en este repositorio
_Fecha: 2026-12-31 · Estado: vigente_

**Contexto.** En el plan gratuito de Sanity, todos los que publican son administradores y pueden borrar contenido.

**Decisión.** El repositorio pasa a privado y GitHub Actions guarda cada domingo una copia en la rama `respaldos`, aparte del
código y sin gastar builds de Cloudflare. Si el repositorio es público, no guarda nada (`docs/guia-lanzamiento.md`, C8).

## D-43 · El panel sigue al de CIAP, segunda parte
_Fecha: 2027-01-02 · Estado: vigente. Amplía D-34 y ajusta D-27_

**Contexto.** CIAP rehízo su panel. Mantener los dos iguales ahorra explicaciones a quien edita ambos.

**Decisión.**
- **Eventos:** un solo campo de imágenes, seis como máximo; la primera es la principal. Con dos o más, el evento entra en la
  galería. La principal no entra sola a los muros, porque suele ser un afiche.
- **Proyectos:** el equipo se elige de Personas y los demás nombres van aparte. Hay hasta tres destacados y los relacionados
  salen por área.
- **«Páginas de la web»** reúne textos, cifras, fotos de los muros, proyectos destacados y descripciones para Google. Reemplaza
  a «Textos de la web» y «La comunidad en cifras».
- **Punto de enfoque** en las fotos, para decidir qué no se recorta.
- **No se copia** lo que aquí no existe: convocatoria, página de miembros ni vínculo de cada persona.
- Un evento con inicio y fin iguales es uno del que solo se sabe el día: la web no muestra la hora.

## D-44 · Qué pasa cuando hay mucho contenido
_Fecha: 2027-01-02 · Estado: vigente_

**Contexto.** Se probó la web con 73 eventos, 33 proyectos, 19 personas en el Core Team y ocho periodos.

**Decisión.**
- **«Ver más»** en agenda, biblioteca, proyectos y galería, igual que en CIAP. Los filtros buscan en toda la lista, al volver
  atrás se conserva lo abierto y sin JavaScript se ve todo.
- **El galápago** crece hasta 20 placas; después muestra los 20 eventos más recientes y sigue contando todos. Con más, cada placa
  mediría menos de 24 px en un teléfono.
- **Cifras largas** («+12.500») bajan de tamaño para no pisarse.

## D-45 · Solo contenido real
_Fecha: 2027-01-02 · Estado: vigente. Reemplaza las fotos de relleno de D-37_

**Contexto.** Ya hay fotos propias, once eventos y tres proyectos en Sanity.

**Decisión.** Se borran las fotos de banco y el modo que mezclaba datos de ejemplo con los de Sanity (`PUBLIC_CONTENT_MIX`).
Donde falte una foto van las figuras de la marca. `src/mocks/` queda para las pruebas y para quien desarrolle sin cuenta de
Sanity; Cloudflare rechaza un build sin Sanity.
