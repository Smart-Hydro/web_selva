import { notFound } from 'next/navigation';
import { Crumbs, Hero } from '../../../components/ui';
import { meta } from '../../../lib/meta';
export async function generateMetadata({ params }) { const { pais } = await params; if (pais !== 'pe') return {}; return meta('pe', '/libro-de-reclamaciones', 'Libro de reclamaciones | Smart Hydro Perú', 'Libro de reclamaciones virtual de Smart Hydro Perú.', false); }
const F = ({ l, n, t = 'text', full, req = true, children }) => <label className={full ? 'full' : ''}><span>{l}</span>{children || <input name={n} type={t} required={req} />}</label>;
export default async function P({ params }) {
  const { pais } = await params; if (pais !== 'pe') notFound();
  return (<main className="pg">
    <Crumbs pais={pais} path={[['Inicio', '/'], 'Libro de reclamaciones']} />
    <Hero pais={pais} kicker="Indecopi" h1="Libro de reclamaciones" sub="Conforme al Código de Protección y Defensa del Consumidor (Ley N° 29571)." />
    <section className="sec t0">
      <div className="quote clientes" style={{ marginBottom: 18 }}><span><b>Proveedor:</b> SMART HYDRO S.A.C. · RUC 20614074681 · Jr. Fernando Castrat 463, Urb. Chama, Santiago de Surco, Lima</span></div>
      <form className="form big" method="post" action="/api/contacto">
        <input type="hidden" name="pais" value="pe" /><input type="hidden" name="origen" value="libro-de-reclamaciones" />
        <input type="text" name="sitio_web" tabIndex={-1} autoComplete="off" className="hp" aria-hidden="true" />
        <F l="Nombre completo" n="nombre" /><F l="Documento de identidad (DNI / CE)" n="documento" />
        <F l="Domicilio" n="domicilio" full /><F l="Correo" n="correo" t="email" /><F l="Teléfono" n="telefono" t="tel" />
        <F l="Bien contratado" n="bien"><select name="bien"><option>Producto</option><option>Servicio</option></select></F><F l="Monto reclamado (S/)" n="monto" req={false} />
        <F l="Descripción del producto o servicio" n="descripcion" full />
        <F l="Tipo" n="tipo"><select name="tipo"><option>Reclamo: disconformidad con el producto o servicio</option><option>Queja: disconformidad con la atención</option></select></F>
        <F l="Detalle" n="mensaje" full><textarea name="mensaje" rows={4} required /></F>
        <F l="Pedido" n="pedido" full><textarea name="pedido" rows={3} required /></F>
        <label className="full chk"><input type="checkbox" name="acepta" required /> <span>Declaro que los datos son verdaderos y acepto la política de privacidad.</span></label>
        <button className="btn p full" type="submit">Enviar reclamación</button>
        <p className="nota full">La respuesta se enviará al correo indicado en un plazo no mayor a quince (15) días hábiles. La formulación del reclamo no impide acudir a otras vías de solución de controversias ni es requisito previo para interponer una denuncia ante Indecopi.</p>
      </form>
    </section>
  </main>);
}
