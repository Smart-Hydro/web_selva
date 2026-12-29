// Contenidos del sitio Smart Hydro (Chile y Perú).
// Fuentes: presentación comercial oficial, brief, mapa del sitio v3 y definiciones de Smart Hydro del 14-dic-2026.
// Lo que todavía no está confirmado va con la marca {pend: '...'} y se muestra resaltado en el ambiente de prueba.

export const PAISES = ['cl', 'pe'];
export const STAGING = process.env.SH_STAGING === '1';

export const COMUN = {
  tel: '+56 9 3958 1688', telHref: 'tel:+56939581688',
  wa: 'https://wa.me/56939581688',
  correo: 'ventas@smarthydro.cl',
  ikolu: 'https://ikolu.smarthydro.app/',
  oficinas: [
    { pais: 'Chile', dir: '5 de Abril 148, Chillán, Chile' },
    { pais: 'Perú', dir: 'Alfredo Benavides 1944, Miraflores, Lima, Perú' },
  ],
  redes: [['Instagram', 'https://www.instagram.com/smarthydrorrss/'], ['Facebook', 'https://www.facebook.com/smarthydrorrss/']],
  sellos: [{ t: 'Empresa B Certificada', img: 'empresa-b', d: 'Certificación de Sistema B por su impacto social y ambiental.' }, { t: 'Apoyo de Corfo', img: 'corfo', d: 'Proyecto «Consolida y Expande» cofinanciado por Corfo.' }, { t: 'Apoyo de ProInnóvate', img: 'proinnovate', d: 'Respaldo del programa peruano de innovación.' }, { t: 'Go Global 2023 · ProChile y Corfo', img: 'prochile', d: 'Programa de internacionalización de ProChile y Corfo.' }],
};

// GA4: propiedad «Smart Hydro (smarthydro.cl y smarthydro.pe)» 570769647, cuenta Selva Agencia. Solo carga en producción.
export const GA4 = 'G-0CXLCBDZM1';
export const DOMINIO = { cl: 'https://smarthydro.cl', pe: 'https://smarthydro.pe' };

// Enlace interno: en el ambiente de prueba Perú vive bajo /pe.
export const L = (pais, path = '/') => (pais === 'pe' && STAGING) ? (path === '/' ? '/pe' : '/pe' + path) : path;

/* ---------------- recorrido de la portada ---------------- */
export const RECORRIDO = {
  cl: {
    caps: [
      { tag: 'Bajo tierra', h: 'Gestión inteligente de aguas subterráneas', p: 'Medimos caudal, nivel y calidad de sus pozos 24/7 y reportamos automáticamente a la DGA y la SMA.', hero: true, rotar: true },
      { tag: 'El pozo', h: 'Del acuífero a la superficie', p: 'Cada litro que sale de su pozo cuenta. Y la DGA exige saber cuántos.', stats: true },
      { tag: 'La medición', h: 'Sin datos, no hay control', p: 'Equipos que miden el agua justo donde sale.', equipos: true },
      { tag: 'Agua superficial y RILES', h: 'También en canales y descargas', p: 'Medimos caudal y nivel en captaciones superficiales, y la calidad de las descargas de RILES con reporte a la SMA.' },
      { tag: 'La señal', h: 'El dato viaja solo', p: 'Un datalogger con energía solar transmite cada medición por red celular o satelital. Nadie tiene que ir a terreno.' },
      { tag: 'La plataforma', h: 'Todo su pozo en IKOLU', p: 'Alertas, reportes e historial de cada pozo, desde el computador o el celular.', cta: ['Conocer IKOLU', '/soluciones/plataforma-ikolu'] },
      { tag: 'El reporte', h: 'Cumplir, sin pensar en ello', p: 'Cada medición llega a la DGA y a la SMA a tiempo, con su respaldo.', sol: true },
      { tag: 'El territorio', h: 'Agua medida en todo Chile', p: 'Sanitarias, agrícolas, industria, energía, pesqueras, constructoras e inmobiliarias.', sectores: true },
    ],
    stats: [[90, '+', 'empresas'], [300, '+', 'sistemas'], [12000, '+', 'l/s monitoreados'], [null, 'Todo Chile', 'cobertura nacional']],
    btn: ['Diagnóstico gratis', '/diagnostico-de-cumplimiento'],
  },
  pe: {
    caps: [
      { tag: 'Bajo tierra', h: 'Datos confiables del agua para operar, cumplir y exportar', p: 'Monitoreo en tiempo real de pozos, caudal y calidad, con trazabilidad para la evaluación de su huella hídrica.', hero: true },
      { tag: 'El pozo tubular', h: 'Del acuífero a la superficie', p: 'Cada litro que sale de su pozo tubular, medido.', stats: true },
      { tag: 'La medición', h: 'Agua medida donde sale', p: 'Caudalímetros, sensores de nivel y de calidad, conectados.', equipos: true },
      { tag: 'Agua superficial y descargas', h: 'También en canales y descargas', p: 'Medimos caudal y nivel en captaciones superficiales, y hacemos monitoreo de calidad del agua en sus descargas.' },
      { tag: 'La señal', h: 'El dato viaja solo', p: 'Un datalogger con energía solar transmite cada medición por red celular o satelital. Nadie tiene que ir a terreno.' },
      { tag: 'La plataforma', h: 'Todo su pozo en IKOLU', p: 'Alertas, reportes e historial de cada pozo, desde el computador o el celular.', cta: ['Conocer IKOLU', '/soluciones/plataforma-ikolu'] },
      { tag: 'La huella hídrica', h: 'Agua que se puede demostrar', p: 'Datos medidos y trazables que respaldan la evaluación de su huella hídrica (ISO 14046) y su participación en el programa de la ANA para el Certificado Azul.', sol: true },
      { tag: 'El territorio', h: 'Listos para el comprador internacional', p: 'Agroexportación, minería, sanitarias e industria.', sectores: true },
    ],
    stats: [[90, '+', 'empresas en Chile'], [300, '+', 'sistemas en Chile'], [12000, '+', 'l/s monitoreados'], [null, 'Lima', 'presencia en Perú']],
    btn: ['Solicitar asesoría en huella hídrica', '/contacto'],
  },
};

