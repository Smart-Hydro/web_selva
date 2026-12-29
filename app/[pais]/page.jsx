import Observatorio from '../../components/Observatorio';
import Recorrido from '../../components/Recorrido';
import LogoLoop from '../../components/rb/LogoLoop';
import { Head, Faq, Cta, Clientes, SchemaEmpresa } from '../../components/ui';
import { RECORRIDO, FAQ_HOME, COMUN, SECTORES, EQUIPOS, L, solucionesDe } from '../../content/sitio';
import { meta } from '../../lib/meta';
export async function generateMetadata({ params }) {
  const { pais } = await params;
  return pais === 'pe'
    ? meta('pe', '/', 'Monitoreo de pozos y huella hídrica | Smart Hydro Perú', 'Datos confiables del agua para operar, cumplir y exportar: monitoreo de pozos, caudal y calidad con trazabilidad para su huella hídrica.')
    : meta('cl', '/', 'Monitoreo y telemetría de pozos | Smart Hydro', 'Medimos caudal, nivel y calidad de sus pozos 24/7 y reportamos automáticamente a la DGA y la SMA. Más de 90 empresas en todo Chile.');
}
export default async function Inicio({ params }) {
  const { pais } = await params;
  const r = RECORRIDO[pais];
  const d = {
    caps: r.caps.map(c => (c.cta ? { ...c, ctaHref: L(pais, c.cta[1]) } : c)), stats: r.stats, wa: COMUN.wa,
    btn: [r.btn[0], L(pais, r.btn[1])],
    equipos: EQUIPOS[pais].map(e => [e.icono, e.nombre, L(pais, `/equipos/${e.slug}`)]),
    sols: solucionesDe(pais).slice(0, 4).map(s => [s.icono, s.nombre, s.corto, L(pais, `/soluciones/${s.slug}`)]),
    sectores: SECTORES[pais].map(([ic, t]) => [ic, t, L(pais, '/sectores')]),
  };
  const sellos = COMUN.sellos.map(x => ({ node: <span className="sello"><img src={`/img/sellos/${x.img}.webp`} alt="" />{x.t}</span>, title: x.t }));
  return (
    <div className="home">
      <SchemaEmpresa pais={pais} />
      <Recorrido d={d} />
      <div className="tras"><div className="pg">
        <section className="sec t0"><Head k="Respaldo" h="Reconocimientos y respaldo" /><div className="loopw"><LogoLoop logos={sellos} speed={50} gap={14} logoHeight={44} fadeOut fadeOutColor="#E3EAF5" pauseOnHover /></div></section>
        {pais === 'cl' && <Observatorio />}
        <Clientes />
        <Faq h="Lo que más nos preguntan" qs={FAQ_HOME[pais]} />
        {pais === 'cl'
          ? <Cta pais={pais} h="¿Su pozo cumple con la DGA?" p="Lo revisamos sin costo y le decimos qué necesita." k="Diagnóstico gratis" btn="Pedir diagnóstico" origen="inicio" />
          : <Cta pais={pais} h="Hablemos de su operación" p="Respuesta en menos de 24 horas." origen="inicio" />}
      </div></div>
    </div>
  );
}
