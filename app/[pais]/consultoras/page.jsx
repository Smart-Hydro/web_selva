import { notFound } from 'next/navigation';
import { Crumbs, Hero, Cards, Cta } from '../../../components/ui';
import { meta } from '../../../lib/meta';
export async function generateMetadata({ params }) { const { pais } = await params; if (pais !== 'pe') return {}; return meta('pe', '/consultoras', 'Alianzas para consultoras ambientales | Smart Hydro Perú', 'Integre la medición de Smart Hydro en los proyectos de sus clientes.', false); }
export default async function P({ params }) {
  const { pais } = await params; if (pais !== 'pe') notFound();
  return (<main className="pg">
    <Crumbs pais={pais} path={[['Inicio', '/'], 'Consultoras']} />
    <div className="aviso"><span className="pend">Página por validar con Smart Hydro</span></div>
    <Hero pais={pais} bg="h_recursos.webp" kicker="Alianzas" h1="Para consultoras ambientales" sub="Integre la medición y los datos trazables de Smart Hydro en los proyectos de sus clientes." btns={[['Agendar una reunión', '#contacto']]} img="reporte.jpg" />
    <section className="sec"><Cards bento cols={3} items={[['Waves', 'Medición en terreno', 'Instalamos y operamos la instrumentación.'], ['Activity', 'Datos en IKOLU', 'Acceso a los datos de cada proyecto.'], ['FileText', 'Respaldo trazable', 'Historial para sus estudios e informes.']]} /></section>
    <Cta pais={pais} h="Conversemos" p="Le contamos cómo trabajamos con consultoras." btn="Agendar reunión" origen="consultoras" />
  </main>);
}
