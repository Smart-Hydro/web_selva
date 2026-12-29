import { notFound } from 'next/navigation';
import { FileText } from 'lucide-react';
import { Crumbs, Hero, Head } from '../../../components/ui';
import { TRANSPARENCIA } from '../../../content/sitio';
import { meta } from '../../../lib/meta';
export async function generateMetadata({ params }) { const { pais } = await params; if (pais !== 'cl') return {}; return meta('cl', '/transparencia', 'Transparencia | Smart Hydro', 'Memorias, balances, directorio y convenios de Smart Hydro.', false); }
export default async function P({ params }) {
  const { pais } = await params; if (pais !== 'cl') notFound();
  return (<main className="pg">
    <Crumbs pais={pais} path={[['Inicio', '/'], 'Transparencia']} />
    <Hero pais={pais} kicker="Transparencia" h1="Transparencia" sub="Memorias, informes de empresa y convenios." />
    {TRANSPARENCIA.map(([g, docs]) => <section key={g} className="sec t0" id={g.startsWith('Conv') ? 'convenios' : 'memorias'}><Head k="Documentos" h={g} /><div className="lista">{docs.map(([t, u]) => <a key={u} href={u} target="_blank" rel="noopener"><span>{t}</span><FileText size={18} /></a>)}</div></section>)}
  </main>);
}
