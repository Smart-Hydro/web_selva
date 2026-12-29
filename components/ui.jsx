import Link from 'next/link';
import BoostForm from './BoostForm';
import LogoLoop from './rb/LogoLoop';
import {
  ChevronRight, ArrowRight, MessageCircle, Phone, Mail, MapPin, Check, Waves, Droplets, Radio, ShieldCheck, Factory, Activity, Leaf,
  Wrench, Gauge, FlaskConical, Globe, BarChart3, Bell, Download, FileText, Building2, Sprout, Zap, Fish, HardHat, Mountain, Clock, Home, Layers, BookOpen,
} from 'lucide-react';
import { COMUN, L, CLIENTES, DOMINIO } from '../content/sitio';

export const ICONOS = { Layers, Waves, Droplets, Radio, ShieldCheck, Factory, Activity, Leaf, Wrench, Gauge, FlaskConical, Globe, BarChart3, Bell, Download, FileText, Building2, Sprout, Zap, Fish, HardHat, Mountain, MapPin, Clock, MessageCircle, Phone, Mail };
export const Ico = ({ n, size = 22 }) => { const I = ICONOS[n] || Check; return <I size={size} strokeWidth={1.7} />; };

// Texto que puede venir marcado como pendiente: { pend: '...' }
export const T = ({ v }) => (v && typeof v === 'object' && v.pend ? <span className="pend">{v.pend}</span> : v && typeof v === 'object' && v.prop ? <>{v.prop} <span className="prop-tag">Propuesta por validar</span></> : v);

export function href(pais, h) {
  if (!h) return undefined;
  if (h === 'wa') return COMUN.wa;
  if (h === 'ikolu') return COMUN.ikolu;
  if (h.startsWith('http') || h.startsWith('tel:') || h.startsWith('mailto:') || h.startsWith('#')) return h;
  return L(pais, h);
}
export function A({ pais, h, children, ...r }) {
  const u = href(pais, h);
  if (!u) return <span {...r}>{children}</span>;
  if (u.startsWith('http')) return <a href={u} target="_blank" rel="noopener" {...r}>{children}</a>;
  if (u.startsWith('tel:') || u.startsWith('mailto:') || u.startsWith('#')) return <a href={u} {...r}>{children}</a>;
  return <Link href={u} {...r}>{children}</Link>;
}

export function Crumbs({ pais, path }) {
  const items = path.map((p, i) => ({ name: Array.isArray(p) ? p[0] : p, h: Array.isArray(p) ? p[1] : null }));
  const ld = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, ...(it.h ? { item: DOMINIO[pais] + (it.h === '/' ? '/' : it.h) } : {}) })) };
  return (
    <nav className="crumbs" aria-label="Migas de pan">
      {items.map((it, i) => <span key={i}>{i > 0 && <ChevronRight size={14} />}{it.h ? <A pais={pais} h={it.h}>{it.name}</A> : <b>{it.name}</b>}</span>)}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </nav>
  );
}
export const Head = ({ k, h, p, center, as: H = 'h2' }) => <div className={`head${center ? ' c' : ''}`}>{k && <div className="kick2">{k}</div>}<H className="h2">{h}</H>{p && <p>{p}</p>}</div>;

