import { Crumbs } from '../../../components/ui';
import { meta } from '../../../lib/meta';
export async function generateMetadata({ params }) { const { pais } = await params; return meta(pais, '/terminos', 'Términos y condiciones | Smart Hydro', 'Términos y condiciones de uso del sitio de Smart Hydro.'); }
const S = pais => [
  ['1. Aceptación', 'Al navegar por este sitio usted acepta estos términos y condiciones. Si no está de acuerdo con ellos, le pedimos no utilizar el sitio.'],
  ['2. Información del sitio', 'Los contenidos de este sitio tienen fines informativos y comerciales. Las guías y explicaciones normativas son referenciales y no reemplazan la asesoría profesional ni la revisión de la normativa y las resoluciones que aplican a cada caso. Las imágenes son referenciales.'],
  ['3. Cotizaciones y contratación', 'Las solicitudes enviadas por formulario o WhatsApp no constituyen una oferta ni una contratación. Las condiciones de cada servicio o equipo se establecen en la cotización y el contrato que se acuerden con Smart Hydro.'],
  ['4. Propiedad intelectual', 'Los textos, marcas, logotipos, imágenes, diseños y software de este sitio pertenecen a Smart Hydro o a sus licenciantes. No pueden reproducirse ni utilizarse sin autorización previa y por escrito.'],
  ['5. Plataforma IKOLU', 'El acceso a la plataforma IKOLU se rige por las condiciones del servicio contratado y por los permisos de cada cuenta.'],
  ['6. Enlaces a sitios de terceros', 'Este sitio puede incluir enlaces a sitios de terceros. Smart Hydro no es responsable de sus contenidos ni de sus políticas.'],
  ['7. Responsabilidad', 'Smart Hydro procura que la información del sitio sea correcta y esté actualizada, pero no garantiza que esté libre de errores u omisiones ni que el sitio funcione sin interrupciones.'],
  ['8. Datos personales', 'El tratamiento de los datos que usted comparte se rige por nuestra política de privacidad.'],
  ['9. Ley aplicable', pais === 'pe' ? 'Estos términos se rigen por las leyes de la República del Perú.' : 'Estos términos se rigen por las leyes de la República de Chile.'],
  ['10. Contacto', 'Para consultas sobre estos términos, escríbanos a ventas@smarthydro.cl.'],
];
export default async function P({ params }) {
  const { pais } = await params;
  return (<main className="pg"><Crumbs pais={pais} path={[['Inicio', '/'], 'Términos y condiciones']} />
    <div className="legaltxt"><div className="kick2">Legal</div><h1>Términos y condiciones</h1>
      <p><span className="pend">Propuesta de Selva para revisión de Smart Hydro y de su asesoría legal.</span></p>
      {S(pais).map(([h, t]) => <section key={h}><h2>{h}</h2><p>{t}</p></section>)}</div></main>);
}
