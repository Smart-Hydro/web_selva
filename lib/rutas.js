import { solucionesDe, EQUIPOS, ARTICULOS } from '../content/sitio';
// Páginas indexables de cada país (sin /gracias ni guías en borrador). Se usa para sitemap.xml.
export function rutas(pais) {
  const fijas = ['/', '/soluciones', '/equipos', '/sectores', '/clientes-y-casos', '/nosotros', '/recursos', '/contacto', '/politica-de-privacidad', '/terminos',
    ...(pais === 'cl' ? ['/diagnostico-de-cumplimiento', '/transparencia'] : ['/consultoras', '/libro-de-reclamaciones'])];
  return [
    ...fijas.map(p => ({ p, prio: p === '/' ? 1 : ['/soluciones', '/equipos'].includes(p) ? 0.9 : 0.6 })),
    ...solucionesDe(pais).map(s => ({ p: `/soluciones/${s.slug}`, prio: 0.9 })),
    ...EQUIPOS[pais].map(e => ({ p: `/equipos/${e.slug}`, prio: 0.8 })),
    ...ARTICULOS[pais].filter(a => !a.borrador).map(a => ({ p: `/recursos/${a.slug}`, prio: 0.7 })),
  ];
}
export const paisDeHost = host => ((host || '').toLowerCase().split(':')[0].endsWith('smarthydro.pe') ? 'pe' : 'cl');
