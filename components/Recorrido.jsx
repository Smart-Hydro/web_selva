'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { Droplet } from 'lucide-react';
import BlurText from './rb/BlurText';
import ShinyText from './rb/ShinyText';
import RotatingText from './rb/RotatingText';
import CountUp from './rb/CountUp';
import Magnet from './rb/Magnet';
import { Ico } from './ui';

const sstep = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const FR = { n: 301, keys: [0, 22, 50, 100, 150, 200, 250, 300], d: '/f6/d', v: '/f6/v' };
const PROG = { v: 0, n: 8 };
const Lk = ({ h, children, ...r }) => h && h.startsWith('http') ? <a href={h} target="_blank" rel="noopener" {...r}>{children}</a> : <Link href={h || '#'} {...r}>{children}</Link>;

function useJourney(ref, n) {
  const [st, setSt] = useState({ activo: 0, fuera: false });
  useEffect(() => {
    let tick = false;
    const on = () => {
      const el = ref.current; if (!el) return;
      const r = el.getBoundingClientRect(), total = el.offsetHeight - innerHeight;
      PROG.v = Math.min(n - 0.001, Math.max(0, (-r.top / total) * n));
      if (tick) return; tick = true;
      requestAnimationFrame(() => {
        tick = false;
        const activo = Math.min(n - 1, Math.floor(PROG.v + 0.12)), fuera = PROG.v >= n - 0.05;
        setSt(s => (s.activo === activo && s.fuera === fuera ? s : { activo, fuera }));
      });
    };
    on(); addEventListener('scroll', on, { passive: true }); addEventListener('resize', on);
    return () => { removeEventListener('scroll', on); removeEventListener('resize', on); };
  }, [ref, n]);
  return st;
}

