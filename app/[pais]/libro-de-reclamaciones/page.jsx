import { notFound } from 'next/navigation';
import { Crumbs, Hero, A } from '../../../components/ui';
import BoostForm from '../../../components/BoostForm';
import { meta } from '../../../lib/meta';
export async function generateMetadata({ params }) { const { pais } = await params; if (pais !== 'pe') return {}; return meta('pe', '/libro-de-reclamaciones', 'Libro de reclamaciones | Smart Hydro Perú', 'Libro de reclamaciones virtual de Smart Hydro Perú.', false); }
export default async function P({ params }) {
  const { pais } = await params; if (pais !== 'pe') notFound();
  return (<main className="pg">
    <Crumbs pais={pais} path={[['Inicio', '/'], 'Libro de reclamaciones']} />
    <Hero pais={pais} kicker="Indecopi" h1="Libro de reclamaciones" sub="Conforme al Código de Protección y Defensa del Consumidor (Ley N° 29571)." />
    <section className="sec t0">
      <div className="quote clientes" style={{ marginBottom: 18 }}><span><b>Proveedor:</b> SMART HYDRO S.A.C. · RUC 20614074681 · Jr. Fernando Castrat 463, Urb. Chama, Santiago de Surco, Lima</span></div>
      <div className="form big libro">
        <BoostForm slug="contacto-web-smart-hydro-copy-de0398" titulo="Libro de Reclamaciones Smart Hydro Perú" />
        <p className="nota full">Al enviar declara que los datos son verdaderos y acepta la <A pais={pais} h="/politica-de-privacidad">política de privacidad</A>. La respuesta se enviará al correo indicado en un plazo no mayor a quince (15) días hábiles. La formulación del reclamo no impide acudir a otras vías de solución de controversias ni es requisito previo para interponer una denuncia ante Indecopi.</p>
      </div>
    </section>
  </main>);
}
