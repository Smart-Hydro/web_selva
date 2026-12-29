import { Crumbs } from '../../../components/ui';
import { meta } from '../../../lib/meta';
export async function generateMetadata({ params }) { const { pais } = await params; return meta(pais, '/politica-de-privacidad', 'Política de privacidad | Smart Hydro', 'Cómo Smart Hydro protege la información que comparte en este sitio.'); }
const PE = [
  ['1. Responsable del tratamiento', 'El titular del banco de datos personales es SMART HYDRO S.A.C., con RUC N° 20614074681 y domicilio en Jr. Fernando Castrat 463, Urb. Chama, Santiago de Surco, Lima. Tratamos sus datos conforme a la Ley N° 29733, Ley de Protección de Datos Personales, y su reglamento.'],
  ['2. Datos que recopilamos', 'Los que usted comparte en nuestros formularios y canales de contacto: nombre, empresa, correo electrónico, teléfono y el contenido de su consulta. También usamos cookies para analizar el uso del sitio y apoyar nuestras campañas.'],
  ['3. Finalidad', 'Usamos sus datos para responder su solicitud, enviarle la información o cotización que pidió y hacer seguimiento comercial de su consulta. Si nos autoriza, también para enviarle información sobre nuestros servicios.'],
  ['4. Consentimiento', 'Al enviar un formulario y marcar la casilla de aceptación, usted otorga su consentimiento libre, previo, expreso e informado para el tratamiento de sus datos con estas finalidades.'],
  ['5. Transferencias', 'No vendemos sus datos. Podemos compartirlos con proveedores que nos prestan servicios tecnológicos (por ejemplo, alojamiento o CRM), que los tratan por nuestra cuenta y con medidas de seguridad. Algunos de ellos pueden estar fuera del Perú.'],
  ['6. Conservación', 'Conservamos sus datos mientras sean necesarios para las finalidades descritas o hasta que usted solicite su eliminación.'],
  ['7. Sus derechos', 'Usted puede ejercer sus derechos de acceso, rectificación, cancelación y oposición escribiendo a ventas@smarthydro.cl. Si considera que no fueron atendidos, puede acudir a la Autoridad Nacional de Protección de Datos Personales.'],
  ['8. Seguridad', 'Aplicamos medidas técnicas y organizativas para proteger sus datos contra el acceso no autorizado, la pérdida o la alteración.'],
  ['9. Cambios', 'Podemos modificar esta política. Los cambios se publicarán en esta página.'],
];
const S = [
  ['1. Introducción', 'En Smart Hydro respetamos profundamente su privacidad y nos comprometemos a protegerla. Esta política describe nuestras prácticas en la recopilación, uso y tratamiento de la información que comparte al interactuar con nuestro sitio a través de los canales de contacto disponibles.'],
  ['2. Información que recopilamos', 'Información proporcionada directamente: la que decide compartir en nuestros formularios de contacto y chat, como su nombre, correo electrónico, empresa y número de teléfono. Cookies y tecnologías similares: para analizar y mejorar la experiencia en el sitio, obtener estadísticas de tráfico y apoyar nuestras campañas de publicidad.'],
  ['3. Uso de la información', 'Utilizamos su información exclusivamente para responder su solicitud de contacto. Las cookies nos permiten entender cómo se usa el sitio y mejorar nuestras estrategias de marketing.'],
  ['4. Compartir información', 'Smart Hydro se compromete a no vender ni compartir su información con terceros.'],
  ['5. Uso de cookies', 'Usamos cookies para mejorar y personalizar su experiencia, analizar la navegación y detectar actividades fraudulentas. Puede gestionar sus preferencias de cookies en la configuración de su navegador.'],
  ['6. Sus derechos', 'Puede solicitar en cualquier momento el acceso, la corrección o la eliminación de su información personal, así como oponerse a su tratamiento, escribiendo a ventas@smarthydro.cl.'],
  ['7. Seguridad de la información', 'Adoptamos medidas de seguridad adecuadas para proteger su información contra el acceso no autorizado, la modificación, la divulgación o la eliminación.'],
  ['8. Cambios en esta política', 'Podemos modificar esta política en cualquier momento. Los cambios se publicarán en esta página.'],
];
export default async function P({ params }) {
  const { pais } = await params;
  return (<main className="pg"><Crumbs pais={pais} path={[['Inicio', '/'], 'Política de privacidad']} />
    <div className="legaltxt"><div className="kick2">Legal</div><h1>Política de privacidad</h1>
      {pais === 'pe' && <p><span className="pend">Propuesta de Selva para Perú, por validar con la asesoría legal de Smart Hydro.</span></p>}
      {(pais === 'pe' ? PE : S).map(([h, t]) => <section key={h}><h2>{h}</h2><p>{t}</p></section>)}</div></main>);
}