// Video cuadro a cuadro sincronizado con el scroll. Si un cuadro no ha llegado, fundido entre escenas clave (sin saltos).
function FrameCanvas({ lpsRef, max }) {
  const cv = useRef(null);
  useEffect(() => {
    const mobile = matchMedia('(max-width: 820px)').matches;
    const N = FR.n, K = FR.keys, base = mobile ? FR.v : FR.d, n = K.length;
    const con = navigator.connection || {};
    let liviano = !!(con.saveData || /(^|-)2g|3g/.test(con.effectiveType || ''));
    const imgs = new Array(N), pedido = new Uint8Array(N);
    let target = 0, cur = 0, alive = true;
    const src = k => `${base}/f_${String(k + 1).padStart(4, '0')}.webp`;
    const siguiente = () => {
      const t = target, kp = K.filter(k => !pedido[k]).sort((a, b) => Math.abs(a - t) - Math.abs(b - t));
      if (kp.length) return kp[0];
      if (liviano) return -1;
      const r = Math.round(t);
      for (let d = 0; d < N; d++) { if (r + d < N && !pedido[r + d]) return r + d; if (r - d >= 0 && !pedido[r - d]) return r - d; }
      return -1;
    };
    const cargar = () => {
      if (!alive) return;
      const k = siguiente(); if (k < 0) return;
      pedido[k] = 1; const im = new Image(); im.src = src(k);
      (im.decode ? im.decode() : Promise.resolve()).then(() => { imgs[k] = im; }).catch(() => { pedido[k] = 0; }).finally(() => setTimeout(cargar, 0));
    };
    for (let i = 0; i < 6; i++) cargar();
    const chequeo = setTimeout(() => { if (K.some(k => !imgs[k])) liviano = true; }, 6000);
    const c = cv.current, x = c.getContext('2d', { alpha: false });
    if (c.parentElement) c.parentElement.style.backgroundImage = `url(${src(K[0])})`;
    let lastW = 0, lastH = 0, raf, lastL = -1, lastSig = '';
    const pintar = (im, alpha) => {
      const W = c.width, H = c.height, vert = im.height > im.width;
      const s = vert ? Math.max(W / im.width, (H * 0.93) / im.height) : Math.max(W / im.width, H / im.height), w = im.width * s, h = im.height * s;
      x.globalAlpha = alpha; x.drawImage(im, (W - w) / 2, vert ? 0 : (H - h) / 2, w, h); x.globalAlpha = 1;
    };
    const draw = () => {
      const p = PROG.v, i = Math.floor(p), f = p - i;
      const j = Math.min(n - 1, i), j2 = Math.min(n - 1, i + 1);
      target = Math.min(N - 1, K[j] + (K[j2] - K[j]) * sstep(0.35, 1, f));
      cur += (target - cur) * 0.18; if (Math.abs(target - cur) < 0.05) cur = target;
      const dpr = Math.min(devicePixelRatio, mobile ? 1.5 : 1), W = Math.round(c.clientWidth * dpr), H = Math.round(c.clientHeight * dpr);
      if (W !== lastW || H !== lastH) { c.width = W; c.height = H; lastW = W; lastH = H; lastSig = ''; }
      const idx = Math.round(cur);
      let sig, plan;
      if (imgs[idx]) { sig = 'f' + idx; plan = [[imgs[idx], 1]]; }
      else {
        let a = -1, b = -1;
        for (let q = 0; q < K.length; q++) if (K[q] <= idx) { a = K[q]; b = K[Math.min(K.length - 1, q + 1)]; }
        if (!imgs[a]) a = -1; if (!imgs[b]) b = -1;
        if (a < 0 && b < 0) plan = null;
        else if (a < 0 || b < 0 || a === b) { const k = a < 0 ? b : a; sig = 'k' + k; plan = [[imgs[k], 1]]; }
        else { const m = Math.round(sstep(0, 1, (cur - a) / (b - a)) * 40) / 40; sig = `x${a}-${b}-${m}`; plan = [[imgs[a], 1], [imgs[b], m]]; }
      }
      if (plan && sig !== lastSig) {
        if (plan[0][0].height > plan[0][0].width) { x.fillStyle = '#E7EEF8'; x.fillRect(0, 0, W, H); }
        for (const [im, al] of plan) if (al > 0) pintar(im, al);
        lastSig = sig; if (!c.classList.contains('ok')) c.classList.add('ok');
      }
      const l = Math.round(max * sstep(0.6, n - 0.6, p));
      if (l !== lastL && lpsRef.current) { lpsRef.current.textContent = l.toLocaleString('es-CL'); lastL = l; }
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => { alive = false; clearTimeout(chequeo); cancelAnimationFrame(raf); };
  }, [lpsRef, max]);
  return <canvas ref={cv} className="frames" aria-hidden="true" />;
}

function Capitulo({ c, k, activo, d }) {
  return (
    <section className={`cap${activo ? ' on' : ''}`} data-k={k}>
      <div className="card">
        <ShinyText text={`${String(k + 1).padStart(2, '0')} · ${c.tag}`} className="kick" color="#203562" shineColor="#7FA0D8" speed={3} />
        {c.hero ? <h1><BlurText text={c.h} animateBy="words" delay={90} className="bt" /></h1>
          : <h2 className="h2">{activo ? <BlurText key={k} text={c.h} animateBy="words" delay={70} className="bt" /> : c.h}</h2>}
        {c.rotar ? <p>Medimos <RotatingText texts={['caudal', 'nivel', 'calidad']} mainClassName="rot" rotationInterval={1800} staggerDuration={0.02} /> de sus pozos 24/7 y reportamos automáticamente a la DGA y la SMA.</p> : <p>{c.p}</p>}
        {c.hero && <div className="bs"><Magnet padding={60} magnetStrength={4}><Lk className="btn p" h={d.btn[1]}>{d.btn[0]}</Lk></Magnet><Lk className="btn s" h={d.wa}>Hablar por WhatsApp</Lk></div>}
        {c.hero && <div className="cue">Siga el recorrido del agua <span>↓</span></div>}
        {c.stats && <div className="stats">{d.stats.map(([n, s, l]) => <div key={l}><b>{n === null ? s : <>{activo ? <CountUp to={n} separator="." duration={1.6} /> : 0}{s}</>}</b><span>{l}</span></div>)}</div>}
        {c.equipos && <div className="chips">{d.equipos.map(([ic, t, h]) => <Lk key={t} className="chip" h={h}><Ico n={ic} size={16} />{t}</Lk>)}</div>}
        {c.cta && <div className="bs"><Lk className="btn s" h={c.ctaHref}>{c.cta[0]}</Lk></div>}
        {c.sol && <div className="mini">{d.sols.map(([ic, t, s, h]) => <Lk key={t} h={h}><Ico n={ic} size={18} /><span><b>{t}</b>{s}</span></Lk>)}</div>}
        {c.sectores && <div className="chips">{d.sectores.map(([ic, t, h]) => <Lk key={t} className="chip" h={h}><Ico n={ic} size={16} />{t}</Lk>)}</div>}
      </div>
    </section>
  );
}

export default function Recorrido({ d }) {
  const viaje = useRef(null), lpsRef = useRef(null);
  const { activo, fuera } = useJourney(viaje, d.caps.length);
  useEffect(() => { document.body.classList.toggle('en-recorrido', !fuera); return () => document.body.classList.remove('en-recorrido'); }, [fuera]);
  return (
    <>
      <div className={`stage${fuera ? ' off' : ''}`}><FrameCanvas lpsRef={lpsRef} max={12000} /><div className="veil" /></div>
      <div className={`progress${fuera ? ' off' : ''}`} aria-hidden="true">{d.caps.map((c, k) => <i key={k} className={k <= activo ? 'on' : ''} />)}</div>
      <main ref={viaje} id="recorrido">{d.caps.map((c, k) => <Capitulo key={k} c={c} k={k} activo={k === activo} d={d} />)}</main>
      <div className={`lps${fuera ? ' off' : ''}`}><Droplet size={16} color="#2D6FA0" /><b ref={lpsRef}>0</b><span>l/s monitoreados</span></div>
    </>
  );
}
