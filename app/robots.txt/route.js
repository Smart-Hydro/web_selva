import { DOMINIO, STAGING } from '../../content/sitio';
import { paisDeHost } from '../../lib/rutas';
export const dynamic = 'force-dynamic';
export function GET(req) {
  const body = STAGING
    ? 'User-agent: *\nDisallow: /\n'
    : `User-agent: *\nAllow: /\nDisallow: /api/\nDisallow: /gracias\n\nSitemap: ${DOMINIO[paisDeHost(req.headers.get('host'))]}/sitemap.xml\n`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
