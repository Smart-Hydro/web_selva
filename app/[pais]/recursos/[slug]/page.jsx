import { notFound } from 'next/navigation';
import { Crumbs, Faq, Banner, Multas } from '../../../../components/ui';
import { PAISES, ARTICULOS, MULTAS, DOMINIO } from '../../../../content/sitio';
import { meta } from '../../../../lib/meta';
export const dynamicParams = false;
export function generateStaticParams() { const r = PAISES.flatMap(pais => ARTICULOS[pais].map(a => ({ pais, slug: a.slug }))); return r.length ? r : [{ pais: 'cl', slug: 'x' }]; }
const get = (pais, slug) => ARTICULOS[pais].find(a => a.slug === slug);
export async function generateMetadata({ params }) { const { pais, slug } = await params; const a = get(pais, slug); if (!a) return {}; return meta(pais, `/recursos/${slug}`, `${a.titulo} | Smart Hydro${pais === 'pe' ? ' Perú' : ''}`, a.desc, false, { type: 'article', robots: a.borrador ? { index: false, follow: true } : undefined }); }
const id = t => t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-');
export default async function P({ params }) {
  const { pais, slug } = await params; const a = get(pais, slug); if (!a) notFound();
  const ld = { '@context': 'https://schema.org', '@type': 'Article', headline: a.titulo, description: a.desc, author: { '@type': 'Organization', name: 'Smart Hydro' }, publisher: { '@type': 'Organization', name: 'Smart Hydro' }, mainEntityOfPage: `${DOMINIO[pais]}/recursos/${slug}` };
  return (<main className="pg">
    <Crumbs pais={pais} path={[['Inicio', '/'], ['Recursos', '/recursos'], a.titulo]} />
    <article className="art2">
      <header>{a.borrador && <div className="aviso"><span className="pend">Borrador de Selva para revisión de Smart Hydro</span></div>}<div className="kick2">Guía</div><h1>{a.titulo}</h1>
        <div className="meta"><span className="av">SH</span><span><b>Smart Hydro</b><br />Publicado <span className="pend">fecha de publicación</span> · {a.min} min de lectura</span></div></header>
      <figure className="cover"><img src={`/img/${a.img}`} alt="" /></figure>
      <div className="abody">
        <aside className="toc"><b>En esta guía</b>{a.secciones.map(([t]) => <a key={t} href={`#${id(t)}`}>{t}</a>)}<a href="#preguntas">Preguntas frecuentes</a></aside>
        <div className="txt">
          <div className="resp"><b>Respuesta corta</b><p>{a.resp}</p></div>
          {a.secciones.map(([t, ps], i) => <section key={t} id={id(t)}><h2>{t}</h2>{ps.map((p, j) => p === 'tabla-multas' ? <Multas key={j} data={MULTAS} /> : <p key={j}>{p}</p>)}
            {i === 1 && <Banner pais={pais} h="¿Necesita cumplir con esto?" p="Lo resolvemos llave en mano." btn={['Ver la solución', `/soluciones/${a.solucion}`]} icon="ShieldCheck" />}</section>)}
          <p className="nota">Referencias: {a.fuentes || 'DGA, Monitoreo de Extracciones Efectivas; Código de Aguas, artículos 173, 173 bis, 173 ter y 307 bis.'}</p>
        </div>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </article>
    <div id="preguntas"><Faq qs={a.faq} /></div>
  </main>);
}
