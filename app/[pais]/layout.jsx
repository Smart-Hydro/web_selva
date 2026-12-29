import '../globals.css';
import '../../components/rb/ShinyText.css';
import '../../components/rb/RotatingText.css';
import '../../components/rb/LogoLoop.css';
import { notFound } from 'next/navigation';
import { Nav, Footer, Dock, WaFlotante } from '../../components/ui';
import RevealInit from '../../components/RevealInit';
import Script from 'next/script';
import { PAISES, STAGING, solucionesDe, DOMINIO, GA4 } from '../../content/sitio';
export const dynamicParams = false;
export function generateStaticParams() { return PAISES.map(pais => ({ pais })); }
export async function generateMetadata({ params }) {
  const { pais } = await params;
  return {
    metadataBase: new URL(DOMINIO[pais] || DOMINIO.cl),
    title: 'Smart Hydro', description: 'Telemetría y monitoreo de aguas subterráneas en Chile y Perú.',
    robots: STAGING ? { index: false, follow: false } : undefined,
    icons: { icon: '/favicon.png' },
  };
}
export const viewport = { themeColor: '#E7EEF8', width: 'device-width', initialScale: 1 };
// Layout raíz por país: el atributo lang del documento queda es-CL o es-PE.
export default async function PaisLayout({ children, params }) {
  const { pais } = await params;
  if (!PAISES.includes(pais)) notFound();
  return (
    <html lang={pais === 'pe' ? 'es-PE' : 'es-CL'}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" /><link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Lato:wght@400;700;900&family=Roboto:wght@400;500;700&display=swap" rel="stylesheet" />
      </head>
      <body>
        <Nav pais={pais} />
        {children}
        <Footer pais={pais} sols={solucionesDe(pais)} />
        <Dock pais={pais} /><WaFlotante /><RevealInit />
        {!STAGING && <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA4}`} strategy="afterInteractive" />
          <Script id="ga4" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA4}',{linker:{domains:['smarthydro.cl','smarthydro.pe']},pais:'${pais}'});`}</Script>
        </>}
        {STAGING && <div className="stg">Sitio de prueba · {pais === 'pe' ? 'Perú' : 'Chile'} · Selva</div>}
      </body>
    </html>
  );
}
