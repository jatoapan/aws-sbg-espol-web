# Guía de lanzamiento paso a paso (Sanity + Cloudflare Pages + dominio)

Para quien lo hace por primera vez. Haz los pasos **en orden**. Cada paso dice qué deberías
ver al terminar; si no lo ves, detente y pregunta.

Lo que no se pudo verificar desde el repositorio (las pantallas de Sanity y de Cloudflare cambian)
está marcado con ⚠️: si un botón se llama distinto, busca el equivalente.

## Qué vas a lograr

```
Studio (panel de Sanity)  →  guarda el contenido en Sanity
                                   ↓ (al publicar, un webhook avisa)
GitHub (el código)  →  Cloudflare Pages construye la web  →  la web publicada
```

La web es estática: nunca consulta Sanity cuando alguien la visita. Consulta Sanity **una
vez, al construirse**. Por eso, cada cambio de contenido necesita un build nuevo (el webhook
lo dispara solo).

> **Estado al 31 de diciembre de 2026:** la parte A ya está hecha (el panel es <https://aws-sbg-espol-panel.sanity.studio>).
> Queda la parte C.

## Antes de empezar

- [ ] Un correo del grupo (no personal) para crear las cuentas. Así el traspaso anual es
      cambiar la contraseña, no migrar datos (D-02).
- [ ] La web en local funciona: `npm install` y `npm run dev` (http://localhost:4321).
- [ ] Decide quiénes van a publicar: en el plan gratuito de Sanity todos ellos serán administradores (A6).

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
npm install
cp sbg-cms/.env.example sbg-cms/.env
```

Abre `sbg-cms/.env` y completa:

```
SANITY_STUDIO_PROJECT_ID=tu_project_id
SANITY_STUDIO_DATASET=production
```

Luego:

```bash
npm run dev:cms
```

Abre <http://localhost:3333>, inicia sesión con la cuenta del grupo.

✅ Terminaste cuando ves el panel con: **Eventos, Proyectos, Personas, Core Team, Aliados, La comunidad en cifras y Textos de la web**.

### A3. Cargar el contenido

Sigue la [guía para editores](../sbg-cms/GUIA.md). Un orden cómodo:

1. **Textos de la web**: ya vienen escritos; revisa las redes y, si hay, el correo.
2. **Personas** y después **Core Team**, con el periodo y los cargos.
3. **Aliados** y **La comunidad en cifras**.
4. **Eventos**.

✅ Terminaste cuando todo lo anterior está en estado **Published**.

### A4. Probar la web en local contra Sanity

En la raíz del repositorio:

```bash
cp sbg-frontend-web/.env.example sbg-frontend-web/.env
```

Completa `sbg-frontend-web/.env`:

```
PUBLIC_SANITY_PROJECT_ID=tu_project_id
PUBLIC_SANITY_DATASET=production
```

```bash
npm run build
npm run preview
```

✅ Terminaste cuando la web muestra **tu** contenido y no el de ejemplo.

Lo más común si algo sale mal: contenido sin **Publish**, un Project ID mal copiado, o un
campo obligatorio vacío.

### A5. Publicar el Studio para los editores

```bash
npm run deploy:cms
```

Actualiza <https://aws-sbg-espol-panel.sanity.studio>. Repítelo después de cada cambio en `sbg-cms/schemas/`
o en `src/config/texts.ts`.

### A6. Invitar editores

<https://www.sanity.io/manage> → tu proyecto → **Members** → **Invite**. El plan gratuito admite 20 personas y solo dos roles:
**Administrator** (publica y también puede cambiar el proyecto) y **Viewer** (solo mira). Quien publique debe ser
administrador: invita solo a quien haga falta.

---

## Parte B · GitHub (el código)

Cloudflare Pages lee el código de `github.com/jatoapan/aws-sbg-espol-web` y publica la rama `main`. **Recomendado:** que
el repositorio pertenezca a una organización del grupo y no a una persona, para el traspaso anual. Mejor decidirlo antes
de conectar Cloudflare.

---

## Parte C · Cloudflare Pages (la web publicada)

Crea la cuenta con el correo del grupo y activa la verificación en dos pasos. El plan gratuito permite 500 builds al mes.

### C1. Crear el proyecto

1. <https://dash.cloudflare.com> → **Workers & Pages** → **Create** → pestaña **Pages** → conectar con Git (⚠️ los nombres
   pueden variar; asegúrate de crear un proyecto de **Pages**, no un Worker).
2. Autoriza el acceso al repositorio y elígelo.
3. Completa:

| Campo | Valor |
|---|---|
| Production branch | `main` |
| Framework preset | Astro |
| Build command | `npm run build` |
| Build output directory | `sbg-frontend-web/dist` |
| Root directory | vacío |

La versión de Node sale de `.nvmrc`. No hace falta configurar la página 404 (`404.html`) ni las cabeceras
(`sbg-frontend-web/public/_headers`).

### C2. Variables de entorno

En la misma pantalla, o después en **Settings → Variables and Secrets**:

| Variable | Valor |
|---|---|
| `PUBLIC_SANITY_PROJECT_ID` | el Project ID (está en `sbg-frontend-web/.env`) |
| `PUBLIC_SANITY_DATASET` | `production` |
| `SITE_URL` | la dirección pública, con `https://` y sin barra final |

Sin dominio propio, `SITE_URL` es `https://<nombre-del-proyecto>.pages.dev`. **No** pongas `PUBLIC_CONTENT_MIX`. Si falta
el Project ID, el build se detiene a propósito para no publicar datos de ejemplo.

### C3. Primer build

✅ Terminaste cuando abres la dirección `.pages.dev` y ves la web con el contenido de Sanity.

### C4. Que publicar en Sanity actualice la web

La web consulta Sanity solo al construirse, así que cada cambio necesita un build.

1. Cloudflare → tu proyecto → **Settings → Build → Add deploy hook**. Nombre `sanity-publicar`, rama `main`. Copia la
   dirección y **trátala como una contraseña**: no la pegues en el repositorio ni en chats.
2. <https://www.sanity.io/manage> → proyecto → **API → Webhooks → Create webhook**:

| Campo | Valor |
|---|---|
| Name | `Publicar la web` |
| URL | la del paso 1 |
| Dataset | `production` |
| Trigger on | Create, Update, Delete |
| Filter | `_type in ["event", "project", "person", "board", "partner", "metrics", "texts"]` |
| Drafts | **desmarcado** |
| HTTP method | POST |

3. **Probar:** publica un cambio pequeño en el panel y mira que arranque un build. Conviene publicar varios cambios
   seguidos: cada uno gasta un build.

### C5. Dominio propio (opcional)

Proyecto → **Custom domains** → **Set up a domain**. Cuando funcione, cambia `SITE_URL` y vuelve a desplegar: así se
actualizan los enlaces canónicos, el sitemap y `robots.txt`.

### C6. Build diario: los eventos pasan solos a la biblioteca

Cuando un evento termina, el navegador lo quita de la agenda y pasa al siguiente (D-12), pero solo entra en la biblioteca y
suma en las cifras con otro build. Este Worker pide uno cada medianoche: unos 30 de los 500 gratuitos al mes.

1. Cloudflare → **Workers & Pages → Create → Worker** (aquí sí es un Worker, aparte de la web). Nombre: `publicar-diario`.
2. **Edit code**, reemplaza todo por esto y despliega:

```js
export default {
  async scheduled(evento, env) {
    const respuesta = await fetch(env.DEPLOY_HOOK, { method: 'POST' });
    if (!respuesta.ok) throw new Error(`El despliegue no arrancó: ${respuesta.status}`);
  },
};
```

3. **Settings → Variables and Secrets → Add**: tipo **Secret**, nombre `DEPLOY_HOOK`, valor la dirección del deploy hook (C4).
4. **Settings → Triggers → Add → Cron Triggers**: `0 5 * * *`. Va en hora UTC: son las 00:00 en Ecuador.

✅ Terminaste cuando, al día siguiente, hay un despliegue nuevo de las 00:00 en el proyecto de Pages. Abrir la dirección del
Worker da error: es normal, solo trabaja con el horario. Si cambias el deploy hook, cambia también este secreto.

### C7. Cuotas gratuitas

Revisadas el 2026-12-31 en las páginas de límites de [Cloudflare Pages](https://developers.cloudflare.com/pages/platform/limits/)
y [Sanity](https://www.sanity.io/pricing). Ninguna depende de cuánta gente visita la web, salvo el tráfico de fotos.

| Cuota | Límite al mes | Uso esperado |
|---|---|---|
| Builds de Cloudflare | 500 | 30 del build diario, más uno por cada cambio publicado o subido a GitHub |
| Consultas de Sanity | 250 000 | Menos de 10 por build |
| Tráfico de Sanity (fotos) | 100 GB | Hasta 1 MB por visita nueva: unas 100 000 visitas |
| Espacio de Sanity | 100 GB en total | 6 MB en diciembre de 2026 |

En el plan gratuito, Sanity no cobra al pasarse: bloquea hasta el día 1 del mes siguiente y avisa antes por correo, al 80 %.

### C8. Respaldo semanal de Sanity

Todos los que publican son administradores (A6): cualquiera puede borrar algo por error. Cada domingo, GitHub guarda una copia
de los textos y fotos en la rama `respaldos` de este repositorio (`.github/workflows/respaldo.yml`). Es gratis.

1. **Repositorio privado**, porque la copia lleva borradores y datos de personas: GitHub → **Settings → General → Danger
   Zone → Change visibility**. Si es público, el respaldo se niega a guardar.
2. Sanity → **manage** → proyecto → **API → Tokens → Add API token**: nombre `respaldo`, permiso **Viewer** (solo lectura).
3. GitHub → **Settings → Secrets and variables → Actions → New repository secret**: nombre `SANITY_AUTH_TOKEN`, valor el token.
4. Cloudflare Pages → **Settings → Build → Branch control**: ramas de vista previa, **None**.
5. **Probar:** GitHub → **Actions → Respaldo de Sanity → Run workflow**.

✅ Terminaste cuando existe la rama `respaldos` con la carpeta `datos`. Si un domingo falla, GitHub avisa por correo.

**Recuperar.** Trae la rama (`git fetch origin respaldos`), elige una fecha en su historial y extráela con
`git archive <commit> datos | tar -x -C <carpeta>`. Luego, desde `sbg-cms/`:
`npx sanity dataset import <carpeta>/datos -d production --replace`. Repone lo borrado, **pisa los cambios posteriores** a esa
copia y conserva lo creado después. No se ha ensayado todavía.

---

## Traspaso anual

- Agrega a la nueva directiva en Sanity, Cloudflare y GitHub, y quita a quienes se van.
- Crea en **Personas** a quienes entran y, en **Core Team**, una ficha con el periodo nuevo. No borres las anteriores:
  salen en Nosotros.
- Si alguien que se va conocía el deploy hook, bórralo y crea otro (C4).

---

## Lista final antes de avisar «ya está»

- [ ] La web publicada muestra el contenido real, no el de ejemplo.
- [ ] Textos, Core Team (con LinkedIn), aliados y al menos el próximo evento están publicados.
- [ ] Probé el menú, el botón de WhatsApp y los enlaces de redes **en un teléfono real**.
- [ ] Un editor (no yo) pudo entrar al Studio y publicar un cambio, y la web se actualizó sola.
- [ ] `SITE_URL` es el dominio definitivo; compartí un enlace por WhatsApp y se ve la tarjeta.
- [ ] Abrí la web en un iPhone (Safari): se probó en Chrome y Firefox, no en Safari.
- [ ] Verificación en dos pasos activada en Cloudflare y Sanity.
- [ ] Alguien probó la web con un lector de pantalla (NVDA o VoiceOver): aún no se ha hecho.
- [ ] El build diario funciona: los eventos terminados pasan solos a la biblioteca (C6).