/* ---------------- respuestas de Smart Hydro (14-dic) ---------------- */
export const R = {
  r1238: 'Regula la medición y el reporte de aguas subterráneas según el estándar de cada captación. Se complementa con sus modificaciones y las resoluciones regionales.',
  quienes: 'Los titulares y usuarios de captaciones alcanzados por las resoluciones de la DGA. Las exigencias dependen de la ubicación, fuente y estándar de la obra.',
  equipos: 'Según el estándar, requiere medición de caudal, volumen y nivel, además de registro o transmisión. Definimos la instrumentación mediante el diagnóstico de la captación.',
  instal: 'La instalación requiere entre 2 y 3 días por sistema de monitoreo. Coordinamos el cronograma según las condiciones de infraestructura y acceso del sitio.',
  senal: 'Los equipos con memoria local conservan las mediciones y las envían al recuperar la conexión. La plataforma actualiza los registros cuando vuelve la comunicación.',
  cel: 'Sí. IKOLU permite consultar mediciones, históricos y alertas desde el navegador de su celular, según los permisos de su cuenta.',
  flujoVsCaudal: 'En los modelos considerados, ambos registran volumen acumulado. El caudalímetro no mide caudal instantáneo; la plataforma calcula el caudal promedio entre registros. El flujómetro sí lo mide y utiliza una señal analógica para una comunicación más estable.',
  flujoDga: 'Debe cumplir el estándar exigido a la captación, con medición, registro e interfaces compatibles. Seleccionamos el equipo según la exigencia normativa y la instalación.',
  conectar: 'Sí, cuando sus señales o protocolos son compatibles. Revisamos la instrumentación existente para definir su integración y los componentes adicionales necesarios.',
  incluye: 'Ofrecemos suministro de equipos o soluciones con instalación, configuración y puesta en marcha. La cotización especifica los componentes y servicios incluidos.',
  hhQue: 'Es un indicador del agua utilizada directa e indirectamente en una actividad y de su relación con la contaminación del recurso. Permite identificar oportunidades de mejora en la gestión hídrica.',
  hhAzul: 'Es un reconocimiento de la Autoridad Nacional del Agua a participantes de su Programa Huella Hídrica que cumplen compromisos de reducción de huella y de valor compartido en agua.',
  hhIso: 'Es una norma internacional para evaluar y reportar la huella de agua de productos, procesos y organizaciones, con enfoque de ciclo de vida y evaluación de impactos ambientales.',
  hhDatos: 'Se requieren límites y período del estudio, consumos por fuente, producción, descargas y calidad del efluente, además de información de procesos y cadena de suministro según el alcance.',
  hhTiempo: 'Depende del alcance del estudio y de los datos disponibles. El monitoreo, la evaluación de huella y el reconocimiento de la ANA tienen etapas y tiempos distintos.',
  hhCert: 'La huella hídrica evalúa el uso del agua de una actividad. Su verificación o reconocimiento exige un estudio y requisitos específicos; en Perú, la ANA otorga el Certificado Azul mediante su programa. Smart Hydro aporta datos medidos para ese proceso.',
  meeQue: 'Es el Monitoreo de Extracciones Efectivas: un sistema para medir y reportar a la DGA el agua extraída de una captación, según las exigencias que le corresponden.',
  meeNo: 'La DGA puede aplicar multas y exigir la instalación u operación de los sistemas. Para incumplimientos de instalación se contemplan 51 a 100 UTM; desobedecer el nuevo plazo puede elevar la sanción a 101–500 UTM, antes de agravantes.',
  meeCosto: 'La inversión depende de los puntos de medición, el estándar exigido, la conectividad y los equipos existentes. Entregamos una propuesta que distingue equipos, instalación y servicio de plataforma.',
};

export const FAQ_HOME = {
  cl: [['¿Qué exige la Resolución 1.238 de la DGA?', R.r1238], ['¿Cuánto demora la instalación?', R.instal], ['¿Qué pasa si se corta la señal en terreno?', R.senal], ['¿Puedo ver los datos desde el celular?', R.cel]],
  pe: [['¿Qué es la huella hídrica y cómo se certifica?', R.hhCert], ['¿Cuánto demora la instalación?', R.instal], ['¿Qué pasa si se corta la señal en terreno?', R.senal], ['¿Puedo ver los datos desde el celular?', R.cel]],
};

export const MULTAS = [
  ['Entregar información fuera de la forma u oportunidad exigidas', '10 a 50 UTM', 'Art. 173 N° 1 · art. 173 ter, primer grado'],
  ['No instalar o mantener los sistemas exigidos de medición y transmisión', '51 a 100 UTM', 'Art. 173 N° 2 · art. 173 ter, segundo grado'],
  ['Incumplir la resolución que otorga un nuevo plazo para instalar los sistemas', '101 a 500 UTM', 'Art. 173 N° 3 · art. 173 ter, tercer grado'],
];

