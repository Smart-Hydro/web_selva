import { notFound } from 'next/navigation';
import { Wrench } from 'lucide-react';
import { Crumbs, Hero, Head, Cards, Faq, Cta, A, CatCard } from '../../../../components/ui';
import { PAISES, EQUIPOS } from '../../../../content/sitio';
import { meta } from '../../../../lib/meta';
export const dynamicParams = false;
export function generateStaticParams() { return PAISES.flatMap(pais => EQUIPOS[pais].map(e => ({ pais, cat: e.slug }))); }
const get = (pais, cat) => EQUIPOS[pais].find(e => e.slug === cat);
export async function generateMetadata({ params }) { const { pais, cat } = await params; const e = get(pais, cat); if (!e) return {}; return meta(pais, `/equipos/${cat}`, e.title, e.sub, !!get(pais === 'cl' ? 'pe' : 'cl', cat)); }
export default async function P({ params }) {
  const { pais, cat } = await params; const e = get(pais, cat); if (!e) notFound();
  return (<main className="pg">
    <Crumbs pais={pais} path={[['Inicio', '/'], ['Equipos', '/equipos'], e.nombre]} />
    <Hero pais={pais} kicker="Equipos" h1={e.h1} sub={e.sub} btns={[['Cotizar equipos', '#contacto'], ['WhatsApp', 'wa']]} img={e.img} bg={e.bg} />
    <section className="sec t0"><div className="pronto"><span className="ico"><Wrench size={22} /></span><div><b>Estamos preparando el catálogo</b><p>Mientras tanto, cuéntenos qué necesita medir y le recomendamos el equipo correcto para su captación, con instalación incluida si lo requiere.</p></div><a className="btn p" href="#contacto">Cotizar equipos</a></div></section>
    <section className="sec"><Head k="Aplicaciones" h="Dónde se usa" /><Cards cols={4} items={e.usos.map(u => ['Check', u])} /></section>
    <Faq qs={e.faq} />
    <section className="sec"><Head k="Equipos" h="Otras categorías" /><div className="pgrid">{EQUIPOS[pais].filter(x => x.slug !== cat).slice(0, 3).map(x => <CatCard key={x.slug} pais={pais} e={x} />)}</div></section>
    <Cta pais={pais} h={`Cotizar ${e.nombre.toLowerCase()}`} p="Le respondemos con una recomendación, precio y plazo." k="Cotización" btn="Pedir cotización" origen={`equipos:${cat}`} extra="cantidad" />
  </main>);
}
