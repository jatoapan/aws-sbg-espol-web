# Configurar Sanity y el rebuild automático

> Primera vez: sigue mejor la guía paso a paso `docs/guia-lanzamiento.md`. Este archivo es la referencia técnica.

Mientras no se completen estos pasos, la web usa los datos de ejemplo de
`src/lib/content/mock/` (sin avisos en pantalla). Nada de esto requiere tocar
código: solo cuentas, variables de entorno y un webhook.

> **Antes de empezar.** Crea las cuentas con el correo del grupo, no con uno personal
> (D-02). Así el traspaso anual es cambiar quién tiene la contraseña, no migrar datos.

Lo que no pude verificar desde el repositorio está marcado con ⚠️: revísalo en la
interfaz actual de cada servicio, que cambia con el tiempo.

---

## 1. Crear el proyecto en Sanity

1. Entra a <https://www.sanity.io/manage> con la cuenta del grupo.
2. **Create new project** → nombre sugerido: `sbg-espol-web`.
3. Dataset: `production`, visibilidad **Public**.
   - Público significa que cualquiera puede *leer* el contenido publicado por la API
     (no los borradores, y nadie puede escribir sin permisos). Es lo normal para una
     web pública y evita guardar un token en el build.
4. Anota el **Project ID** (8 caracteres, en la portada del proyecto).

⚠️ Revisa los límites del plan gratuito en <https://www.sanity.io/pricing> (usuarios,
documentos, ancho de banda de imágenes). Para 2 a 5 editores debería bastar, pero no
lo verifiqué contra la página vigente.

## 2. Conectar el Studio (panel de edición)

```bash
cd studio
cp .env.example .env          # y completa SANITY_STUDIO_PROJECT_ID
npm install
npm run dev                   # http://localhost:3333
```

La primera vez pide iniciar sesión con la cuenta del grupo.

### Publicar el Studio para los editores

```bash
cd studio
npm run deploy
```

Pide elegir un subdominio: `<algo>.sanity.studio`. Guárdalo también en
`studio/sanity.cli.ts` (`studioHost`) para que el próximo deploy no lo vuelva a preguntar.

### Invitar editores

<https://www.sanity.io/manage> → proyecto → **Members** → **Invite**. Rol sugerido:
**Editor** para quienes publican; **Administrator** solo para 1 o 2 personas de la
directiva. ⚠️ Los nombres de los roles pueden variar según el plan.

## 3. Primer contenido

En el Studio:

1. **Ajustes del sitio** (arriba de todo): completa nombre, textos de la portada,
   redes y, si lo tienen, el correo de contacto. **Los valores con `TODO` de los datos de ejemplo no se copian solos:**
   escribe los reales aquí. "Año de la directiva actual" decide quién sale como equipo
   actual.
2. Carga eventos (con su tipo, ponentes y programa), equipo, noticias y aliados.

## 4. Conectar la web a Sanity

En **Amplify** → la app → **Hosting → Environment variables**:

| Variable | Valor |
|---|---|
| `PUBLIC_SANITY_PROJECT_ID` | el Project ID del paso 1 |
| `PUBLIC_SANITY_DATASET` | `production` |
| `SITE_URL` | la URL pública, con `https://` y sin barra final |

En local, lo mismo en `.env` (copiado de `.env.example`).

Con `PUBLIC_SANITY_PROJECT_ID` definido, la web deja los datos de ejemplo y lee de
Sanity. Si "Ajustes del sitio" no existe todavía, **el build falla a propósito** con un
mensaje que lo dice: así no se publica una web vacía.

## 5. Rebuild automático al publicar (webhook)

La web es estática: cada cambio en Sanity necesita un build nuevo en Amplify (D-05).

### 5.1 Crear el webhook de entrada en Amplify

1. Amplify → la app → **Hosting → Build settings** → **Incoming webhooks** →
   **Create webhook**. ⚠️ La ubicación exacta del menú puede variar.
2. Nombre: `sanity-publicar`. Rama: la de producción.
3. Copia la URL generada. **Trátala como una contraseña**: cualquiera con ella puede
   lanzar builds. No la pegues en el repositorio ni en chats públicos.

### 5.2 Crear el webhook de salida en Sanity

<https://www.sanity.io/manage> → proyecto → **API → Webhooks → Create webhook**:

| Campo | Valor |
|---|---|
| Name | `Rebuild Amplify` |
| URL | la URL del paso 5.1 |
| Dataset | `production` |
| Trigger on | Create, Update, Delete |
| Filter | `_type in ["event", "teamMember", "news", "sponsor", "siteSettings"]` |
| Drafts | **desmarcado** (solo lo publicado dispara un build) |
| HTTP method | POST |
| HTTP headers | `Content-Type: application/json` |

### 5.3 Probar

Publica un cambio pequeño en el Studio y mira en Amplify que arranque un build. Cuando
termine (unos minutos), el cambio está en la web.

**Costo.** Cada publicación consume minutos de build de Amplify. Si los editores
publican muchas veces seguidas, son muchos builds: conviene revisar y publicar en tanda.
⚠️ Revisa el precio por minuto de build en la página de precios de Amplify.

## 6. Rebuild diario (recomendado)

El "Próximo evento" se calcula durante el build. El navegador lo oculta cuando el evento
termina (D-12), pero la página no muestra el siguiente evento hasta un nuevo build. Un
build diario lo resuelve. Opciones sin costo adicional, a elegir por la directiva:

- **GitHub Actions** con `schedule` (cron) que haga `curl -X POST` a la URL del webhook
  de Amplify, guardada como secreto del repositorio.
- **Amazon EventBridge Scheduler** con un destino HTTP. ⚠️ Revisa el costo.

No está implementado: requiere la URL del webhook, que solo existe tras el paso 5.1.

## 7. Traspaso anual

- Agrega a la nueva directiva como miembros del proyecto en Sanity y quita a quienes
  se van.
- Cambia "Año de la directiva actual" en Ajustes y agrega el año nuevo a cada persona
  en **Equipo**. No borres los periodos anteriores: forman la página de directivas pasadas.
- Si la URL del webhook de Amplify se compartió con alguien que se va, bórralo y crea
  otro (5.1 y 5.2).