export function Hero({ pais, kicker, h1, sub, btns = [], img, bg, video, chips, cap = 'Imagen referencial' }) {
  if (bg || video) return (
    <section className={`hero cine${video ? ' vid' : ''}`}>
      <div className="hbg" aria-hidden="true">{video
        ? <video src={`/vid/${video}.mp4`} poster={`/vid/${video}.jpg`} autoPlay muted loop playsInline preload="auto" />
        : <img src={`/img/${bg}`} alt="" fetchPriority="high" />}</div>
      <div className="hx">
        {kicker && <div className="kick2">{kicker}</div>}
        <h1>{h1}</h1>
        {sub && <p>{sub}</p>}
        {btns.length > 0 && <div className="bs">{btns.map(([t, h], i) => <A key={t} pais={pais} h={h} className={`btn ${i ? 'g' : 'l'}`}>{h === 'wa' && <MessageCircle size={18} />}{t}</A>)}</div>}
        {chips && <div className="hchips">{chips.map(c => <span key={c}><Check size={15} />{c}</span>)}</div>}
      </div>
      <span className="hcap">{cap}</span>
    </section>
  );
  return (
    <section className={`hero${img ? '' : ' solo'}`}>
      <div className="hx">
        {kicker && <div className="kick2">{kicker}</div>}
        <h1>{h1}</h1>
        {sub && <p>{sub}</p>}
        {btns.length > 0 && <div className="bs">{btns.map(([t, h], i) => <A key={t} pais={pais} h={h} className={`btn ${i ? 's' : 'p'}`}>{h === 'wa' && <MessageCircle size={18} />}{t}</A>)}</div>}
      </div>
      {img && <figure className="hi"><img src={`/img/${img}`} alt="" /><figcaption>Imagen referencial</figcaption></figure>}
    </section>
  );
}
export const Cards = ({ items, cols = 3, bento }) => (
  <div className={`cards${bento ? ` bento n${items.length}` : ''}`} style={{ '--c': cols }}>
    {items.map(([ic, t, d], i) => <div key={t} className="gc">{bento && <i className="bn">{String(i + 1).padStart(2, '0')}</i>}{ic && <span className="ico"><Ico n={ic} /></span>}<b>{t}</b>{d && <span><T v={d} /></span>}{bento && <span className="pt" aria-hidden="true" />}</div>)}
  </div>
);
export const Steps = ({ items }) => <ol className="steps stack">{items.map((t, i) => <li key={t} style={{ '--i': i }}><span>{String(i + 1).padStart(2, '0')}</span><div><small>Paso {i + 1} de {items.length}</small><b>{t}</b></div></li>)}</ol>;
export function Split({ pais, h, p, img, btn, rev, k, children, dark, cap = 'Imagen referencial' }) {
  if (dark) return (
    <section className="split dark" style={{ '--bg': `url(/img/${img})` }}>
      <div className="dx">{k && <div className="kick2">{k}</div>}<h2 className="h2">{h}</h2>{p && <p>{p}</p>}{children}{btn && <A pais={pais} h={btn[1]} className="btn l">{btn[0]}<ArrowRight size={17} /></A>}</div>
      <span className="hcap">{cap}</span>
    </section>
  );
  return (
    <section className={`split${rev ? ' rev' : ''}`}>
      <figure><img src={`/img/${img}`} alt="" loading="lazy" /><figcaption>Imagen referencial</figcaption></figure>
      <div>{k && <div className="kick2">{k}</div>}<h2 className="h2">{h}</h2>{p && <p>{p}</p>}{children}{btn && <A pais={pais} h={btn[1]} className="btn s">{btn[0]}<ArrowRight size={17} /></A>}</div>
    </section>
  );
}
export const Banner = ({ pais, h, p, btn, icon = 'Clock' }) => (
  <section className="banner"><span className="bico"><Ico n={icon} size={26} /></span><div><b>{h}</b><p>{p}</p></div>{btn && <A pais={pais} h={btn[1]} className="btn p">{btn[0]}</A>}</section>
);
export function Faq({ h = 'Preguntas frecuentes', qs }) {
  const ld = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: qs.filter(([, a]) => typeof a === 'string').map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) };
  return (
    <section className="sec"><Head k="Preguntas frecuentes" h={h} />
      <div className="faq">{qs.map(([q, a]) => <details key={q}><summary>{q}</summary><p><T v={a} /></p></details>)}</div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </section>
  );
}
export const Multas = ({ data }) => (
  <table className="specs multas"><thead><tr><th>Incumplimiento</th><th>Rango base</th><th>Fundamento</th></tr></thead>
    <tbody>{data.map(([a, b, c]) => <tr key={b}><td>{a}</td><td><b>{b}</b></td><td>{c}</td></tr>)}</tbody></table>
);
export function Cta({ pais, h, p, k = 'Contacto', btn = 'Enviar', origen, extra, bg = 'h_sectores.webp' }) {
  return (
    <section className="sec" id="contacto"><div className="cta" style={{ '--bg': `url(/img/${bg})` }}>
      <div className="ctx"><div className="kick2">{k}</div><h2 className="h2">{h}</h2><p>{p}</p><a className="wa2" href={COMUN.wa} target="_blank" rel="noopener"><MessageCircle size={18} />O escríbanos por WhatsApp</a></div>
      <Formulario pais={pais} btn={btn} origen={origen} extra={extra} />
    </div></section>
  );
}
export function Formulario({ pais, big }) {
  return (
    <div className={`form boost${big ? ' big' : ''}`}>
      <BoostForm />
      <p className="aviso-priv">Al enviar acepta nuestra <A pais={pais} h="/politica-de-privacidad">política de privacidad</A>.</p>
    </div>
  );
}
export function CatCard({ pais, e }) {
  return (
    <A pais={pais} h={`/equipos/${e.slug}`} className="pc cat">
      <div className="pim"><img src={`/img/${e.img}`} alt={e.nombre} loading="lazy" /><i>Imagen referencial</i></div>
      <b>{e.nombre}</b><span className="cd">{e.corto}</span><span className="btn s sm">Ver y cotizar</span>
    </A>
  );
}
export function SolCard({ pais, s }) {
  return <A pais={pais} h={`/soluciones/${s.slug}`} className="gc solc"><span className="ico"><Ico n={s.icono} /></span><b>{s.nombre}</b><span>{s.corto}</span><span className="lk">Ver solución <ArrowRight size={15} /></span></A>;
}
const logoCli = ([f, n, r]) => { const h = Math.round(Math.min(54, Math.max(26, 74 / Math.sqrt(r)))); return { node: <img src={`/img/clientes/${f}.webp`} alt={n} className="clogo" width={Math.round(h * r)} height={h} style={{ height: h, width: Math.round(h * r) }} />, title: n }; };
export const Clientes = ({ h = 'Empresas que ya miden su agua', k = 'Clientes', p }) => {
  const mitad = Math.ceil(CLIENTES.length / 2);
  return (
    <section className="sec clis"><Head k={k} h={h} p={p} />
      <div className="cloop"><LogoLoop logos={CLIENTES.slice(0, mitad).map(logoCli)} speed={38} gap={56} logoHeight={54} fadeOut fadeOutColor="#E3EAF5" pauseOnHover ariaLabel="Clientes de Smart Hydro" /></div>
      <div className="cloop"><LogoLoop logos={CLIENTES.slice(mitad).map(logoCli)} speed={38} direction="right" gap={56} logoHeight={54} fadeOut fadeOutColor="#E3EAF5" pauseOnHover ariaLabel="Clientes de Smart Hydro" /></div>
    </section>
  );
};
export const ClientesGrid = () => <div className="clgrid">{CLIENTES.map(([f, n, r]) => <span key={f} title={n}><img src={`/img/clientes/${f}.webp`} alt={n} loading="lazy" /></span>)}</div>;
export const Sellos = ({ pais, items }) => <div className="sellos">{items.map(x => <div key={x.t} className="gc sl"><span className="slimg"><img src={`/img/sellos/${x.img}.webp`} alt="" loading="lazy" /></span><b>{x.t}</b>{x.d && <span>{x.d}</span>}</div>)}</div>;
export function Nav({ pais }) {
  const items = [['Soluciones', '/soluciones'], ['Equipos', '/equipos'], ['Sectores', '/sectores'], ['Clientes', '/clientes-y-casos'], ['Nosotros', '/nosotros'], ['Recursos', '/recursos'], ['Contacto', '/contacto']];
  const otro = pais === 'cl' ? 'pe' : 'cl';
  return (
    <header className="nav">
      <A pais={pais} h="/" aria-label="Smart Hydro, inicio"><img src="/logo-color.png" alt="Smart Hydro" width="77" height="40" style={{ height: 40, width: "auto" }} /></A>
      <nav aria-label="Principal">{items.map(([t, h]) => <A key={t} pais={pais} h={h}>{t}</A>)}</nav>
      <div className="r">
        <A pais={otro} h="/" className="sel" title={pais === 'cl' ? 'Ir a Smart Hydro Perú' : 'Ir a Smart Hydro Chile'}>{pais.toUpperCase()}</A>
        <a className="lnk" href={COMUN.ikolu} target="_blank" rel="noopener">Ingresar a IKOLU</a>
        <A pais={pais} h={pais === 'pe' ? '/contacto' : '/diagnostico-de-cumplimiento'} className="btn p sm">{pais === 'pe' ? 'Asesoría en huella hídrica' : 'Diagnóstico gratis'}</A>
      </div>
    </header>
  );
}
export function Dock({ pais }) {
  const it = [[Home, 'Inicio', '/'], [Layers, 'Soluciones', '/soluciones'], [Gauge, 'Equipos', '/equipos'], [BookOpen, 'Recursos', '/recursos']];
  return <nav className="mdock" aria-label="Accesos rápidos">{it.map(([I, t, h]) => <A key={t} pais={pais} h={h} aria-label={t}><I size={21} strokeWidth={1.8} /></A>)}<a href={COMUN.wa} target="_blank" rel="noopener" aria-label="WhatsApp"><MessageCircle size={21} strokeWidth={1.8} color="#1FA855" /></a></nav>;
}
export function Footer({ pais, sols }) {
  return (
    <footer>
      <div className="fc">
        <div><img src="/logo-blanco.png" alt="Smart Hydro" style={{ height: 44, width: 'auto' }} /><p>Telemetría y monitoreo de aguas subterráneas en Chile y Perú.</p><span className="bsello"><img src="/img/sellos/empresa-b.webp" alt="" />Empresa B Certificada</span>
          <div className="redes">{COMUN.redes.map(([n, u]) => <a key={n} href={u} target="_blank" rel="noopener">{n}</a>)}</div></div>
        <div><b>Soluciones</b>{sols.map(s => <A key={s.slug} pais={pais} h={`/soluciones/${s.slug}`}>{s.nombre}</A>)}</div>
        <div><b>Empresa</b><A pais={pais} h="/nosotros">Nosotros</A><A pais={pais} h="/clientes-y-casos">Clientes</A><A pais={pais} h="/sectores">Sectores</A><A pais={pais} h="/recursos">Recursos</A>
          {pais === 'cl' ? <A pais={pais} h="/transparencia">Transparencia</A> : <A pais={pais} h="/libro-de-reclamaciones">Libro de reclamaciones</A>}</div>
        <div><b>Contacto</b><a href={COMUN.wa} target="_blank" rel="noopener">WhatsApp</a><a href={COMUN.telHref}>{COMUN.tel}</a><a href={`mailto:${COMUN.correo}`}>{COMUN.correo}</a>{COMUN.oficinas.map(o => <span key={o.pais}>{o.dir}</span>)}</div>
      </div>
      <div className="legal"><span>© {new Date().getFullYear()} Smart Hydro</span><A pais={pais} h="/politica-de-privacidad">Política de privacidad</A><A pais={pais} h="/terminos">Términos y condiciones</A><A pais={pais === 'cl' ? 'pe' : 'cl'} h="/">{pais === 'cl' ? 'Smart Hydro Perú' : 'Smart Hydro Chile'}</A></div>
    </footer>
  );
}
export const WaFlotante = () => <a className="wa" href={COMUN.wa} target="_blank" rel="noopener"><MessageCircle size={18} />WhatsApp</a>;