/* ---------------- soluciones ---------------- */
// icono: nombre de lucide (se resuelve en el componente)
export const SOLUCIONES = {
  cl: [
    {
      slug: 'cumplimiento-mee-dga', nombre: 'Cumplimiento MEE DGA', corto: 'Resolución 1.238 llave en mano', bg: 'h_mee.webp', icono: 'ShieldCheck', img: 'pozo.jpg',
      title: 'Cumplimiento MEE DGA (Res. 1.238) llave en mano | Smart Hydro',
      desc: 'Instalamos, conectamos y reportamos su monitoreo de extracciones efectivas a la DGA. Diagnóstico gratis de su pozo.',
      kicker: 'Resolución DGA 1.238', h1: 'Cumplimiento MEE DGA llave en mano',
      sub: 'Instalamos, conectamos y reportamos su monitoreo de extracciones efectivas a la DGA, sin que tenga que preocuparse.',
      btns: [['Diagnóstico gratis', '/diagnostico-de-cumplimiento'], ['WhatsApp', 'wa']],
      exige: { h: 'Qué exige el MEE', p: 'Un resumen claro de lo que pide la DGA a cada captación.', items: [['Waves', 'Medir caudal y volumen', 'Con un flujómetro en la salida del pozo.'], ['Droplets', 'Medir el nivel', 'Sensor de nivel en el pozo.'], ['Radio', 'Transmitir a la DGA', 'Datos enviados de forma automática.'], ['MapPin', 'Plazos según la región', 'Aplicación regional según el estándar de cada captación.']] },
      aviso: { h: 'Multas y plazos', p: 'El incumplimiento de las obligaciones de medición y reporte puede generar multas y requerimientos de regularización. Los plazos del MEE tienen aplicación regional y dependen del estándar de cada captación: revisamos su ubicación y las resoluciones aplicables para identificar las obligaciones y fechas que corresponden a su obra.', btn: ['Revisar mi pozo', '/diagnostico-de-cumplimiento'] },
      multas: true,
      pasos: ['Diagnóstico del pozo', 'Instalación de equipos', 'Conexión a IKOLU', 'Reporte automático a la DGA'],
      oficial: 'Smart Hydro es centro de control oficial para la resolución exenta DGA N° 1.238.',
      equipos: ['flujometros', 'sensores-de-nivel', 'datalogger'],
      faq: [['¿Qué exige la Resolución 1.238 de la DGA?', R.r1238], ['¿Quiénes deben cumplir con el MEE?', R.quienes], ['¿Qué equipos necesita mi pozo?', R.equipos], ['¿Cuánto demora la instalación?', R.instal], ['¿Qué pasa si se corta la señal en terreno?', R.senal], ['¿Puedo ver los datos desde el celular?', R.cel]],
      guias: ['mee-dga-que-es-y-como-cumplir', 'codigo-de-aguas-que-exige', 'flujometro-o-caudalimetro'],
      cta: { h: '¿Su pozo cumple?', p: 'Lo revisamos sin costo y le decimos qué necesita.', k: 'Diagnóstico gratis', btn: 'Pedir diagnóstico' },
    },
    {
      slug: 'monitoreo-de-riles', nombre: 'Monitoreo de RILES', corto: 'DS 90 y reporte a la SMA', bg: 'h_riles.webp', icono: 'Factory', img: 'canal.jpg',
      title: 'Monitoreo de RILES (DS 90) y reporte a la SMA | Smart Hydro',
      desc: 'Monitoreo en línea de los residuos industriales líquidos y reporte a la Superintendencia del Medio Ambiente con IKOLU.',
      kicker: 'DS 90 · Superintendencia del Medio Ambiente', h1: 'Monitoreo de RILES y reporte a la SMA',
      sub: 'Medimos en línea la calidad y el caudal de sus descargas de residuos industriales líquidos y llevamos los datos a IKOLU, listos para su reporte a la SMA.',
      btns: [['Hablar con un ejecutivo', '/contacto'], ['WhatsApp', 'wa']],
      exige: { h: 'Qué medimos en sus descargas', p: 'La instrumentación se define según la norma de emisión y los parámetros que le exige su resolución.', items: [['FlaskConical', 'Calidad del agua', 'pH, temperatura, oxígeno disuelto y conductividad, entre otros parámetros.'], ['Waves', 'Caudal de la descarga', 'Volumen descargado y su registro continuo.'], ['Radio', 'Registro y transmisión', 'Datalogger con envío automático a IKOLU.'], ['ShieldCheck', 'Respaldo para la SMA', 'Historial trazable de cada medición.']] },
      aviso: { h: 'Centro de control oficial', p: 'Smart Hydro es centro de control oficial para la resolución exenta SMA N° 680.', btn: ['Hablar con un ejecutivo', '/contacto'] },
      pasos: ['Revisión de su resolución', 'Instalación de sensores', 'Conexión a IKOLU', 'Reporte a la SMA'],
      equipos: ['flujometros', 'caudalimetros', 'datalogger'],
      faq: [['¿Qué es el DS 90?', { prop: 'Es la norma de emisión que fija las concentraciones máximas de contaminantes que pueden tener los residuos líquidos que una fuente emisora descarga a aguas marinas y continentales superficiales (D.S. N° 90/2000 MINSEGPRES). Su objetivo es prevenir la contaminación de esos cuerpos de agua.' }], ['¿Qué parámetros deben medirse?', { prop: 'Los que fija la resolución de programa de monitoreo de cada establecimiento, que define los parámetros, la frecuencia y los límites que le aplican según su descarga. Revisamos su resolución para definir qué medir en línea.' }], ['¿A quién se reportan los resultados?', { prop: 'A la Superintendencia del Medio Ambiente (SMA), que fiscaliza el cumplimiento de la norma de emisión.' }], ['¿Qué pasa si se corta la señal en terreno?', R.senal], ['¿Puedo ver los datos desde el celular?', R.cel]],
      guias: ['riles-y-ds-90'],
      cta: { h: 'Hablemos de sus descargas', p: 'Revisamos qué le exige su resolución y le proponemos la solución de medición.', k: 'Contacto', btn: 'Enviar' },
    },
    {
      slug: 'plataforma-ikolu', nombre: 'Plataforma IKOLU', corto: 'Monitoreo 24/7 y alertas', bg: 'ikolu/centro-de-control.webp', video: 'ikolu-hero', icono: 'Activity', img: 'ikolu.jpg',
      title: 'IKOLU: plataforma de telemetría y monitoreo de agua | Smart Hydro',
      desc: 'IKOLU muestra el caudal, el nivel y el consumo de cada punto de captación en tiempo real, con análisis diario, alertas y el respaldo de cada envío a la DGA.',
      kicker: 'Software de monitoreo', h1: 'IKOLU: toda su agua en una sola plataforma',
      sub: 'Caudal, nivel, volumen y consumo de cada pozo, canal o punto de captación en tiempo real, con análisis diario, alertas y el respaldo de cada envío a la DGA.',
      btns: [['Pedir una demostración', '/contacto'], ['Ingresar a IKOLU', 'ikolu']],
      exige: { h: 'Lo que puede hacer en IKOLU', items: [
        ['Globe', 'Centro de Control', 'Todos sus puntos de captación en un mapa y en un modelo 3D, con su estado y el consumo del día.'],
        ['Activity', 'Telemetría en vivo', 'Caudal, nivel, nivel freático y acumulado de cada punto, y la opción de revivir el día completo.'],
        ['BarChart3', 'Análisis inteligente', 'Un resumen automático de cada día: máximos, promedios y desviaciones de caudal y consumo.'],
        ['ShieldCheck', 'Cumplimiento DGA - MEE', 'Consumo frente al límite anual y al caudal autorizado, comprobante de cada envío y exportación.'],
        ['Gauge', 'Diagnóstico', 'La relación entre caudal y nivel para detectar fallas, y la validación contra la plataforma de la DGA.'],
        ['FileText', 'Documentos y ficha QR', 'Sus derechos de agua y documentos oficiales en un lugar, y una ficha con código QR para terreno.'],
        ['Bell', 'Alertas', 'Avisos por correo cuando se cumple una regla: umbrales, desconexión y reconexión.'],
        ['MessageCircle', 'Soporte con seguimiento', 'Tickets de soporte desde la plataforma, con el estado de cada caso.']] },
      pantallas: [
        ['centro-de-control.webp', 'Centro de Control', 'Sus puntos de captación en un modelo 3D o en el mapa: cuántos están conectados, cuánto se consumió hoy, el histórico total y si hay alertas activas.'],
        ['telemetria.webp', 'Telemetría de cada punto', 'El pozo en corte, con el caudal, el nivel, la columna de agua y el acumulado en vivo. La línea de tiempo permite revivir las últimas 24 horas o semanas completas.'],
        ['dga-mee.webp', 'Cumplimiento DGA - MEE', 'Consumo anual frente al límite autorizado, cada registro enviado a la DGA con su comprobante, validación de la sincronización, diagnóstico y código QR.'],
        ['smart-analisis.webp', 'Smart Análisis', 'Acumulado, consumo por hora y por día, caudal y nivel freático en gráficos, con máximos, mínimos y un resumen del período.'],
      ],
      proximo: { h: 'La nueva generación de IKOLU', p: {prop: 'Smart Hydro está desplegando una nueva versión de IKOLU, más rápida y visual, que suma estas funciones.'}, items: [
        ['Activity', 'Análisis de bombeo', 'Distingue arranques de bombeos para conocer el trabajo real de la bomba.'],
        ['Layers', 'Estanques y operaciones', 'Nivel, carga, descarga y balance de estanques en un modelo 3D.'],
        ['Clock', 'Calendario de cumplimiento', 'Cada día del mes en verde si no hubo vacíos de datos, y la proyección del volumen anual.'],
        ['Droplets', 'Aguas superficiales', 'Canales, ríos y lagunas modelados junto a sus pozos.']] },
      pasos: ['Instalamos o integramos sus equipos', 'Los datos llegan a IKOLU', 'Usted consulta y recibe alertas', 'IKOLU reporta a la autoridad'],
      equipos: ['datalogger'],
      faq: [['¿Puedo ver los datos desde el celular?', R.cel], ['¿Se pueden conectar a IKOLU equipos que ya tengo?', R.conectar], ['¿Qué pasa si se corta la señal en terreno?', R.senal]],
      guias: ['que-es-la-telemetria-en-pozos'],
      cta: { h: 'Véalo funcionando', p: 'Le mostramos IKOLU con datos reales en una reunión corta.', k: 'Demostración', btn: 'Pedir demostración' },
    },
    {
      slug: 'huella-hidrica', nombre: 'Huella hídrica', corto: 'Datos medidos para evaluarla', bg: 'h_huella.webp', icono: 'Leaf', img: 'valle2.jpg',
      title: 'Huella hídrica para empresas en Chile | Smart Hydro',
      desc: 'Datos medidos y trazables del uso del agua de su operación para evaluar su huella hídrica.',
      kicker: 'Sostenibilidad', h1: 'Huella hídrica con datos medidos',
      sub: 'Medimos el agua que usa su operación y le entregamos datos trazables que apoyan la evaluación de su huella hídrica.',
      btns: [['Hablar con un ejecutivo', '/contacto'], ['WhatsApp', 'wa']],
      que: true,
      pasos: ['Medición en terreno', 'Datos trazables en IKOLU', 'Apoyo a la evaluación de huella', 'Reportes de sostenibilidad'],
      equipos: ['flujometros', 'estacion-de-monitoreo-superficial'],
      faq: [['¿Qué es la huella hídrica?', R.hhQue], ['¿Qué es la ISO 14046?', R.hhIso], ['¿Qué datos necesito para calcularla?', R.hhDatos]],
      guias: [],
      cta: { h: 'Hablemos de su operación', p: 'Le ayudamos a definir qué medir para evaluar su huella hídrica.', k: 'Contacto', btn: 'Enviar' },
    },
    {
      slug: 'soporte-y-mantenimiento', nombre: 'Soporte y mantenimiento', corto: 'En terreno, con garantía de 1 año', bg: 'h_soporte.webp', icono: 'Wrench', img: 'datalogger.jpg',
      title: 'Soporte y mantenimiento de sistemas de telemetría | Smart Hydro',
      desc: 'Soporte en terreno, tickets, mantenimiento preventivo y correctivo, y garantía de 1 año del equipo desde el montaje.',
      kicker: 'Continuidad', h1: 'Soporte y mantenimiento para que nunca deje de medir',
      sub: 'Soporte en terreno, atención por tickets y mantenimiento preventivo y correctivo, con garantía de 1 año del equipo desde el montaje.',
      btns: [['Hablar con soporte', '/contacto'], ['WhatsApp', 'wa']],
      exige: { h: 'Qué incluye', items: [['MapPin', 'Soporte en terreno', 'Técnicos que visitan su instalación.'], ['FileText', 'Tickets', 'Seguimiento de cada solicitud desde IKOLU.'], ['Wrench', 'Preventivo y correctivo', 'Mantenciones programadas y reparación de fallas.'], ['ShieldCheck', 'Garantía de 1 año', 'Del equipo, desde su montaje.']] },
      pasos: ['Usted abre un ticket', 'Diagnóstico remoto', 'Visita en terreno si se necesita', 'Cierre con registro'],
      equipos: [],
      faq: [['¿Qué pasa si se corta la señal en terreno?', R.senal], ['¿Incluye instalación?', R.incluye]],
      guias: [],
      cta: { h: '¿Necesita soporte?', p: 'Escríbanos y le respondemos a la brevedad.', k: 'Soporte', btn: 'Enviar' },
    },
  ],
  pe: [
    {
      slug: 'huella-hidrica', nombre: 'Huella hídrica', corto: 'Datos para la evaluación ISO 14046', bg: 'h_huella.webp', icono: 'Leaf', img: 'campo.jpg',
      title: 'Huella hídrica y Certificado Azul para empresas | Smart Hydro Perú',
      desc: 'Datos medidos y trazables del uso del agua que apoyan la evaluación de su huella hídrica (ISO 14046) y su participación en el programa de la ANA.',
      kicker: 'ISO 14046 · Certificado Azul', h1: 'Huella hídrica para empresas que exportan',
      sub: 'Medimos el agua que usa su operación y le entregamos datos trazables que apoyan la evaluación de su huella hídrica.',
      btns: [['Solicitar asesoría en huella hídrica', '/contacto'], ['WhatsApp', 'wa']],
      que: true, porque: true,
      pasos: ['Medición en terreno', 'Datos trazables en IKOLU', 'Apoyo a la evaluación de huella', 'Respaldo para el programa de la ANA'],
      aviso: { h: 'Asesoría en huella hídrica', p: 'Le ayudamos a definir qué medir y cómo obtener datos trazables para la evaluación de su huella hídrica. El Certificado Azul es un reconocimiento que otorga la ANA; la medición es el respaldo de datos para ese proceso.', btn: ['Solicitar asesoría', '/contacto'] },
      equipos: ['caudalimetros', 'estacion-de-monitoreo-superficial'],
      faq: [['¿Qué es la huella hídrica?', R.hhQue], ['¿Qué es el Certificado Azul de la ANA?', R.hhAzul], ['¿Qué es la ISO 14046?', R.hhIso], ['¿Qué datos necesito para calcularla?', R.hhDatos], ['¿Cuánto demora el proceso?', R.hhTiempo]],
      guias: ['huella-hidrica-que-es-y-como-se-calcula', 'certificado-azul-ana-requisitos'],
      cta: { h: 'Hablemos de su operación', p: 'Respuesta en menos de 24 horas.', k: 'Contacto', btn: 'Enviar' },
    },
    {
      slug: 'monitoreo-de-pozos', nombre: 'Monitoreo de pozos', corto: 'Caudal, nivel y calidad en tiempo real', bg: 'h_pozos_pe.webp', icono: 'Droplets', img: 'pozo.jpg',
      title: 'Monitoreo de pozos y telemetría de agua | Smart Hydro Perú',
      desc: 'Medición en tiempo real del caudal y el nivel de pozos tubulares y fuentes de agua, con datos en IKOLU.',
      kicker: 'Pozos tubulares y fuentes de agua', h1: 'Monitoreo de pozos y telemetría',
      sub: 'Medición en tiempo real del caudal y el nivel de sus pozos tubulares y fuentes de agua, con todos los datos en IKOLU.',
      btns: [['Hablar con un ejecutivo', '/contacto'], ['WhatsApp', 'wa']],
      exige: { h: 'Qué medimos', items: [['Waves', 'Caudal y volumen', 'Caudalímetros y flujómetros a la salida del pozo.'], ['Droplets', 'Nivel del pozo', 'Sensores de nivel para el pozo tubular.'], ['FlaskConical', 'Calidad del agua', 'Parámetros en línea cuando su operación lo requiere.'], ['Radio', 'Transmisión', 'Datalogger solar con envío a IKOLU.']] },
      pasos: ['Diagnóstico del pozo', 'Instalación de equipos', 'Conexión a IKOLU', 'Reportes y alertas'],
      equipos: ['caudalimetros', 'sensores-de-nivel', 'pozometros'],
      faq: [['¿Cuánto demora la instalación?', R.instal], ['¿Qué pasa si se corta la señal en terreno?', R.senal], ['¿Puedo ver los datos desde el celular?', R.cel]],
      guias: ['pozo-tubular-como-medir-caudal-y-nivel', 'ley-de-recursos-hidricos'],
      cta: { h: 'Hablemos de sus pozos', p: 'Respuesta en menos de 24 horas.', k: 'Contacto', btn: 'Enviar' },
    },
    {
      slug: 'calidad-de-agua-y-descargas', nombre: 'Calidad del agua', corto: 'Monitoreo en sus descargas', bg: 'h_calidad_pe.webp', icono: 'FlaskConical', img: 'canal.jpg',
      title: 'Monitoreo de calidad del agua en sus descargas | Smart Hydro Perú',
      desc: 'Monitoreo en línea de la calidad del agua en sus descargas, con datos trazables en IKOLU.',
      kicker: 'Calidad del agua', h1: 'Monitoreo de calidad del agua en sus descargas',
      sub: 'Medimos en línea la calidad del agua en sus descargas y llevamos cada dato a IKOLU, con historial y alertas.',
      btns: [['Hablar con un ejecutivo', '/contacto'], ['WhatsApp', 'wa']],
      exige: { h: 'Qué medimos', items: [['FlaskConical', 'Parámetros de calidad', 'pH, temperatura, oxígeno disuelto y conductividad, entre otros.'], ['Waves', 'Caudal', 'Volumen descargado y su registro continuo.'], ['Bell', 'Alertas', 'Avisos cuando un parámetro sale de su rango.'], ['FileText', 'Historial', 'Registros trazables para sus reportes.']] },
      pasos: ['Revisión de sus descargas', 'Instalación de sensores', 'Conexión a IKOLU', 'Alertas y reportes'],
      equipos: ['estacion-de-monitoreo-superficial', 'datalogger'],
      faq: [['¿Qué pasa si se corta la señal en terreno?', R.senal], ['¿Puedo ver los datos desde el celular?', R.cel]],
      guias: [],
      cta: { h: 'Hablemos de sus descargas', p: 'Respuesta en menos de 24 horas.', k: 'Contacto', btn: 'Enviar' },
    },
    { ref: 'plataforma-ikolu' },
    { ref: 'soporte-y-mantenimiento' },
  ],
};
// Perú reutiliza IKOLU y Soporte de Chile sin las menciones a la DGA y la SMA.
export function solucionesDe(pais) {
  return SOLUCIONES[pais].map(s => {
    if (!s.ref) return s;
    const b = SOLUCIONES.cl.find(x => x.slug === s.ref);
    const c = JSON.parse(JSON.stringify(b));
    c.title = c.title.replace('| Smart Hydro', '| Smart Hydro Perú');
    c.sub = c.sub.replace(', y el envío automático a la DGA y la SMA', ' y reportes descargables');
    c.desc = c.desc.replace(' y reporte a la DGA y la SMA', ' y reportes');
    if (c.exige) c.exige.items = c.exige.items.filter(i => i[1] !== 'DGA - MEE');
    c.pasos = c.pasos.map(p => p.replace('IKOLU reporta a la autoridad', 'Reportes listos para descargar'));
    c.cta.p = c.cta.p;
    return c;
  });
}

