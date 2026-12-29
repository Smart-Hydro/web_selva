import { Crumbs, Hero, Head, Cta, Sellos, Clientes } from '../../../components/ui';
import Stats from '../../../components/Stats';
import { EQUIPO, COMUN, FOTO } from '../../../content/sitio';
import { meta } from '../../../lib/meta';
export async function generateMetadata({ params }) { const { pais } = await params; return meta(pais, '/nosotros', pais === 'pe' ? 'Nosotros: tecnología para medir el agua | Smart Hydro Perú' : 'Nosotros: Empresa B de telemetría de agua | Smart Hydro', pais === 'pe' ? 'Smart Hydro es una Empresa B de tecnología que mide, transmite y reporta el agua de pozos y descargas. Desde Chile y ahora en Lima, con su plataforma IKOLU.' : 'Smart Hydro es una Empresa B que mide, transmite y reporta el agua de pozos, canales y descargas en Chile y Perú, con su plataforma propia IKOLU.'); }
export default async function P({ params }) {
  const { pais } = await params;
  return (<main className="pg">
    <Crumbs pais={pais} path={[['Inicio', '/'], 'Nosotros']} />
    <Hero pais={pais} bg="h_nosotros.webp" kicker="Nosotros" h1="Digitalizamos el proceso del agua" sub="Smart Hydro es una Empresa B de tecnología para la gestión inteligente de aguas subterráneas. Desde Chile, y ahora también en Lima, ayudamos a las organizaciones a medir su agua, cumplir la norma y decidir con datos." chips={['Empresa B Certificada', 'Chile y Perú', 'Plataforma propia IKOLU']} />
    <Stats bg="h_sectores.webp" items={[[90, 'Más de ', '', 'empresas', 'En todo Chile.'], [300, 'Más de ', '', 'sistemas', 'Instalados y monitoreados.'], [12000, 'Más de', ' l/s', 'monitoreados', 'En la plataforma IKOLU.'], [null, '', '', 'Chile y Perú', 'Cobertura nacional en Chile y presencia en Lima.']]} />
    <section className="sec"><Head k="Respaldo" h="Reconocimientos y respaldo" /><Sellos pais={pais} items={COMUN.sellos} /></section>
    <section className="sec"><Head k="Equipo" h="Las personas detrás de Smart Hydro" /><div className="equipo">{EQUIPO.map(([n, c]) => <figure key={n} className="per"><img src={`/img/equipo/${FOTO(n)}.webp`} alt={n} loading="lazy" /><figcaption><b>{n}</b><span>{c}</span></figcaption></figure>)}</div></section>
    <Clientes />
    <Cta pais={pais} h="Conversemos" p="Respuesta en menos de 24 horas." origen="nosotros" />
  </main>);
}
