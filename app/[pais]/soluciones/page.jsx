import { Crumbs, Hero, SolCard, Cta, Head, Steps } from '../../../components/ui';
import { solucionesDe } from '../../../content/sitio';
import { meta } from '../../../lib/meta';
export async function generateMetadata({ params }) { const { pais } = await params; return meta(pais, '/soluciones', pais === 'pe' ? 'Soluciones de monitoreo de agua | Smart Hydro Perú' : 'Soluciones de monitoreo y cumplimiento | Smart Hydro', pais === 'pe' ? 'Monitoreo de pozos, calidad del agua, huella hídrica, plataforma IKOLU y soporte en terreno para empresas en Perú.' : 'Cumplimiento MEE DGA, monitoreo de RILES, plataforma IKOLU, huella hídrica y soporte en terreno para el agua de su operación.'); }
export default async function P({ params }) {
  const { pais } = await params; const s = solucionesDe(pais);
  return (<main className="pg">
    <Crumbs pais={pais} path={[['Inicio', '/'], 'Soluciones']} />
    <Hero pais={pais} bg="h_ikolu.webp" kicker="Soluciones" h1={pais === 'pe' ? 'Datos del agua para operar, cumplir y exportar' : 'Cumplimiento normativo sin interrupciones'} sub={pais === 'pe' ? 'Monitoreo, plataforma y soporte para conocer y demostrar el uso del agua de su operación.' : 'Equipos, plataforma y soporte para medir su agua y reportar a la DGA y la SMA con datos confiables.'} btns={[['Hablar con un ejecutivo', '/contacto']]} />
    <section className="sec t0"><div className="cards" style={{ '--c': 3 }}>{s.map(x => <SolCard key={x.slug} pais={pais} s={x} />)}</div></section>
    <section className="sec"><Head k="Cómo funciona" h="Del sensor al reporte" /><Steps items={pais === 'pe' ? ['Sensor en terreno', 'Comunicación', 'Plataforma IKOLU', 'Reportes y datos trazables'] : ['Sensor en terreno', 'Comunicación', 'Plataforma IKOLU', 'Reporte a la DGA y la SMA']} /></section>
    <Cta pais={pais} h="Hablemos de su operación" p="Le recomendamos la solución que corresponde a sus captaciones." origen="soluciones" />
  </main>);
}