/* ---------------- equipos (al publicar: solo categorías + cotizar) ---------------- */
export const EQUIPOS = {
  cl: [
    { slug: 'flujometros', nombre: 'Flujómetros', icono: 'Waves', img: 'p_flujometro.jpg', bg: 'h_mee.webp', corto: 'Caudal instantáneo y volumen acumulado.', title: 'Flujómetros para pozos y agua | Smart Hydro', h1: 'Flujómetros', sub: 'Miden el caudal instantáneo y el volumen acumulado de pozos, canales y redes, y entregan la señal a IKOLU.', usos: ['Pozos profundos', 'Canales', 'Redes de riego', 'Industria'], faq: [['¿Qué diferencia hay entre flujómetro y caudalímetro?', R.flujoVsCaudal], ['¿Qué flujómetro pide la DGA?', R.flujoDga], ['¿Se pueden conectar a IKOLU equipos que ya tengo?', R.conectar], ['¿Incluye instalación?', R.incluye]] },
    { slug: 'caudalimetros', nombre: 'Caudalímetros', icono: 'Gauge', img: 'e_caudalimetro.webp', bg: 'e_caudalimetro.webp', corto: 'Volumen de agua extraída.', title: 'Caudalímetros para pozos y agua | Smart Hydro', h1: 'Caudalímetros', sub: 'Registran el volumen de agua que pasa por la tubería; IKOLU calcula el caudal entre registros.', usos: ['Pozos', 'Redes de riego', 'Sanitarias', 'Industria'], faq: [['¿Qué diferencia hay entre flujómetro y caudalímetro?', R.flujoVsCaudal], ['¿Se pueden conectar a IKOLU equipos que ya tengo?', R.conectar], ['¿Incluye instalación?', R.incluye]] },
    { slug: 'sensores-de-nivel', nombre: 'Sensores de nivel', icono: 'Droplets', img: 'p_nivel.jpg', bg: 'h_equipos.webp', corto: 'Nivel del pozo o del canal, en línea.', title: 'Sensores de nivel para pozos | Smart Hydro', h1: 'Sensores de nivel para pozos', sub: 'Sensores para medir el nivel de pozos y canales, conectados a IKOLU y al reporte a la DGA.', usos: ['Pozos profundos', 'Canales', 'Estanques de acumulación', 'Embalses'], faq: [['¿Qué equipos necesita mi pozo?', R.equipos], ['¿Incluye instalación?', R.incluye]] },
    { slug: 'datalogger', nombre: 'Datalogger', icono: 'Radio', img: 'p_datalogger.jpg', bg: 'h_soporte.webp', corto: 'Registro y transmisión de cada medición.', title: 'Datalogger para agua y telemetría | Smart Hydro', h1: 'Datalogger', sub: 'El equipo que registra y transmite cada medición: comunicación celular o satelital y energía solar.', usos: ['Pozos aislados', 'Canales', 'Plantas industriales', 'Redes de monitoreo'], faq: [['¿Qué pasa si se corta la señal en terreno?', R.senal], ['¿Se pueden conectar a IKOLU equipos que ya tengo?', R.conectar]] },
    { slug: 'pozometros', nombre: 'Pozómetros', icono: 'Activity', img: 'e_pozometro.webp', bg: 'e_pozometro.webp', corto: 'Medición manual del nivel del pozo.', title: 'Pozómetros para medir el nivel del pozo | Smart Hydro', h1: 'Pozómetros', sub: 'Sondas para medir en terreno el nivel del agua en pozos y piezómetros, y verificar los sensores instalados.', usos: ['Pozos profundos', 'Piezómetros', 'Pruebas de bombeo', 'Verificación de sensores'], faq: [['¿Qué equipos necesita mi pozo?', R.equipos], ['¿Incluye instalación?', R.incluye]] },
    { slug: 'estacion-de-monitoreo-superficial', nombre: 'Estación de monitoreo superficial', icono: 'Layers', img: 'e_estacion.webp', bg: 'e_estacion.webp', corto: 'Nivel y caudal de canales y cauces.', title: 'Estación de monitoreo de aguas superficiales | Smart Hydro', h1: 'Estación de monitoreo superficial', sub: 'Una estación con sensor, datalogger y energía solar para medir canales, ríos y cauces, con los datos en IKOLU.', usos: ['Canales de riego', 'Ríos y esteros', 'Bocatomas', 'Descargas'], faq: [['¿Qué pasa si se corta la señal en terreno?', R.senal], ['¿Incluye instalación?', R.incluye]] },
  ],
};
EQUIPOS.pe = EQUIPOS.cl.map(e => ({ ...e, title: e.title.replace('| Smart Hydro', '| Smart Hydro Perú'), sub: e.sub.replace(' y al reporte a la DGA', ''), faq: e.faq.filter(f => !f[0].includes('DGA')) }));

