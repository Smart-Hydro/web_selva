# Sitio web Smart Hydro (smarthydro.cl y smarthydro.pe)

Next.js 15 (App Router) con salida *standalone*. Un solo código para los dos países: el dominio decide el país (smarthydro.cl → Chile, smarthydro.pe → Perú).

## Desarrollo local

```bash
npm ci
npm run dev        # http://localhost:3000 (Chile) y /pe (Perú)
```

## Ramas

| Rama | Uso | Imagen |
| --- | --- | --- |
| `main` | Producción | `ghcr.io/smart-hydro/web_selva:latest` |
| `staging` | Revisión (noindex, sin GA4) | `ghcr.io/smart-hydro/web_selva:staging` |

Cada push compila, prueba la portada, /pe, sitemap y robots, y publica la imagen en GHCR con la etiqueta de la rama y la del commit.

## Producción en el servidor de Smart Hydro

```bash
docker pull ghcr.io/smart-hydro/web_selva:latest
docker run -d --name smarthydro-web --restart unless-stopped -p 127.0.0.1:3000:3000 --memory 512m ghcr.io/smart-hydro/web_selva:latest
```

- El contenedor escucha en el puerto 3000; va detrás del proxy inverso (HTTPS) y de Cloudflare.
- Ambos dominios (`smarthydro.cl`, `www.smarthydro.cl`, `smarthydro.pe`, `www.smarthydro.pe`) apuntan al mismo contenedor; el sitio elige el país por el `Host`.
- El proxy debe pasar el encabezado `Host` original.
- Para actualizar: `docker pull` y recrear el contenedor (o Watchtower sobre la etiqueta `latest`).
- Volver atrás: correr la imagen con la etiqueta del commit anterior (`ghcr.io/smart-hydro/web_selva:<sha>`).

## Variables

| Variable | Valor |
| --- | --- |
| `SH_STAGING` | `1` = ambiente de prueba (noindex, robots bloqueado, sin GA4). Vacío o `0` en producción. Se fija al construir la imagen. |

## Contenido

- Textos, soluciones, equipos y metadatos: `content/sitio.js`
- Redirecciones desde las URL antiguas de WordPress: `next.config.mjs`
- Imágenes: `public/img`, PDF de transparencia: `public/docs`, imágenes OG: `public/og`, video: `public/vid`

Mantiene: Selva (selvagencia.com) · SEO y cambios mensuales por *pull request*.
