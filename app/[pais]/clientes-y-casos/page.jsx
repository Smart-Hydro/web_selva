import { Crumbs, Hero, Cta, Head, ClientesGrid } from '../../../components/ui';
import Stats from '../../../components/Stats';
import { CLIENTES } from '../../../content/sitio';
import { meta } from '../../../lib/meta';
export async function generateMetadata({ params }) { const { pais } = await params; return meta(pais, '/clientes-y-casos', pais === 'pe' ? 'Clientes: empresas que miden su agua | Smart Hydro Perú' : 'Clientes: más de 90 empresas miden su agua | Smart Hydro', pais === 'pe' ? 'Más de 90 empresas en Chile, como CCU, Arauco, Aguas Andinas y Sedapal, confían en Smart Hydro para medir su agua. Ahora también en Lima.' : 'Transelec, Arauco, CCU, Aguas Andinas y más de 90 empresas confían en Smart Hydro para medir, transmitir y reportar el agua de sus pozos.'); }
export default async function P({ params }) {
  const { pais } = await params;
  return (<main className="pg">
    <Crumbs pais={pais} path={[['Inicio', '/'], 'Clientes']} />
    <Hero pais={pais} bg="h_clientes.webp" kicker="Clientes" h1="Empresas que ya miden su agua" sub={pais === 'pe' ? 'Más de 90 empresas en Chile confían en Smart Hydro, y ahora estamos en Lima.' : 'Más de 90 empresas y más de 300 sistemas en todo Chile.'} chips={['Sanitarias', 'Agroindustria', 'Energía', 'Pesca y acuicultura', 'Industria']} />
    <Stats bg="h_sectores.webp" items={[[90, 'Más de ', '', 'empresas', 'Confían en Smart Hydro.'], [300, 'Más de ', '', 'sistemas', 'Instalados y monitoreados.'], [12000, 'Más de', ' l/s', 'monitoreados', 'En la plataforma IKOLU.'], [null, '', '', 'Chile y Perú', 'Cobertura nacional en Chile y presencia en Lima.']]} />
    <section className="sec"><Head k="Portafolio" h="Algunas de las empresas con las que trabajamos" p={`${CLIENTES.length} organizaciones de sectores productivos, sanitarios y energéticos.`} /><ClientesGrid /></section>
    <section className="sec"><Head k="Casos" h="Casos de éxito" /><div className="quote clientes"><span>Los casos de éxito se incorporan durante 2027.</span></div></section>
    <Cta pais={pais} h="Sume su operación" p="Le mostramos cómo trabajamos con empresas como la suya." origen="clientes" />
  </main>);
}