/* ---------------- sectores ---------------- */
export const SECTORES = {
  cl: [['Building2', 'Sanitarias', 'Medición de captaciones y macromedición en redes, con datos para la operación y el reporte.'], ['Sprout', 'Agrícola', 'Pozos y canales de riego medidos y reportados a la DGA sin ir a terreno.'], ['Factory', 'Industrial', 'Captaciones, consumo de proceso y descargas de RILES con reporte a la SMA.'], ['Zap', 'Energía', 'Agua de proceso y captaciones de centrales, con monitoreo continuo.'], ['Fish', 'Pesqueras', 'Captación y calidad del agua en plantas y centros de cultivo.'], ['HardHat', 'Constructoras e inmobiliarias', 'Pozos de proyectos y obras con medición y reporte desde el inicio.']],
  pe: [['Sprout', 'Agroexportación', 'Pozos tubulares y riego medidos, con datos para la evaluación de su huella hídrica.'], ['Mountain', 'Minería', 'Captaciones, consumo y descargas medidos en línea.'], ['Building2', 'Sanitarias', 'Medición de captaciones y macromedición en redes.'], ['Factory', 'Industria', 'Consumo de proceso y calidad del agua en sus descargas.']],
};

/* ---------------- recursos (blog) ---------------- */
export const ARTICULOS = {
  cl: [
    {
      slug: 'mee-dga-que-es-y-como-cumplir', titulo: 'MEE de la DGA: qué es y cómo cumplir la Resolución 1.238', img: 'reporte.jpg', min: 6,
      desc: 'Qué es el Monitoreo de Extracciones Efectivas, a quién aplica, plazos, multas y cómo cumplir.',
      resp: 'El MEE permite medir las extracciones de agua y reportarlas a la DGA conforme al estándar exigido para cada captación. En Smart Hydro integramos instrumentación, telemetría y plataforma para registrar y gestionar esa información.',
      secciones: [
        ['Qué es el MEE', [R.meeQue, R.r1238]],
        ['A quién aplica', [R.quienes]],
        ['Qué equipos se necesitan', [R.equipos, R.instal]],
        ['Plazos', ['Los plazos del MEE tienen aplicación regional y dependen del estándar de cada captación. No corresponde hablar de una fecha única para todo Chile: el plazo depende de la resolución regional aplicable, del territorio y del estándar de cada obra, y distingue el registro, la instalación y el inicio del reporte.']],
        ['Multas', ['El Código de Aguas distingue infracciones de información, de instalación y el incumplimiento de un nuevo plazo ordenado por la DGA. La sanción se determina mediante el procedimiento correspondiente y según los hechos de cada caso.', 'tabla-multas', 'Además de la multa, la resolución por falta de instalación fija un plazo no prorrogable de uno a seis meses para instalar y operar los sistemas. El pago no sustituye esa obligación.']],
      ],
      faq: [['¿Qué es el MEE?', R.meeQue], ['¿Quiénes deben cumplir?', R.quienes], ['¿Qué pasa si no cumplo?', R.meeNo], ['¿Cuánto cuesta implementarlo?', R.meeCosto]],
      solucion: 'cumplimiento-mee-dga', fuentes: 'DGA, Monitoreo de Extracciones Efectivas; Código de Aguas, artículos 173, 173 bis, 173 ter y 307 bis.',
    },
    {
      slug: 'flujometro-o-caudalimetro', titulo: 'Flujómetro o caudalímetro: tipos y cuál elegir para un pozo', img: 'flujometro.jpg', min: 5, borrador: true,
      desc: 'Diferencias entre flujómetro y caudalímetro, los tipos más usados y qué mirar para elegir el equipo de un pozo.',
      resp: 'Ambos registran el volumen de agua que pasa por la tubería. En los modelos que usamos, el flujómetro además mide el caudal instantáneo y entrega una señal analógica, mientras que con el caudalímetro la plataforma calcula el caudal promedio entre registros. La elección depende del estándar que exige su captación, del diámetro de la tubería y de cómo se transmitirán los datos.',
      secciones: [
        ['La diferencia en simple', [R.flujoVsCaudal]],
        ['Tipos más usados', ['Electromagnéticos: miden con un campo magnético, sin partes móviles, y son habituales en pozos y redes a presión con agua conductiva. Ultrasónicos: miden por el tiempo que tarda una onda de sonido en recorrer el agua; existen modelos que se instalan por fuera de la tubería. Mecánicos o de turbina: cuentan el volumen con una pieza que gira con el paso del agua.']],
        ['Qué mirar para elegir', ['El estándar de medición que exige la DGA a su captación, el diámetro y material de la tubería, el rango de caudal de su pozo, la calidad del agua, el tipo de señal de salida (pulsos, 4-20 mA o protocolo digital) y si el equipo se conectará a un datalogger para transmitir los datos.', R.flujoDga]],
        ['Instalación y conexión a IKOLU', [R.incluye, R.conectar]],
      ],
      faq: [['¿Qué diferencia hay entre flujómetro y caudalímetro?', R.flujoVsCaudal], ['¿Qué flujómetro pide la DGA?', R.flujoDga], ['¿Se pueden conectar a IKOLU equipos que ya tengo?', R.conectar]],
      solucion: 'cumplimiento-mee-dga', fuentes: 'Definiciones de Smart Hydro sobre los equipos que comercializa.',
    },
    {
      slug: 'codigo-de-aguas-que-exige', titulo: 'Código de Aguas: qué exige hoy a los titulares de derechos', img: 'valle.jpg', min: 6, borrador: true,
      desc: 'Los cambios de la reforma de 2022 al Código de Aguas y lo que significan para quienes extraen agua.',
      resp: 'Desde la reforma de 2022 (Ley N° 21.435), el Código de Aguas reconoce el acceso al agua y al saneamiento como un derecho humano, define las aguas como bienes nacionales de uso público y establece que los nuevos derechos de aprovechamiento son temporales. Para quienes extraen agua, la obligación más concreta es medir y reportar a la DGA lo que se extrae, según el estándar que corresponde a cada captación.',
      secciones: [
        ['Qué cambió con la reforma de 2022', ['La Ley N° 21.435, publicada el 6 de abril de 2022, reformó el Código de Aguas. Entre sus ejes están el reconocimiento del acceso al agua y al saneamiento como derecho humano esencial, la priorización del consumo humano y la protección de los ecosistemas.']],
        ['Derechos de aprovechamiento temporales', ['Los derechos de aprovechamiento que se constituyan después de la reforma se otorgan por un plazo, en general de hasta 30 años, que puede prorrogarse según las reglas del Código. Los derechos reconocidos o constituidos antes de la reforma siguen vigentes, con las reglas de transición que establece la ley.']],
        ['La obligación de medir y reportar', ['La DGA puede exigir a los titulares sistemas de medición y transmisión de las extracciones: es el Monitoreo de Extracciones Efectivas (MEE). ' + R.r1238]],
        ['Qué pasa si no se cumple', [R.meeNo]],
      ],
      faq: [['¿Qué es el MEE?', R.meeQue], ['¿Quiénes deben cumplir?', R.quienes], ['¿Qué pasa si no cumplo?', R.meeNo]],
      solucion: 'cumplimiento-mee-dga', fuentes: 'Ley N° 21.435 que reforma el Código de Aguas (BCN); Código de Aguas, arts. 173, 173 bis, 173 ter y 307 bis.',
    },
    {
      slug: 'riles-y-ds-90', titulo: 'RILES y DS 90: qué exige la norma y cómo se monitorea', img: 'canal.jpg', min: 6, borrador: true,
      desc: 'Qué son los RILES, qué regula el DS 90, quién fiscaliza y cómo se puede monitorear una descarga en línea.',
      resp: 'El DS 90 es la norma que fija las concentraciones máximas de contaminantes que pueden tener los residuos líquidos descargados a aguas marinas y continentales superficiales. Cada fuente emisora tiene un programa de monitoreo que define qué parámetros medir y con qué frecuencia, y reporta los resultados a la Superintendencia del Medio Ambiente (SMA).',
      secciones: [
        ['Qué son los RILES', ['Los residuos industriales líquidos (RILES) son las aguas que una actividad productiva descarga después de usarlas en sus procesos. Cuando se descargan a ríos, lagos o al mar, quedan sujetas a la norma de emisión.']],
        ['Qué regula el DS 90', ['El D.S. N° 90/2000 del Ministerio Secretaría General de la Presidencia establece la norma de emisión para la regulación de contaminantes asociados a las descargas de residuos líquidos a aguas marinas y continentales superficiales. Su objetivo es prevenir la contaminación de esos cuerpos de agua. Para descargas a aguas subterráneas rige otra norma, el D.S. N° 46/2002.']],
        ['El programa de monitoreo', ['Cada establecimiento que es fuente emisora tiene una resolución de programa de monitoreo, que fija los parámetros a controlar, la frecuencia de muestreo y los límites que le aplican. Los resultados se informan a la SMA, que fiscaliza el cumplimiento y puede iniciar procedimientos sancionatorios si se superan los límites o no se reportan todos los parámetros.']],
        ['Cómo se monitorea en línea', ['Además de los muestreos que exige el programa, se puede medir en continuo el caudal de la descarga y parámetros como pH, temperatura y conductividad, con sensores conectados a un datalogger que envía los datos a una plataforma. Así se detecta a tiempo cuando un parámetro se sale de su rango.']],
      ],
      faq: [['¿Qué es el DS 90?', 'Es la norma de emisión que fija las concentraciones máximas de contaminantes de los residuos líquidos descargados a aguas marinas y continentales superficiales (D.S. N° 90/2000).'], ['¿Quién fiscaliza?', 'La Superintendencia del Medio Ambiente (SMA).'], ['¿Qué pasa si se corta la señal en terreno?', R.senal]],
      solucion: 'monitoreo-de-riles', fuentes: 'D.S. N° 90/2000 MINSEGPRES (BCN); SMA, Guía RILES 2025; D.S. N° 46/2002.',
    },
    {
      slug: 'que-es-la-telemetria-en-pozos', titulo: 'Qué es la telemetría y cómo se usa en pozos de agua', img: 'datalogger.jpg', min: 4, borrador: true,
      desc: 'Cómo funciona la telemetría de un pozo: del sensor al datalogger, la comunicación y la plataforma.',
      resp: 'La telemetría es la medición a distancia: los sensores del pozo miden caudal, volumen o nivel, un datalogger registra esos datos y los transmite por red celular o satelital a una plataforma, donde se consultan en tiempo real y desde donde se reportan a la autoridad.',
      secciones: [
        ['Los cuatro componentes', ['Sensores en terreno (flujómetro, sensor de nivel o de calidad); un datalogger que registra y transmite; la comunicación, por red celular o satelital; y una plataforma donde se ven los datos, se configuran alertas y se generan reportes.']],
        ['Energía en lugares aislados', ['En pozos sin red eléctrica cercana, el datalogger funciona con un panel solar y batería, de modo que la medición no depende de que alguien vaya a terreno.']],
        ['Qué pasa si se corta la señal', [R.senal]],
        ['Para qué sirve', ['Para cumplir el reporte a la DGA sin pasos manuales, saber cuánto agua se extrae y cuándo, recibir alertas de niveles o caudales fuera de rango y tener un historial trazable de cada punto.', R.cel]],
      ],
      faq: [['¿Qué pasa si se corta la señal en terreno?', R.senal], ['¿Puedo ver los datos desde el celular?', R.cel], ['¿Cuánto demora la instalación?', R.instal]],
      solucion: 'plataforma-ikolu', fuentes: 'Definiciones de Smart Hydro.',
    },
  ],
  pe: [
    {
      slug: 'huella-hidrica-que-es-y-como-se-calcula', titulo: 'Huella hídrica: qué es, tipos y cómo se calcula en una empresa', img: 'valle2.jpg', min: 5, borrador: true,
      desc: 'Qué es la huella hídrica, sus componentes azul, verde y gris, y qué datos necesita una empresa para calcularla.',
      resp: R.hhQue,
      secciones: [
        ['Los tres colores de la huella', ['Azul: el agua de ríos, lagos y acuíferos que se consume. Verde: el agua de lluvia que usan, por ejemplo, los cultivos. Gris: el volumen de agua necesario para asimilar la contaminación que se descarga, hasta cumplir los estándares de calidad.']],
        ['Huella hídrica e ISO 14046', [R.hhIso + ' Mientras la metodología de la Water Footprint Network se centra en los volúmenes azul, verde y gris, la ISO 14046 evalúa además los impactos ambientales asociados al uso del agua.']],
        ['Qué datos se necesitan', [R.hhDatos]],
        ['Por qué medir y no estimar', ['Cuando el consumo por fuente, las descargas y su calidad se miden en continuo, la evaluación descansa en datos trazables y no en supuestos. Smart Hydro aporta esas mediciones y su historial.']],
      ],
      faq: [['¿Qué es la huella hídrica?', R.hhQue], ['¿Qué es la ISO 14046?', R.hhIso], ['¿Qué datos necesito para calcularla?', R.hhDatos]],
      solucion: 'huella-hidrica', fuentes: 'Water Footprint Network; ISO 14046:2014.',
    },
    {
      slug: 'certificado-azul-ana-requisitos', titulo: 'Certificado Azul de la ANA: requisitos y pasos', img: 'reporte.jpg', min: 5, borrador: true,
      desc: 'Qué es el Certificado Azul, cómo funciona el Programa Huella Hídrica de la ANA y qué se necesita para participar.',
      resp: R.hhAzul,
      secciones: [
        ['El Programa Huella Hídrica', ['La Autoridad Nacional del Agua (ANA) conduce el Programa Huella Hídrica, de participación voluntaria, regulado por la Resolución Jefatural N° 023-2020-ANA. Su objetivo es promover la medición y reducción de la huella hídrica y las acciones de valor compartido en las cuencas.']],
        ['Qué se presenta para inscribirse', ['Un reporte de huella hídrica acreditado por una entidad revisora, un proyecto de reducción de huella hídrica (con una duración no menor a un año) y un proyecto de valor compartido en agua. También se exige cumplir las obligaciones como usuario de agua, por ejemplo contar con licencia de uso vigente.']],
        ['Cómo se obtiene el certificado', ['Una vez inscrita, la organización ejecuta sus compromisos; la ANA verifica su cumplimiento y, si se cumplieron, otorga el Certificado Azul. El certificado puede renovarse presentando nuevos proyectos de reducción y de valor compartido.']],
        ['Dónde aportan los datos medidos', ['La medición continua del agua que usa la operación respalda el reporte de huella y permite demostrar la reducción comprometida. La medición por sí sola no equivale a obtener el certificado, que lo otorga la ANA.']],
      ],
      faq: [['¿Qué es el Certificado Azul de la ANA?', R.hhAzul], ['¿Cuánto demora el proceso?', R.hhTiempo], ['¿Qué datos necesito para calcular la huella?', R.hhDatos]],
      solucion: 'huella-hidrica', fuentes: 'ANA, Programa Huella Hídrica; Resolución Jefatural N° 023-2020-ANA y su modificatoria.',
    },
    {
      slug: 'ley-de-recursos-hidricos', titulo: 'Ley de Recursos Hídricos: lo que debe saber una empresa', img: 'campo.jpg', min: 5, borrador: true,
      desc: 'Los puntos de la Ley N° 29338 que más importan a una empresa: derechos de uso, retribución económica y medición.',
      resp: 'La Ley N° 29338, Ley de Recursos Hídricos (2009), regula el uso y la gestión del agua superficial y subterránea en el Perú. Para una empresa, lo central es que necesita un derecho de uso otorgado por la ANA, que paga una retribución económica por el agua que usa y por los vertimientos, y que debe medir y controlar su uso.',
      secciones: [
        ['El agua es patrimonio de la Nación', ['La ley establece que el agua es patrimonio de la Nación y crea el Sistema Nacional de Gestión de los Recursos Hídricos, cuyo ente rector es la Autoridad Nacional del Agua (ANA). Su reglamento se aprobó por el Decreto Supremo N° 001-2010-AG.']],
        ['Derechos de uso de agua', ['Salvo el uso primario, para usar el agua se requiere un derecho otorgado por la ANA: licencia, permiso o autorización de uso (art. 45). La licencia es el derecho habitual para un uso permanente, como el de un pozo de una operación productiva.']],
        ['Retribución económica', ['Todos los usuarios pagan al Estado una retribución económica por el uso del agua (art. 91), y quien vierte agua residual tratada paga además por el vertimiento (art. 92). El valor se calcula, entre otros factores, sobre el volumen anual de agua utilizado.']],
        ['Medición', ['El volumen usado es la base del pago y del control de cada derecho. Por eso medir el caudal y el volumen de cada fuente, con equipos que registren y transmitan los datos, ayuda a sustentar lo que se declara y paga.']],
      ],
      faq: [['¿Qué derechos de uso de agua existen?', 'La licencia, el permiso y la autorización de uso de agua, otorgados por la ANA (art. 45 de la Ley N° 29338).'], ['¿Qué es la retribución económica?', 'Es el pago obligatorio al Estado por el uso del agua (art. 91) y por el vertimiento de agua residual tratada (art. 92).'], ['¿Cuánto demora la instalación de un sistema de medición?', R.instal]],
      solucion: 'monitoreo-de-pozos', fuentes: 'Ley N° 29338, Ley de Recursos Hídricos, y su reglamento (D.S. N° 001-2010-AG).',
    },
    {
      slug: 'pozo-tubular-como-medir-caudal-y-nivel', titulo: 'Pozo tubular: qué es y cómo medir su caudal y nivel', img: 'pozo.jpg', min: 4, borrador: true,
      desc: 'Qué es un pozo tubular y cómo se mide su caudal, volumen y nivel en tiempo real.',
      resp: 'Un pozo tubular es una perforación vertical revestida con una tubería por la que se extrae agua subterránea con una bomba. Su caudal y volumen se miden con un caudalímetro o flujómetro en la descarga, y su nivel con un sensor instalado dentro del pozo; con un datalogger, esos datos se transmiten a una plataforma.',
      secciones: [
        ['Qué es un pozo tubular', ['Es una perforación de pequeño diámetro y gran profundidad, revestida con tubería, desde la que una bomba sumergible eleva el agua del acuífero. Es la forma habitual de captar agua subterránea en la agroindustria, la minería y las sanitarias.']],
        ['Cómo medir el caudal y el volumen', ['Con un caudalímetro o flujómetro instalado en la tubería de descarga, que registra el volumen acumulado y, según el equipo, el caudal instantáneo. ' + R.flujoVsCaudal]],
        ['Cómo medir el nivel', ['Con un sensor de nivel dentro del pozo, que permite seguir el nivel del agua en reposo y durante el bombeo, y detectar descensos que afecten la operación.']],
        ['Del pozo a la plataforma', ['Un datalogger con energía solar registra las mediciones y las envía por red celular o satelital a IKOLU, donde se consultan en tiempo real, con alertas e historial. ' + R.senal]],
      ],
      faq: [['¿Cuánto demora la instalación?', R.instal], ['¿Qué pasa si se corta la señal en terreno?', R.senal], ['¿Puedo ver los datos desde el celular?', R.cel]],
      solucion: 'monitoreo-de-pozos', fuentes: 'Definiciones de Smart Hydro.',
    },
  ],
};
export const PROXIMAS = {
  cl: ['Derechos de aprovechamiento: consuntivos, no consuntivos y su obligación de medir', 'Qué es un datalogger y cómo elegirlo para caudal y nivel', 'Pozos profundos: cómo medir caudal y nivel'],
  pe: ['ECA para agua: qué son y cómo se cumplen', 'ISO 14046 explicada para agroexportadores', 'Licencia de uso de agua subterránea: cómo se obtiene'],
};


