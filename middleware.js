import { NextResponse } from 'next/server';
// smarthydro.cl → /cl/*, smarthydro.pe → /pe/*. En el ambiente de prueba: Chile en la raíz y Perú bajo /pe.
export function middleware(req) {
  const host = (req.headers.get('host') || '').toLowerCase().split(':')[0];
  const url = req.nextUrl.clone(); const p = url.pathname;
  let pais = host.endsWith('smarthydro.pe') ? 'pe' : host.endsWith('smarthydro.cl') ? 'cl' : null;
  if (pais) { url.pathname = `/${pais}${p === '/' ? '' : p}`; return NextResponse.rewrite(url); }
  if (p === '/pe' || p.startsWith('/pe/') || p === '/cl' || p.startsWith('/cl/')) return NextResponse.next();
  url.pathname = `/cl${p === '/' ? '' : p}`; return NextResponse.rewrite(url);
}
export const config = { matcher: ['/((?!_next|api|img|f6|favicon|robots.txt|sitemap.xml|logo-|og/|docs/|vid/).*)'] };
