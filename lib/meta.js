import { DOMINIO, solucionesDe, EQUIPOS } from '../content/sitio';
// Imagen para compartir (1200x630, en /public/og) según la ruta.
function ogDe(pais, path) {
  const fija = { '/': 'inicio', '/soluciones': 'h_ikolu', '/equipos': 'h_equipos', '/sectores': 'h_sectores', '/clientes-y-casos': 'h_clientes', '/nosotros': 'h_nosotros', '/recursos': 'h_recursos', '/contacto': 'h_contacto', '/diagnostico-de-cumplimiento': 'h_mee', '/consultoras': 'h_recursos' };
  if (fija[path]) return fija[path];
  const [, sec, slug] = path.split('/');
  if (sec === 'soluciones') { const s = solucionesDe(pais).find(x => x.slug === slug); if (s?.bg) return s.bg.replace('.webp', ''); }
  if (sec === 'equipos') { const e = EQUIPOS[pais].find(x => x.slug === slug); if (e?.bg) return e.bg.replace('.webp', ''); }
  return pais === 'pe' ? 'h_pozos_pe' : 'h_mee';
}
// Metadatos con canónica en el dominio de producción, hreflang (con x-default) cuando la página existe en ambos países,
// Open Graph y tarjeta de X/Twitter con imagen. opts.robots permite marcar una página como noindex.
export function meta(pais, path, title, description, ambos = true, opts = {}) {
  const alt = { [pais === 'pe' ? 'es-PE' : 'es-CL']: DOMINIO[pais] + path };
  if (ambos) { const o = pais === 'pe' ? 'cl' : 'pe'; alt[o === 'pe' ? 'es-PE' : 'es-CL'] = DOMINIO[o] + path; alt['x-default'] = DOMINIO.cl + path; }
  const img = { url: `${DOMINIO[pais]}/og/${opts.og || ogDe(pais, path)}.jpg`, width: 1200, height: 630, alt: title };
  return {
    title, description,
    alternates: { canonical: DOMINIO[pais] + path, languages: alt },
    openGraph: { title, description, url: DOMINIO[pais] + path, locale: pais === 'pe' ? 'es_PE' : 'es_CL', siteName: pais === 'pe' ? 'Smart Hydro Perú' : 'Smart Hydro', type: opts.type || 'website', images: [img] },
    twitter: { card: 'summary_large_image', title, description, images: [img.url] },
    ...(opts.robots ? { robots: opts.robots } : {}),
  };
}
export const solo = (pais, quien) => pais === quien;
