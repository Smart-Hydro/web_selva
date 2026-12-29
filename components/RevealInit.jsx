'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

// Efectos de las páginas internas, inspirados en React Bits (reactbits.dev):
// aparición con desenfoque, Split Text en títulos, Scroll Reveal en párrafos clave, Scroll Stack en los pasos,
// Spotlight + Border Glow / Magic Bento en tarjetas, Tilted + Glare en equipos y Chroma Grid en el equipo.
// Sin JS el contenido se ve completo: las clases js-rv / js-fx las pone este script.
const partir = (el, cls) => {
  if (el.dataset.fx) return; el.dataset.fx = '1';
  const txt = el.textContent; el.setAttribute('aria-label', txt);
  el.innerHTML = txt.split(/(\s+)/).map(w => (/^\s+$/.test(w) ? w : `<span class="${cls}" aria-hidden="true"><span>${w.replace(/</g, '&lt;')}</span></span>`)).join('');
};

export default function RevealInit() {
  const path = usePathname();
  useEffect(() => {
    const quieto = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const mouse = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const root = document.documentElement;
    const limpiar = [];

    if (!quieto) {
      root.classList.add('js-rv', 'js-fx');
      // Split Text: títulos palabra por palabra
      document.querySelectorAll('.pg .h2, .pg .hero h1').forEach(h => partir(h, 'sw'));
      document.querySelectorAll('.pg .h2, .pg .hero h1').forEach(h => h.querySelectorAll('.sw > span').forEach((s, i) => s.style.setProperty('--i', i)));
      // Scroll Reveal: párrafos clave se iluminan palabra por palabra
      const lectura = [...document.querySelectorAll('.pg .head p, .pg .split.dark p')];
      lectura.forEach(p => partir(p, 'rw'));
      // Aparición con desenfoque
      const els = document.querySelectorAll('.pg .sec, .pg .pn, .pg .split, .pg .banner, .pg .cifras, .pg .cards > *, .pg .pgrid > *, .pg .equipo > *, .pg .sellos > *, .pg .clgrid > *, .pg .h2, .pg .hero h1');
      const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
      els.forEach((el, i) => { if (!el.classList.contains('in')) { el.style.setProperty('--d', `${(i % 4) * 80}ms`); io.observe(el); } });
      limpiar.push(() => io.disconnect());

      // Scroll Reveal + Scroll Stack en un solo bucle de scroll
      const pilas = [...document.querySelectorAll('.pg .steps.stack li')];
      let raf = 0;
      const tick = () => {
        raf = 0; const vh = innerHeight;
        lectura.forEach(p => {
          const r = p.getBoundingClientRect(); const ws = p.querySelectorAll('.rw');
          const prog = Math.min(1, Math.max(0, (vh * 0.92 - r.top) / (vh * 0.55)));
          const n = Math.round(prog * ws.length);
          ws.forEach((w, i) => w.classList.toggle('on', i < n));
        });
        pilas.forEach((li, i) => {
          const sig = pilas[i + 1]; if (!sig) return;
          const a = li.getBoundingClientRect(), b = sig.getBoundingClientRect();
          const t = Math.min(1, Math.max(0, 1 - (b.top - a.top) / (a.height)));
          li.style.setProperty('--s', (1 - t * 0.06).toFixed(3)); li.style.setProperty('--o', (1 - t * 0.35).toFixed(3));
        });
      };
      const onScroll = () => { if (!raf) raf = requestAnimationFrame(tick); };
      addEventListener('scroll', onScroll, { passive: true }); tick();
      limpiar.push(() => removeEventListener('scroll', onScroll));
    }

    if (mouse && !quieto) {
      // Spotlight + Border Glow (y foco global de Magic Bento): cada tarjeta recibe la posición del cursor
      const grupos = document.querySelectorAll('.pg .cards, .pg .pgrid, .pg .sellos, .pg .equipo, .pg .side, .pg .clgrid');
      const onMove = e => {
        const g = e.currentTarget, gr = g.getBoundingClientRect();
        g.style.setProperty('--gx', `${e.clientX - gr.left}px`); g.style.setProperty('--gy', `${e.clientY - gr.top}px`);
        g.querySelectorAll(':scope > *').forEach(c => {
          const r = c.getBoundingClientRect();
          c.style.setProperty('--mx', `${e.clientX - r.left}px`); c.style.setProperty('--my', `${e.clientY - r.top}px`);
          const dx = Math.max(r.left - e.clientX, 0, e.clientX - r.right), dy = Math.max(r.top - e.clientY, 0, e.clientY - r.bottom);
          c.style.setProperty('--near', Math.max(0, 1 - Math.hypot(dx, dy) / 260).toFixed(2));
        });
      };
      const onLeave = e => { const g = e.currentTarget; g.style.setProperty('--gx', '-9999px'); g.querySelectorAll(':scope > *').forEach(c => c.style.setProperty('--near', 0)); };
      grupos.forEach(g => { g.addEventListener('pointermove', onMove); g.addEventListener('pointerleave', onLeave); });
      limpiar.push(() => grupos.forEach(g => { g.removeEventListener('pointermove', onMove); g.removeEventListener('pointerleave', onLeave); }));
      // Tilted Card + Glare en fichas de equipos
      const fichas = document.querySelectorAll('.pg .pc.cat');
      const tMove = e => { const c = e.currentTarget, r = c.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5; c.style.setProperty('--rx', `${(-y * 10).toFixed(2)}deg`); c.style.setProperty('--ry', `${(x * 12).toFixed(2)}deg`); c.style.setProperty('--gl', `${((x + 0.5) * 100).toFixed(1)}%`); };
      const tLeave = e => { const c = e.currentTarget; c.style.setProperty('--rx', '0deg'); c.style.setProperty('--ry', '0deg'); };
      fichas.forEach(c => { c.addEventListener('pointermove', tMove); c.addEventListener('pointerleave', tLeave); });
      limpiar.push(() => fichas.forEach(c => { c.removeEventListener('pointermove', tMove); c.removeEventListener('pointerleave', tLeave); }));
      root.classList.add('js-hover');
    }
    return () => limpiar.forEach(f => f());
  }, [path]);
  return null;
}
