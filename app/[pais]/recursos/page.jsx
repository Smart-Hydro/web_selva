import { ArrowRight } from 'lucide-react';
import { Crumbs, Hero, Head, A as Ln, Cta } from '../../../components/ui';
import { ARTICULOS, PROXIMAS } from '../../../content/sitio';
import { meta } from '../../../lib/meta';
export async function generateMetadata({ params }) { const { pais } = await params; return meta(pais, '/recursos', pais === 'pe' ? 'Recursos sobre gestión del agua | Smart Hydro Perú' : 'Recursos: guías sobre MEE, DGA y gestión del agua | Smart Hydro', pais === 'pe' ? 'Guías sobre huella hídrica, Certificado Azul de la ANA, Ley de Recursos Hídricos y medición de pozos tubulares, explicadas en simple.' : 'Guías sobre el MEE de la DGA, el Código de Aguas, RILES y DS 90, telemetría y cómo elegir flujómetro o caudalímetro para su pozo.'); }
export default async function P({ params }) {
  const { pais } = await params; const arts = ARTICULOS[pais];
  return (<main className="pg">
    <Crumbs pais={pais} path={[['Inicio', '/'], 'Recursos']} />
    <Hero pais={pais} bg="h_recursos.webp" kicker="Recursos" h1="Guías para quienes gestionan el agua" sub={pais === 'pe' ? 'Huella hídrica, normativa y medición del agua, explicados en simple.' : 'MEE, Código de Aguas, RILES y medición, explicados en simple.'} />
    {arts.length > 0 && <section className="sec t0"><div className="cards" style={{ '--c': 3 }}>{arts.map(g => <Ln key={g.slug} pais={pais} h={`/recursos/${g.slug}`} className="gc art"><img src={`/img/${g.img}`} alt="" /><b>{g.titulo}</b><span className="lk">Leer la guía <ArrowRight size={15} /></span></Ln>)}</div></section>}
    <section className="sec"><Head k="Próximamente" h="Guías en preparación" /><div className="prox">{PROXIMAS[pais].map(t => <div key={t}>{t}</div>)}</div></section>
    <Cta pais={pais} h={pais === 'pe' ? 'Hablemos de su operación' : '¿Su pozo cumple con la DGA?'} p={pais === 'pe' ? 'Respuesta en menos de 24 horas.' : 'Lo revisamos sin costo y le decimos qué necesita.'} origen="recursos" />
  </main>);
}