/* ---------------- clientes (portafolio 2026, autorizados por Smart Hydro el 17-dic-2026) ---------------- */
export const CLIENTES = [
  ['transelec', 'Transelec', 4.44], ['arauco', 'Arauco', 6.10], ['cbb', 'Cbb', 2.19], ['indura', 'Indura', 6.50], ['iansa', 'Empresas Iansa', 2.75], ['valle-verde', 'Valle Verde', 1.45], ['colbun', 'Colbún', 2.71], ['nueva-energia', 'Nueva Energía', 2.52], ['fpc', 'FPC Papeles', 3.92], ['masonite', 'Masonite', 1.00], ['camanchaca', 'Camanchaca', 3.80], ['embonor', 'Coca-Cola Embonor', 6.90], ['agrisol', 'Agrisol', 2.41], ['comasa', 'Comasa', 3.94], ['central-yungay', 'Central Yungay', 3.25], ['polykarpo', 'Polykarpo', 4.62], ['blumar', 'Blumar', 2.05], ['gasco', 'Gasco', 3.91], ['pf', 'PF', 1.43], ['fiordo-austral', 'Fiordo Austral', 2.77], ['unifrutti', 'Unifrutti', 0.74], ['agrotop', 'Agrotop', 3.12], ['enex', 'Enex', 3.19], ['promasa', 'Promasa', 1.70], ['cpp', 'CPP Coipsa', 2.21], ['nuevosur', 'Nuevosur', 3.72], ['prysmian', 'Prysmian', 4.22], ['ccu', 'CCU', 2.70], ['jce', 'JCE', 1.04], ['essbio', 'Essbio', 2.85], ['unipapel', 'Unipapel', 5.98], ['sedapal', 'Sedapal', 2.54], ['aguas-andinas', 'Aguas Andinas', 3.79], ['huevos-coliumo', 'Huevos Coliumo', 2.95], ['mds', 'MDS Casinos', 2.24],
];

