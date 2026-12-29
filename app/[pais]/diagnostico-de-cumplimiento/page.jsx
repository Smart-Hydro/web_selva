import { notFound } from 'next/navigation';
import { Crumbs, Hero, Head, Steps, Formulario } from '../../../components/ui';
import { meta } from '../../../lib/meta';
export async function generateMetadata({ params }) { const { pais } = await params; if (pais !== 'cl') return {}; return meta('cl', '/diagnostico-de-cumplimiento', 'Diagnóstico gratis de cumplimiento MEE DGA | Smart Hydro', 'Revisamos sin costo si su pozo cumple con el MEE de la DGA y le decimos qué necesita.', false); }
export default async function P({ params }) {
  const { pais } = await params; if (pais !== 'cl') notFound();
  return (<main className="pg">
    <Crumbs pais={pais} path={[['Inicio', '/'], 'Diagnóstico de cumplimiento']} />
    <Hero pais={pais} bg="h_mee.webp" kicker="Sin costo" h1="¿Su pozo cumple con la DGA?" sub="Revisamos la ubicación de su captación y las resoluciones aplicables para identificar las obligaciones y fechas que corresponden a su obra, y le decimos qué necesita." />
    <section className="sec t0 cgrid">
      <Formulario pais={pais} btn="Pedir diagnóstico" origen="diagnostico" extra="mensaje" big />
      <div><Head k="Cómo funciona" h="Tres pasos" /><Steps items={['Nos cuenta de su captación', 'Revisamos la exigencia aplicable', 'Le proponemos la solución']} /></div>
    </section>
  </main>);
}
