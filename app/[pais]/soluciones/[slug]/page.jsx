import { notFound } from 'next/navigation';
import { ArrowRight } from 'lucide-react';
import Observatorio from '../../../../components/Observatorio';
import { Crumbs, Hero, Head, Cards, Steps, Split, Banner, Faq, Cta, CatCard, Multas, Clientes, A, SchemaServicio, Pantallas, T } from '../../../../components/ui';
import { PAISES, solucionesDe, EQUIPOS, ARTICULOS, MULTAS } from '../../../../content/sitio';
import { meta } from '../../../../lib/meta';
export const dynamicParams = false;
export function generateStaticParams() { return PAISES.flatMap(pais => solucionesDe(pais).map(s => ({ pais, slug: s.slug }))); }
const get = (pais, slug) => solucionesDe(pais).find(s => s.slug === slug);
export async function generateMetadata({ params }) { const { pais, slug } = await params; const s = get(pais, slug); if (!s) return {}; const otro = get(pais === 'cl' ? 'pe' : 'cl', slug); return meta(pais, `/soluciones/${slug}`, s.title, s.desc, !!otro); }
export default async function P({ params }) {
  const { pais, slug } = await params; const s = get(pais, slug); if (!s) notFound();
  const eqs = s.equipos.map(e => EQUIPOS[pais].find(x => x.slug === e)).filter(Boolean);
  const guias = (s.guias || []).map(g => ARTICULOS[pais].find(a => a.slug === g)).filter(Boolean);
  return (<main className="pg">
    <Crumbs pais={pais} path={[['Inicio', '/'], ['Soluciones', '/soluciones'], s.nombre]} />
    <SchemaServicio pais={pais} s={s} path={`/soluciones/${slug}`} />
    <Hero pais={pais} kicker={s.kicker} h1={s.h1} sub={s.sub} btns={s.btns} img={s.img} bg={s.bg} video={s.video} cap={s.video || s.bg?.startsWith('ikolu/') ? 'Pantalla de IKOLU · datos de demostración' : undefined} />
    {s.exige && <section className="sec"><Head k="Detalle" h={s.exige.h} p={s.exige.p} /><Cards bento cols={s.exige.items.length > 4 ? 3 : 4} items={s.exige.items} /></section>}
    {s.pantallas && <Pantallas h="Las pantallas de IKOLU" items={s.pantallas} nota="Pantallas de la nueva versión de IKOLU con datos de demostración." />}
    {s.slug === 'plataforma-ikolu' && pais === 'cl' && <Observatorio />}
    {s.proximo && <section className="sec"><Head k="En despliegue" h={s.proximo.h} /><p className="lead"><T v={s.proximo.p} /></p><Cards bento cols={4} items={s.proximo.items} /></section>}
    {s.que && <Split pais={pais} k="En simple" h="¿Qué es la huella hídrica?" p="Es la cantidad de agua que usa su operación, separada en azul (agua de pozos y ríos), verde (lluvia) y gris (la necesaria para diluir lo que se descarga)." img="valle2.jpg"><div className="hh"><span className="az">Azul</span><span className="ve">Verde</span><span className="gr">Gris</span></div></Split>}
    {s.porque && <section className="sec"><Head k="Por qué importa" h="Por qué la piden sus clientes" /><Cards cols={3} items={[['Globe', 'Compradores internacionales', 'Cada vez más mercados de destino piden demostrar el uso del agua.'], ['ShieldCheck', 'Certificado Azul de la ANA', 'Reconocimiento de la ANA a participantes de su Programa Huella Hídrica que cumplen compromisos de reducción y de valor compartido.'], ['BarChart3', 'Reportes de sostenibilidad', 'Datos medidos, no estimados, para sus informes.']]} /></section>}
    {s.aviso && <Banner pais={pais} h={s.aviso.h} p={s.aviso.p} btn={s.aviso.btn} icon={s.multas ? 'Clock' : 'ShieldCheck'} />}
    {s.multas && <section className="sec"><Head k="Código de Aguas" h="Multas por incumplimiento" p="Rangos base, que pueden aumentar por agravantes; la reiteración duplica el monto original (art. 173 bis)." /><Multas data={MULTAS} /><p className="nota">Además de la multa, la resolución por falta de instalación fija un plazo no prorrogable de uno a seis meses para instalar y operar los sistemas. El pago no sustituye esa obligación.</p></section>}
    <section className="sec"><Head k="Cómo lo resolvemos" h="Cuatro pasos, un solo responsable" /><Steps items={s.pasos} />{s.oficial && <p className="nota">{s.oficial}</p>}</section>
    {eqs.length > 0 && <section className="sec"><Head k="Equipos" h="Los equipos que usamos" /><div className="pgrid">{eqs.map(e => <CatCard key={e.slug} pais={pais} e={e} />)}</div><A pais={pais} h="/equipos" className="more">Ver todos los equipos <ArrowRight size={16} /></A></section>}
    {slug !== 'plataforma-ikolu' && <Split pais={pais} k="Plataforma" h="Todo en IKOLU" p="Vea el estado de cada punto de medición y su historial, desde el computador o el celular." img="ikolu/centro-de-control.webp" cap="Pantalla de IKOLU · datos de demostración" dark btn={['Conocer IKOLU', '/soluciones/plataforma-ikolu']} />}
    <Clientes />
    <Faq h={`Preguntas frecuentes sobre ${s.nombre}`} qs={s.faq} />
    {guias.length > 0 && <section className="sec"><Head k="Recursos" h="Guías relacionadas" /><div className="cards" style={{ '--c': 3 }}>{guias.map(g => <A key={g.slug} pais={pais} h={`/recursos/${g.slug}`} className="gc art"><img src={`/img/${g.img}`} alt="" /><b>{g.titulo}</b><span className="lk">Leer la guía <ArrowRight size={15} /></span></A>)}</div></section>}
    <Cta pais={pais} h={s.cta.h} p={s.cta.p} k={s.cta.k} btn={s.cta.btn} origen={`solucion:${slug}`} />
  </main>);
}
