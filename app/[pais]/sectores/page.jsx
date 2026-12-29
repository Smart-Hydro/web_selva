import { Crumbs, Hero, Cards, Cta } from '../../../components/ui';
import { SECTORES } from '../../../content/sitio';
import { meta } from '../../../lib/meta';
export async function generateMetadata({ params }) { const { pais } = await params; return meta(pais, '/sectores', pais === 'pe' ? 'Agua medida para agroexportación y minería | Smart Hydro Perú' : 'Monitoreo de agua por sector productivo | Smart Hydro', pais === 'pe' ? 'Medición y monitoreo del agua para agroexportación, minería, sanitarias e industria en Perú: pozos tubulares, consumo y descargas con datos en IKOLU.' : 'Telemetría de agua para sanitarias, agricultura, industria, energía, pesqueras y constructoras: pozos y canales medidos y reportados a la DGA y la SMA.'); }
export default async function P({ params }) {
  const { pais } = await params;
  return (<main className="pg">
    <Crumbs pais={pais} path={[['Inicio', '/'], 'Sectores']} />
    <Hero pais={pais} bg="h_sectores.webp" kicker="Sectores" h1={pais === 'pe' ? 'Para las industrias donde el agua es crítica' : 'Agua medida en cada industria'} sub="Cada sector tiene sus propias exigencias. Medimos lo que corresponde a su operación y lo llevamos a IKOLU." btns={[['Hablar con un ejecutivo', '/contacto']]} img="valle.jpg" />
    <section className="sec"><Cards bento cols={pais === 'pe' ? 2 : 3} items={SECTORES[pais]} /></section>
    <Cta pais={pais} h="Hablemos de su operación" p="Le contamos cómo trabajamos con empresas de su sector." origen="sectores" />
  </main>);
}
