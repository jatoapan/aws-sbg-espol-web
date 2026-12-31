# Guía de lanzamiento paso a paso (Sanity + Amplify + dominio)

Para quien lo hace por primera vez. Haz los pasos **en orden**. Cada paso dice qué deberías
ver al terminar; si no lo ves, detente y pregunta.

Lo que no pude verificar desde el repositorio (las pantallas de Sanity y de AWS cambian)
está marcado con ⚠️: si un botón se llama distinto, busca el equivalente.

## Qué vas a lograr

```
Studio (panel de Sanity)  →  guarda el contenido en Sanity
                                   ↓ (al publicar, un webhook avisa)
GitHub (el código)  →  AWS Amplify construye la web  →  la web publicada
```

La web es estática: nunca consulta Sanity cuando alguien la visita. Consulta Sanity **una
vez, al construirse**. Por eso, cada cambio de contenido necesita un build nuevo (el webhook
lo dispara solo).

## Antes de empezar

- [ ] Un correo del grupo (no personal) para crear las cuentas. Así el traspaso anual es
      cambiar la contraseña, no migrar datos (D-02).
- [ ] La web en local funciona: `npm install` y `npm run dev` (http://localhost:4321).
- [ ] Decide quién será **administrador** (1 o 2 personas) y quién solo **editor**.

---

## Parte A · Sanity (el contenido)

### A1. Crear la cuenta y el proyecto

1. Entra a <https://www.sanity.io/manage> y crea la cuenta con el correo del grupo.
2. **Create new project** (⚠️ puede llamarse «Create project»). Nombre: `sbg-espol-web`.
3. Dataset: `production`. Visibilidad: **Public** (la API deja *leer* lo publicado; nadie
   puede escribir sin permiso, y los borradores no se ven).
4. Anota el **Project ID** (8 caracteres, aparece en la portada del proyecto). Lo vas a usar
   tres veces.

✅ Terminaste cuando ves el proyecto en la lista de <https://www.sanity.io/manage>.

### A2. Abrir el Studio en tu computador

```bash
cd studio
cp .env.example .env
```

Abre `studio/.env` y completa:

```
SANITY_STUDIO_PROJECT_ID=tu_project_id
SANITY_STUDIO_DATASET=production
```

Luego:

```bash
npm install
npm run dev
```

Abre <http://localhost:3333>, inicia sesión con la cuenta del grupo.

✅ Terminaste cuando ves el panel con: **Ajustes del sitio, Eventos, Proyectos, Noticias, Equipo, Aliados y sponsors**.

### A3. Cargar el contenido (en este orden)

El orden importa: el build **falla a propósito** si «Ajustes del sitio» no existe o le faltan
campos obligatorios, para no publicar una web vacía.

1. **Ajustes del sitio** (primero, es un documento único). Completa **todas** las pestañas:
   - *General*: nombre del grupo, nombre corto, universidad, ciudad, año de fundación (2026),
     descripción para buscadores (máx. 160 caracteres), **año de la directiva actual** (2026:
     decide quién sale como Core Team actual) e imagen al compartir (opcional: sin ella se usa
     la del sitio).
   - *Portada*: antetítulo, título, bajada, botones; las 4 fichas «Qué hacemos»; «Quiénes
     somos» con sus cifras; preguntas frecuentes; texto de «Únete».
   - *Redes y contacto*: Meetup, WhatsApp, Instagram, LinkedIn. El correo déjalo vacío si no
     hay. Los textos de los datos de ejemplo (`src/lib/content/mock/`) **no se copian solos**:
     escríbelos aquí y cámbialos por los reales.
   Pulsa **Publish** (⚠️ no basta con guardar: un borrador no llega a la web).
2. **Equipo**: una persona por documento, con su foto (solo con su autorización), carrera,
   enlaces (LinkedIn) y, en «Directivas», el año (2026), el cargo y el orden en que sale.
3. **Aliados y sponsors**: nombre, tipo, logo, enlace y orden.
4. **Eventos**: lo más importante. Para cada uno: título, fecha de inicio, resumen, modalidad,
   **tipo de evento** (Taller, Charla, Hackathon, Meetup, Evento externo u Otro), lugar,
   enlace de inscripción (el de Meetup) y portada.
   - Una sola charla o taller con ponente: usa **Ponentes**.
   - Varias presentaciones (p. ej. un hackathon con charlas): usa **Programa**.
   - Evento en el que participamos como invitados: tipo **Evento externo** + «Quién lo organiza».
   - Para que sus fotos salgan en la portada: súbelas a la **galería** y deja marcado
     «Mostrar fotos en la portada».
5. **Noticias** (opcional al principio).

✅ Terminaste cuando todo lo anterior está en estado **Published**.

### A4. Probar la web en local contra Sanity

En la raíz del repositorio (no en `studio/`):

```bash
cp .env.example .env
```

Completa `.env`:

```
PUBLIC_SANITY_PROJECT_ID=tu_project_id
PUBLIC_SANITY_DATASET=production
```

```bash
npm run build
npm run preview
```

✅ Terminaste cuando la web muestra **tu** contenido y no el de ejemplo. Si el build termina
con un error que dice «Faltan campos obligatorios en "Ajustes del sitio"», el mensaje te dice
cuáles: complétalos en el Studio, publica y repite.

Lo más común si algo sale mal: contenido sin **Publish**, un Project ID mal copiado, o un
campo obligatorio vacío.

### A5. Publicar el Studio para los editores

```bash
cd studio
npm run deploy
```

Te pide un subdominio `algo.sanity.studio` (elígelo corto, p. ej. `sbg-espol`). Guárdalo
descomentando `studioHost` en `studio/sanity.cli.ts`, para que el próximo deploy no lo pregunte.

### A6. Invitar editores

<https://www.sanity.io/manage> → tu proyecto → **Members** → **Invite**. Rol **Editor** para
quienes publican; **Administrator** solo para 1 o 2 personas. ⚠️ Los nombres de los roles
dependen del plan. Revisa los límites del plan gratuito en <https://www.sanity.io/pricing>.

---

## Parte B · GitHub (el código)

Amplify lee el código desde GitHub. El repositorio ya existe
(`github.com/jatoapan/aws-sbg-espol-web`).

- **Recomendado:** que el repositorio pertenezca a una **organización o cuenta del grupo**, no a
  una persona (traspaso anual). ⚠️ Decídanlo antes de conectar Amplify.
- Amplify construirá **una rama** (la de producción, normalmente `main`). Hoy el trabajo está en
  `feat/sitio-inicial`: hay que revisarlo y unirlo a `main` con un Pull Request antes de
  desplegar. Eso lo decides tú.

---

## Parte C · AWS Amplify (la web publicada)

La cuenta de AWS la creas tú, a nombre del grupo. Activa MFA en la cuenta raíz y no uses la
raíz para el día a día. ⚠️ Revisa los precios vigentes de Amplify Hosting
(<https://aws.amazon.com/amplify/pricing/>): se cobra por minutos de build, almacenamiento y
tráfico; pon una **alerta de presupuesto** (AWS Budgets) desde el primer día.

### C1. Crear la app

1. Consola de AWS → **AWS Amplify** → **Create new app** → **GitHub**.
2. Autoriza el acceso al repositorio, elige la rama de producción.
3. Amplify detecta `amplify.yml` en la raíz del repositorio: ya dice cómo construir
   (`npm ci` y `npm run build`, publica `dist/`). No cambies nada.

### C2. Variables de entorno

En la app → **Hosting → Environment variables** (⚠️ el menú puede variar):

| Variable | Valor |
|---|---|
| `PUBLIC_SANITY_PROJECT_ID` | tu Project ID |
| `PUBLIC_SANITY_DATASET` | `production` |
| `SITE_URL` | la URL pública final con `https://` y sin barra final |

Si aún no tienes dominio, usa primero la URL `https://<rama>.<id>.amplifyapp.com` que da
Amplify, y cámbiala cuando tengas dominio (hay que reconstruir).

### C3. Página 404

En la app → **Hosting → Rewrites and redirects** (⚠️): agrega una regla
`Source: /<*>` · `Target: /404.html` · `Type: 404 (Rewrite)`.

### C4. Primer build

Lanza el build. Tarda unos minutos.

✅ Terminaste cuando abres la URL de Amplify y ves la web con tu contenido de Sanity.

### C5. Webhook: que publicar en Sanity reconstruya la web

1. En Amplify → **Hosting → Build settings → Incoming webhooks → Create webhook**
   (⚠️ ubicación aproximada). Nombre `sanity-publicar`, rama de producción. Copia la URL.
   **Trátala como una contraseña**: no la pegues en el repositorio ni en chats.
2. En <https://www.sanity.io/manage> → proyecto → **API → Webhooks → Create webhook**:

| Campo | Valor |
|---|---|
| Name | `Rebuild Amplify` |
| URL | la del paso 1 |
| Dataset | `production` |
| Trigger on | Create, Update, Delete |
| Filter | `_type in ["event", "teamMember", "news", "sponsor", "siteSettings"]` |
| Drafts | **desmarcado** |
| HTTP method | POST |
| HTTP headers | `Content-Type: application/json` |

3. **Probar:** cambia algo pequeño en el Studio, pulsa **Publish** y mira que en Amplify
   arranque un build. Cuando termine, el cambio está en la web.

Cada publicación consume minutos de build: conviene publicar en tanda.

### C6. Dominio

Amplify → **Hosting → Custom domains** → **Add domain**. Amplify te da registros DNS que hay
que crear donde esté registrado el dominio. Cuando el dominio funcione:
1. Cambia `SITE_URL` en Amplify al dominio definitivo.
2. Reconstruye (así cambian los enlaces canónicos, el sitemap y `robots.txt`).

---

## Lista final antes de avisar «ya está»

- [ ] La web publicada muestra el contenido real, no el de ejemplo.
- [ ] «Ajustes del sitio», equipo (con LinkedIn), aliados y al menos el próximo evento están publicados.
- [ ] Probé el menú, el botón de WhatsApp y los enlaces de redes **en un teléfono real**.
- [ ] Un editor (no yo) pudo entrar al Studio y publicar un cambio, y la web se actualizó sola.
- [ ] `SITE_URL` es el dominio definitivo; compartí un enlace por WhatsApp y se ve la tarjeta.
- [ ] Alerta de presupuesto de AWS creada y MFA activado.
- [ ] Alguien probó la web con un lector de pantalla (NVDA o VoiceOver): eso no lo pude hacer yo.
- [ ] El próximo evento se actualiza solo: opcional, un build diario (`docs/sanity-setup.md`, sección 6).
