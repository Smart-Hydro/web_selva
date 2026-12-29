import { MessageCircle, Phone, Mail, MapPin } from 'lucide-react';
import { Crumbs, Hero, Head, Formulario } from '../../../components/ui';
import { COMUN } from '../../../content/sitio';
import { meta } from '../../../lib/meta';
export async function generateMetadata({ params }) { const { pais } = await params; return meta(pais, '/contacto', pais === 'pe' ? 'Contacto: monitoreo de pozos y huella hídrica | Smart Hydro Perú' : 'Contacto: cotice monitoreo de pozos y MEE DGA | Smart Hydro', pais === 'pe' ? 'Cotice el monitoreo de sus pozos o la medición para su huella hídrica. Escríbanos por WhatsApp, teléfono o formulario. Oficina en Miraflores, Lima.' : 'Cotice flujómetros, telemetría y cumplimiento MEE DGA para sus pozos. Escríbanos por WhatsApp, teléfono o formulario. Oficinas en Chillán y Lima.'); }
export default async function P({ params }) {
  const { pais } = await params;
  const side = [[MessageCircle, 'WhatsApp', `${COMUN.tel} · Chile y Perú`, COMUN.wa], [Phone, 'Ventas', COMUN.tel, COMUN.telHref], [Mail, 'Correo', COMUN.correo, `mailto:${COMUN.correo}`], ...COMUN.oficinas.map(o => [MapPin, `Oficina ${o.pais}`, o.dir])];
  return (<main className="pg">
    <Crumbs pais={pais} path={[['Inicio', '/'], 'Contacto']} />
    <Hero pais={pais} bg="h_contacto.webp" kicker="Contacto" h1="Hablemos" sub="Respondemos en menos de 24 horas hábiles." />
    <section className="sec t0 cgrid">
      <Formulario pais={pais} extra="necesita" origen="contacto" big />
      <div className="side">{side.map(([I, t, d, h]) => <a key={t} className="gc row" href={h} target={h && h.startsWith('http') ? '_blank' : undefined} rel="noopener"><span className="ico"><I size={20} strokeWidth={1.7} /></span><span><b>{t}</b><span>{d}</span></span></a>)}</div>
    </section>
    <section className="sec"><Head k="Dónde estamos" h="Chile y Perú" /><div className="mapas">{COMUN.oficinas.map(o => <figure key={o.pais}><iframe title={`Oficina ${o.pais}`} loading="lazy" src={`https://maps.google.com/maps?q=${encodeURIComponent(o.dir)}&z=15&output=embed`} /><figcaption>{o.dir}</figcaption></figure>)}</div></section>
  </main>);
}
