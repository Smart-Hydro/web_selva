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

Requisitos para el entorno de ejecución: Node 20 o superior, middleware de Next.js (elige el país por el `Host`), una ruta de API (`/api/contacto`) y regeneración incremental (la sección del observatorio se refresca cada 10 minutos).

## Variables

| Variable | Valor |
| --- | --- |
| `SH_STAGING` | `1` = ambiente de prueba (noindex, robots bloqueado, sin GA4). Vacío o `0` en producción. Se fija al construir la imagen. |

## Contenido

- Textos, soluciones, equipos y metadatos: `content/sitio.js`
- Redirecciones desde las URL antiguas de WordPress: `next.config.mjs`
- Imágenes: `public/img`, PDF de transparencia: `public/docs`, imágenes OG: `public/og`, video: `public/vid`

Mantiene: Selva (selvagencia.com) · SEO y cambios mensuales por *pull request*.
