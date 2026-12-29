'use client';
import CountUp from './rb/CountUp';
// Cifras de la empresa con conteo animado. items: [valor numérico | null, prefijo, sufijo, título, detalle]
export default function Stats({ items, bg }) {
  return (
    <section className="cifras" style={bg ? { '--bg': `url(/img/${bg})` } : undefined}>
      <div className="stx">
        {items.map(([n, pre, suf, t, d]) => (
          <div key={t} className="st">
            {n != null && pre && <span className="pre">{pre.trim()}</span>}<b className="num">{n != null ? <><CountUp to={n} separator="." duration={2} />{suf}</> : t}</b>
            <span className="lab">{n != null ? t : ''}</span>
            <span className="det">{d}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