/* ---------------- nosotros ---------------- */
export const FOTO = n => n.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/ /g, '-');
export const EQUIPO = [
  ['Diego Mardones', 'Gerente general y cofundador'], ['Raymundo Anavalón', 'Gerente de tecnología y cofundador'], ['Carlos Yevenes', 'Gerente de operaciones'],
  ['Sebastián Retamales', 'Líder de telemetría y automatización'], ['Felipe Barraza', 'Líder de software'], ['Christian Fernández', 'Ingeniero de ventas'], ['Lucas Anavalón', 'Ingeniero de ventas'],
];

export const TRANSPARENCIA = [
  ['Memorias e informes de empresa', [
    ['Administradores y directorio', '/docs/Administradores-y-Directorio.pdf'],
    ['Balance 2023', '/docs/BCE-8C-2023_Firm.pdf'],
    ['Balance 2024', '/docs/BCE_8C_122024_SH_Firm.pdf'],
    ['Memoria anual 2025', '/docs/Memoria_Anual_SmartHydro_2025.pdf'],
    ['Recursos recibidos 2025', '/docs/Recursos-recibidos.pdf'],
  ]],
  ['Convenios', [['Convenio proyecto 24CYE2-267124 «Consolida y Expande»', '/docs/CONVENIO-PROYECTO-24CYE2-267124.pdf']]],
];
