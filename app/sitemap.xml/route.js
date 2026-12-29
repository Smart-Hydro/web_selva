import { DOMINIO } from '../../content/sitio';
import { rutas, paisDeHost } from '../../lib/rutas';
export const dynamic = 'force-dynamic';
// Un sitemap por dominio: smarthydro.cl lista Chile y smarthydro.pe lista Perú, con su par en hreflang.
export function GET(req) {
  const pais = paisDeHost(req.headers.get('host')); const otro = pais === 'cl' ? 'pe' : 'cl';
  const delOtro = new Set(rutas(otro).map(r => r.p));
  const hoy = new Date().toISOString().slice(0, 10);
  const url = r => {
    const alt = delOtro.has(r.p)
      ? `<xhtml:link rel="alternate" hreflang="es-${pais.toUpperCase()}" href="${DOMINIO[pais]}${r.p}"/><xhtml:link rel="alternate" hreflang="es-${otro.toUpperCase()}" href="${DOMINIO[otro]}${r.p}"/><xhtml:link rel="alternate" hreflang="x-default" href="${DOMINIO.cl}${r.p}"/>`
      : '';
    return `<url><loc>${DOMINIO[pais]}${r.p === '/' ? '/' : r.p}</loc><lastmod>${hoy}</lastmod><priority>${r.prio}</priority>${alt}</url>`;
  };
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${rutas(pais).map(url).join('\n')}\n</urlset>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8', 'Cache-Control': 'public, max-age=3600' } });
}
