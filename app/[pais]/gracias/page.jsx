import { Hero } from '../../../components/ui';
export const metadata = { title: 'Gracias | Smart Hydro', robots: { index: false } };
export default async function P({ params }) {
  const { pais } = await params;
  return (<main className="pg"><Hero pais={pais} kicker="Mensaje recibido" h1="Gracias, ya recibimos sus datos" sub="Un ejecutivo de Smart Hydro le responderá en menos de 24 horas hábiles. Si prefiere, escríbanos ahora por WhatsApp." btns={[['Escribir por WhatsApp', 'wa'], ['Volver al inicio', '/']]} /></main>);
}