// Datos estructurados de la empresa (portada): Organization + LocalBusiness por oficina + WebSite.
export function SchemaEmpresa({ pais }) {
  const url = DOMINIO[pais];
  const org = { '@type': 'Organization', '@id': `${DOMINIO.cl}/#org`, name: 'Smart Hydro', url: DOMINIO.cl, logo: `${DOMINIO.cl}/logo-color.png`, email: COMUN.correo, telephone: COMUN.tel,
    description: 'Empresa B de tecnología para la telemetría y el monitoreo del agua: medición de caudal y nivel, transmisión de datos y la plataforma IKOLU.',
    sameAs: COMUN.redes.map(r => r[1]), areaServed: ['CL', 'PE'], knowsAbout: ['telemetría de agua', 'monitoreo de pozos', 'MEE DGA', 'huella hídrica', 'RILES'] };
  const sedes = [
    { '@type': 'LocalBusiness', '@id': `${DOMINIO.cl}/#chillan`, name: 'Smart Hydro Chile', url: DOMINIO.cl, telephone: COMUN.tel, email: COMUN.correo, image: `${DOMINIO.cl}/og/inicio.jpg`, parentOrganization: { '@id': `${DOMINIO.cl}/#org` },
      address: { '@type': 'PostalAddress', streetAddress: '5 de Abril 148', addressLocality: 'Chillán', addressRegion: 'Ñuble', addressCountry: 'CL' } },
    { '@type': 'LocalBusiness', '@id': `${DOMINIO.pe}/#lima`, name: 'Smart Hydro Perú', legalName: 'SMART HYDRO S.A.C.', url: DOMINIO.pe, telephone: COMUN.tel, email: COMUN.correo, image: `${DOMINIO.pe}/og/inicio.jpg`, parentOrganization: { '@id': `${DOMINIO.cl}/#org` },
      address: { '@type': 'PostalAddress', streetAddress: 'Alfredo Benavides 1944', addressLocality: 'Miraflores', addressRegion: 'Lima', addressCountry: 'PE' } },
  ];
  const web = { '@type': 'WebSite', '@id': `${url}/#web`, name: pais === 'pe' ? 'Smart Hydro Perú' : 'Smart Hydro', url, inLanguage: pais === 'pe' ? 'es-PE' : 'es-CL', publisher: { '@id': `${DOMINIO.cl}/#org` } };
  const ld = { '@context': 'https://schema.org', '@graph': [org, ...(pais === 'pe' ? [sedes[1], sedes[0]] : sedes), web] };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />;
}
export function SchemaServicio({ pais, s, path }) {
  const ld = { '@context': 'https://schema.org', '@type': 'Service', name: s.nombre, serviceType: s.nombre, description: s.desc || s.sub, url: DOMINIO[pais] + path,
    provider: { '@type': 'Organization', '@id': `${DOMINIO.cl}/#org`, name: 'Smart Hydro' }, areaServed: pais === 'pe' ? 'PE' : 'CL' };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />;
}

// Recorrido por pantallas reales de un software (IKOLU), con marco de navegador.
export function Pantallas({ items, k = 'Así se ve', h, nota }) {
  return (
    <section className="sec pantallas"><Head k={k} h={h} />
      <div className="pnt">
        {items.map(([img, t, d], i) => (
          <article key={t} className={`pn${i % 2 ? ' rev' : ''}`}>
            <figure className="marco"><span className="barra"><i /><i /><i /><em>ikolu.smarthydro.app</em></span><img src={`/img/ikolu/${img}`} alt={`IKOLU: ${t}`} loading="lazy" width="1568" height="757" /></figure>
            <div><span className="pnn">{String(i + 1).padStart(2, '0')}</span><h3>{t}</h3><p>{d}</p></div>
          </article>
        ))}
      </div>
      {nota && <p className="nota">{nota}</p>}
    </section>
  );
}
