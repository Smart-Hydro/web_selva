import { Crumbs, Hero, CatCard, Cta } from '../../../components/ui';
import { EQUIPOS } from '../../../content/sitio';
import { meta } from '../../../lib/meta';
export async function generateMetadata({ params }) { const { pais } = await params; return meta(pais, '/equipos', pais === 'pe' ? 'Equipos de medición de agua | Smart Hydro Perú' : 'Equipos de medición de agua | Smart Hydro', 'Flujómetros, caudalímetros, sensores de nivel, datalogger, pozómetros y estaciones de monitoreo superficial, conectados a IKOLU.'); }
export default async function P({ params }) {
  const { pais } = await params;
  return (<main className="pg">
    <Crumbs pais={pais} path={[['Inicio', '/'], 'Equipos']} />
    <Hero pais={pais} bg="h_equipos.webp" kicker="Equipos" h1="Equipos para medir su agua" sub="Instrumentación para caudal y nivel en pozos, canales y cauces, con registro y transmisión a IKOLU. Le recomendamos el equipo correcto para cada captación." btns={[['Cotizar equipos', '/contacto']]} />
    <section className="sec t0"><div className="pgrid">{EQUIPOS[pais].map(e => <CatCard key={e.slug} pais={pais} e={e} />)}</div></section>
    <Cta pais={pais} h="¿No sabe cuál necesita?" p="Cuéntenos qué necesita medir y le recomendamos el equipo correcto, con instalación si lo requiere." k="Cotización" btn="Cotizar" origen="equipos" extra="cantidad" />
  </main>);
}
