// Observatorio público de Smart Hydro: cifras y mapa en vivo desde la API de IKOLU.
// Se consulta en el servidor cada 10 minutos (ISR); el navegador nunca llama a la API.
const API = 'https://api.smarthydro.app/api/ik/observatory/public/';
const CHILE = 'M160.1 100.7L168.1 133.8L183.0 130.5L185.5 136.5L178.4 161.4L156.0 173.2L156.6 213.2L152.3 221.0L158.5 230.4L144.0 245.3L130.5 267.8L123.2 289.6L125.1 312.9L112.4 337.6L121.9 379.0L127.2 383.4L127.2 405.4L115.4 428.9L115.9 448.9L100.4 464.6L100.4 486.6L106.7 510.1L94.4 518.8L88.9 540.2L84.0 564.8L87.5 594.0L79.2 598.9L84.0 626.6L93.3 635.7L86.5 645.8L96.1 650.6L98.3 659.6L89.3 664.2L91.5 678.3L84.0 710.0L73.1 730.5L75.5 742.7L69.0 757.9L53.2 768.4L55.0 793.9L62.2 802.6L75.9 801.0L75.5 819.0L84.0 833.0L133.8 836.2L152.8 840.0L134.5 839.8L124.6 845.7L106.0 854.4L102.7 876.8L94.0 877.4L70.8 869.6L47.3 852.8L47.3 852.8L21.7 839.1L15.2 823.9L21.1 809.8L10.7 793.9L8.1 753.0L16.8 729.9L38.5 711.3L7.3 704.3L26.9 683.1L33.9 643.3L56.8 651.7L67.5 602.0L53.7 595.6L47.3 625.6L34.3 622.2L40.8 587.9L47.8 543.4L57.2 527.0L51.3 503.6L49.6 476.6L58.3 475.8L70.9 437.0L85.1 398.6L93.8 362.9L89.1 326.9L95.2 307.1L92.8 277.5L104.8 248.2L108.5 201.7L115.1 151.9L121.6 98.2L120.0 59.0L115.8 25.2L126.3 19.0L131.9 6.7L141.9 23.0L144.7 40.4L155.5 50.5L149.0 73.7L160.1 100.7Z';
const LAT0 = -17.3, LON0 = -76.0, K = 24, C = 0.85717, W = 202, H = 653;
const xy = (lon, lat) => [(lon - LON0) * K * C, (LAT0 - lat) * K];

async function datos() {
  try {
    const r = await fetch(API, { next: { revalidate: 600 }, signal: AbortSignal.timeout(6000) });
    if (!r.ok) return null;
    return await r.json();
  } catch { return null; }
}

const hora = iso => { try { return new Date(iso).toLocaleTimeString('es-CL', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'America/Santiago' }); } catch { return ''; } };
const n = v => new Intl.NumberFormat('es-CL').format(v);

export default async function Observatorio({ k = 'Observatorio en vivo', h = 'Lo que IKOLU está midiendo ahora' }) {
  const d = await datos();
  if (!d?.points?.length) return null;
  const s = d.stats || {};
  const env = s.sending || {};
  const pts = d.points.filter(p => typeof p.lat === 'number' && typeof p.lon === 'number' && p.lat < -17 && p.lat > -44.5);
  return (
    <section className="sec obs">
      <div className="obs-in">
        <div className="obs-tx">
          <div className="kick2"><span className="vivo" />{k}</div>
          <h2>{h}</h2>
          <p className="lead">Datos reales del observatorio público de Smart Hydro: puntos de captación con código DGA que hoy transmiten con IKOLU. Se actualiza solo a medida que se suman puntos y clientes.</p>
          <div className="obs-n">
            <div><b>{n(s.total ?? pts.length)}</b><span>puntos con código DGA monitoreados</span></div>
            <div><b>{n(env.sent ?? 0)}<small> / {n(s.total ?? pts.length)}</small></b><span>envíos a la DGA al día en la última sincronización</span></div>
            <div><b>{hora(s.next_send) || '—'}</b><span>próximo envío a la DGA (hora de Chile)</span></div>
          </div>
          <p className="obs-pie">Última sincronización {hora(s.last_send)} · <a href="https://observatorio.smarthydro.app/" target="_blank" rel="noopener">Ver el observatorio público</a></p>
        </div>
        <figure className="obs-mapa" aria-label={`Mapa de Chile con ${pts.length} puntos monitoreados por IKOLU`}>
          <svg viewBox={`-10 -10 ${W + 20} ${H + 20}`} role="img">
            <path d={CHILE} className="obs-pais" />
            {pts.map(p => { const [x, y] = xy(p.lon, p.lat); return <circle key={p.id} cx={x.toFixed(1)} cy={y.toFixed(1)} r="3.2" className="obs-pt" />; })}
          </svg>
          <figcaption>{pts.length} puntos entre Arica y Los Lagos · fuente: API pública de IKOLU</figcaption>
        </figure>
      </div>
    </section>
  );
}
