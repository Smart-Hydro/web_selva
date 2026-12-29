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

Requisitos del entorno: Node 20 o superior (o Workers con `nodejs_compat`), middleware de Next.js (elige el país por el `Host`), una ruta de API (`/api/contacto`) y regeneración incremental (la sección del observatorio se refresca cada 10 minutos).

## Despliegue en Cloudflare Workers (OpenNext)

El sitio corre en un Worker con el adaptador [OpenNext para Cloudflare](https://opennext.js.org/cloudflare). La configuración está en `wrangler.jsonc` y `open-next.config.ts`.

| Entorno | Rama | Worker | Comando |
| --- | --- | --- | --- |
| Producción | `main` | `smarthydro-web` | `npm run deploy` |
| Dev / revisión | `staging` | `smarthydro-web-staging` | `npm run deploy:staging` |

**Antes del primer despliegue** (una sola vez, con la cuenta de Cloudflare de Smart Hydro):

```bash
npx wrangler login
npx wrangler r2 bucket create smarthydro-web-cache
npx wrangler r2 bucket create smarthydro-web-cache-staging
```

Los buckets R2 guardan la caché de páginas (ISR); con ella la sección del observatorio se regenera cada 10 minutos sin volver a desplegar.

**Con Workers Builds** (Cloudflare conectado al repositorio):

- Comando de build: `npx opennextjs-cloudflare build`
- Comando de despliegue en `main`: `npx opennextjs-cloudflare deploy`
- Rama `staging`: variable de build `SH_STAGING=1` y despliegue `npx opennextjs-cloudflare deploy --env staging`

`SH_STAGING` se fija **al compilar** (no basta con la variable del Worker): `1` en staging, vacío en producción.

**Dominios:** asignar `smarthydro.cl`, `www.smarthydro.cl`, `smarthydro.pe` y `www.smarthydro.pe` al Worker de producción (en el panel o descomentando `routes` en `wrangler.jsonc`). El sitio elige el país por el dominio.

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
