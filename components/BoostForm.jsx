'use client';
import { useEffect, useRef, useState } from 'react';

// Formulario de contacto de Selva Boost (subcuenta Smart Hydro). Replica embed.js en React para que
// funcione también con la navegación interna de Next (el script oficial solo corre una vez).
// slug por defecto: contacto; el Libro de Reclamaciones usa su propio formulario.
export default function BoostForm({ titulo = 'Formulario de contacto Smart Hydro', slug = 'contacto-web-smart-hydro' }) {
  const SLUG = slug;
  const BASE = `https://api-saas.selvagencia.com/api/v1/public/forms/${SLUG}/view`;
  const ref = useRef(null);
  const [src, setSrc] = useState('');
  useEffect(() => {
    try {
      const u = new URL(BASE), aqui = new URL(window.location.href);
      u.searchParams.set('src_page', aqui.host + aqui.pathname);
      if (document.referrer) { const r = new URL(document.referrer); u.searchParams.set('src_ref', r.host + r.pathname); }
      ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'gclid', 'gbraid', 'wbraid'].forEach(k => {
        const v = aqui.searchParams.get(k); if (v) u.searchParams.set(k, v.slice(0, 120));
      });
      setSrc(u.toString());
    } catch { setSrc(BASE); }
    const onMsg = e => {
      const d = e.data, f = ref.current;
      if (!d || d.slug !== SLUG || !f) return;
      if (d.type === 'selva-form-height') f.style.height = d.height + 'px';
      if (d.type === 'selva-form-submit' && e.source === f.contentWindow) {
        const p = { form_slug: SLUG, page_path: window.location.pathname }, ld = d.lead || {};
        Object.keys(ld).forEach(k => { p['lead_' + k] = String(ld[k]).slice(0, 100); });
        try {
          if (typeof window.gtag === 'function') window.gtag('event', 'generate_lead', p);
          else if (window.dataLayer?.push) window.dataLayer.push({ event: 'generate_lead', ...p });
        } catch {}
      }
    };
    window.addEventListener('message', onMsg);
    return () => window.removeEventListener('message', onMsg);
  }, [SLUG, BASE]);
  return (
    <div className="boost-form" id={`selva-form-${SLUG}`}>
      {src && <iframe ref={ref} src={src} title={titulo} loading="lazy" allowtransparency="true" style={{ width: '100%', border: 'none', height: 200, background: 'transparent', display: 'block' }} />}
    </div>
  );
}
