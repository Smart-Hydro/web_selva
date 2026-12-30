# Sitio web Smart Hydro (smarthydro.cl y smarthydro.pe)

Next.js 15 (App Router) con salida *standalone*. Un solo código para los dos países: el dominio decide el país (smarthydro.cl → Chile, smarthydro.pe → Perú).

## Desarrollo local

```bash
npm ci
npm run dev        # http://localhost:3000 (Chile) y /pe (Perú)
```

## Ramas y despliegue

| Rama | Uso |
| --- | --- |
| `main` | Producción (smarthydro.cl y smarthydro.pe) |
| `staging` | Versión de desarrollo para revisión (noindex, robots bloqueado, sin GA4) |

- **CI (Selva):** cada push y cada *pull request* a `main` o `staging` instala, compila y prueba la portada, /pe, la página de IKOLU, el sitemap y robots (`.github/workflows/ci.yml`).
- **CD (Smart Hydro):** el despliegue lo hace Smart Hydro con un Worker de Cloudflare a partir de estas ramas.
- Flujo de cambios: rama de trabajo → *pull request* a `staging` → revisión → *pull request* de `staging` a `main`.
- Futuras modificaciones se registran como *issues* en este repositorio.

Requisitos del entorno: Node 20 o superior (o Workers con `nodejs_compat`), middleware de Next.js (elige el país por el `Host`) y una ruta de API (`/api/contacto`). Sin servicios extra de Cloudflare: la caché incremental sale de los assets estáticos (ver "Despliegue en Cloudflare Workers").

## Despliegue en Cloudflare Workers (OpenNext)

El sitio corre en un Worker con el adaptador [OpenNext para Cloudflare](https://opennext.js.org/cloudflare). La configuración está en `wrangler.jsonc` y `open-next.config.ts`.

| Entorno | Rama | Worker | Comando |
| --- | --- | --- | --- |
| Producción | `main` | `smarthydro-web` | `npm run deploy` |
| Dev / revisión | `staging` | `smarthydro-web-staging` | `npm run deploy:staging` |

**Antes del primer despliegue** (una sola vez, con la cuenta de Cloudflare de Smart Hydro):

```bash
npx wrangler login
npm run deploy
```

No hay que activar nada más: sin R2, sin KV y sin buckets. La caché incremental de OpenNext sale de los assets estáticos del propio despliegue (`staticAssetsIncrementalCache` en `open-next.config.ts`), así que no se necesita ningún servicio extra. Limitación aceptada: las páginas se sirven pre-renderizadas al compilar y la sección del observatorio muestra los datos del momento del build hasta el próximo despliegue (antes se regeneraba cada 10 minutos vía ISR en R2). Si algún día se quiere revalidación en runtime, recién ahí conviene activar R2.

**Con Workers Builds** (Cloudflare conectado al repositorio):

- Comando de build: `npx opennextjs-cloudflare build`
- Comando de despliegue en `main`: `npx opennextjs-cloudflare deploy`
- Rama `staging`: variable de build `SH_STAGING=1` y despliegue `npx opennextjs-cloudflare deploy --env staging`

`SH_STAGING` se fija **al compilar** (no basta con la variable del Worker): `1` en staging, vacío en producción.

**Dominios:** `smarthydro.cl`, `www.smarthydro.cl`, `smarthydro.pe` y `www.smarthydro.pe` ya están en `routes` de `wrangler.jsonc` como dominios personalizados del mismo Worker; al desplegar, Cloudflare los asigna (si las zonas están en la misma cuenta, crea los registros y certificados solos). El sitio elige el país por el dominio.

**Probar en local antes de desplegar:**

```bash
npm run preview      # compila para Workers y abre http://localhost:8787
```

Tamaño actual del Worker: ~1,1 MB comprimido (entra en el plan gratuito, límite 3 MB).

## Variables

| Variable | Valor |
| --- | --- |
| `SH_STAGING` | `1` = ambiente de prueba (noindex, robots bloqueado, sin GA4). Vacío o `0` en producción. Se fija al construir la imagen. |

## Contenido

- Textos, soluciones, equipos y metadatos: `content/sitio.js`
- Redirecciones desde las URL antiguas de WordPress: `next.config.mjs`
- Imágenes: `public/img`, PDF de transparencia: `public/docs`, imágenes OG: `public/og`, video: `public/vid`

Mantiene: Selva (selvagencia.com) · SEO y cambios mensuales por *pull request*.
