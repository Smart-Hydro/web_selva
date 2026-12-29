import { NextResponse } from 'next/server';
import { appendFile, mkdir } from 'node:fs/promises';
// Recibe los formularios. Por ahora guarda cada contacto en /data/leads.jsonl (volumen del contenedor).
// En producción se conecta al CRM y avisa a ventas@smarthydro.cl.
export async function POST(req) {
  const f = await req.formData();
  const pais = f.get('pais') === 'pe' ? 'pe' : 'cl';
  const host = req.headers.get('host') || '';
  const base = (host.endsWith('smarthydro.cl') || host.endsWith('smarthydro.pe')) ? '' : (pais === 'pe' ? '/pe' : '');
  if (!f.get('sitio_web')) {
    const d = Object.fromEntries([...f.entries()].filter(([k]) => k !== 'sitio_web'));
    d.fecha = new Date().toISOString(); d.ip = req.headers.get('x-forwarded-for') || ''; d.host = host;
    try { await mkdir('/data', { recursive: true }); await appendFile('/data/leads.jsonl', JSON.stringify(d) + '\n'); } catch (e) { console.error('lead', e); }
  }
  const proto = req.headers.get('x-forwarded-proto') || 'https';
  return NextResponse.redirect(`${proto}://${host}${base}/gracias`, 303);
}
