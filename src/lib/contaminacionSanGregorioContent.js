export const CONTAM_IMAGES = {
  crossSection: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/a7f1068f3_generated_image.png',
  gauge: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/57826c23c_generated_image.png',
  chlorine: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/0554af6cc_generated_image.png',
  cyanuricAcid: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/69583fa28_generated_image.png',
  map: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/0b9d0ce52_generated_image.png',
  dashboard: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/6379628dd_generated_image.png',
  microbiology: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/61ee48d39_generated_image.png',
  fieldTeam: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/b909c5913_generated_image.png',
};

export const INFOGRAFIAS = [
  { url: CONTAM_IMAGES.crossSection, title: 'Mezcla de fuentes de agua', desc: 'Incremento del nivel del canal de 40 a 70+ cm tras la lluvia del 2 de septiembre.' },
  { url: CONTAM_IMAGES.gauge, title: 'Escala saturada', desc: 'Bromo y cloro alcanzaron el límite superior de lectura del dispositivo.' },
  { url: CONTAM_IMAGES.chlorine, title: 'Cloro y bromo', desc: 'Resultados colorimétricos en el límite máximo de la tira reactiva.' },
  { url: CONTAM_IMAGES.cyanuricAcid, title: 'Ácido cianúrico', desc: 'Detectado en al menos 3 canales — hallazgo particularmente relevante.' },
  { url: CONTAM_IMAGES.map, title: 'Zona de muestreo', desc: 'Corredor de 3 km: Canal Nacional al bordo de la Laguna de San Gregorio.' },
  { url: CONTAM_IMAGES.dashboard, title: 'Parámetros solicitados', desc: 'Metales, nutrientes y plaguicidas pendientes de análisis oficial.' },
  { url: CONTAM_IMAGES.microbiology, title: 'Microbiología', desc: 'E. coli, coliformes, enterococos, salmonella y parásitos por confirmar.' },
  { url: CONTAM_IMAGES.fieldTeam, title: 'Muestreo exploratorio', desc: '50 tiras multiparámetro analizadas por CIMA A.C. en campo.' },
];

export const PARAMETROS = [
  { name: 'Bromo', value: 20, max: 20, unit: 'mg/L', note: 'límite superior de la escala' },
  { name: 'Cloro libre', value: 10, max: 10, unit: 'mg/L', note: 'límite superior de la escala' },
  { name: 'Cloro total', value: 10, max: 10, unit: 'mg/L', note: 'límite superior de la escala' },
  { name: 'Ácido cianúrico', value: 300, max: 300, unit: 'mg/L', note: 'detectado en al menos 3 canales', partial: true },
];

export const FUENTES_POSIBLES = [
  { title: 'Aguas residuales domésticas', items: ['Detergentes', 'Desinfectantes', 'Materia orgánica', 'Microorganismos'] },
  { title: 'Aguas tratadas', items: ['Parte del mantenimiento del sistema lacustre', 'Requiere diferenciarse por análisis'] },
  { title: 'Escorrentía agrícola', items: ['Fertilizantes', 'Herbicidas e insecticidas', 'Fungicidas', 'Sedimentos'] },
  { title: 'Sedimentos removidos', items: ['Turbulencia por el incremento >70 cm', 'Liberación de contaminantes acumulados'] },
];

export const PARAJES_AFECTADOS = ['La Espejera', 'Tlamelaqui / Tlamelaca', 'Zacapa', 'Axoyopan'];

export const ANALISIS_SOLICITADO = [
  { title: 'Desinfectantes', items: ['Cloro libre', 'Cloro total', 'Cloro combinado', 'Bromuro', 'Bromato', 'Ácido cianúrico'] },
  { title: 'Microbiología', items: ['E. coli', 'Coliformes', 'Enterococos', 'Salmonella', 'Parásitos'] },
  { title: 'Nutrientes', items: ['Nitratos', 'Nitritos', 'Amonio', 'Fosfatos'] },
  { title: 'Metales', items: ['Plomo', 'Cadmio', 'Arsénico', 'Mercurio', 'Cromo', 'Níquel', 'Cobre', 'Zinc'] },
  { title: 'Plaguicidas', items: ['Análisis multiresiduo por técnicas instrumentales'] },
  { title: 'Parámetros generales', items: ['pH', 'Conductividad', 'Turbidez', 'Sólidos suspendidos', 'DBO', 'DQO', 'Oxígeno disuelto'] },
];

export const REPORT_TEXT = {
  fecha: '3 de septiembre de 2026',
  asunto: 'Aviso preventivo sobre resultados preliminares de calidad del agua en los canales de la zona chinampera de San Gregorio Atlapulco y solicitud de muestreo sanitario y ambiental urgente.',
  autoridades: ['SEDEMA', 'DGCORENADR', 'SEGIAGUA', 'Alcaldía Xochimilco', 'AGEPSA', 'PAOT', 'CONAGUA'],
  contexto: 'Posterior a un episodio de precipitación considerable registrado en la zona el día 2 de septiembre, se observó un incremento extraordinario del nivel de los canales, estimado de 40 a más de 70 centímetros.\n\nEste incremento resulta relevante debido a las características hidrológicas de la zona chinampera y a la posible interacción entre diferentes fuentes de agua: agua proveniente de los canales, escurrimientos pluviales, aguas residuales domésticas, posibles descargas irregulares, agua tratada, escorrentías agrícolas, fertilizantes, plaguicidas, productos de limpieza y desinfección, y contaminantes acumulados en sedimentos.',
  area: 'El muestreo exploratorio realizado por CIMA A.C. comprendió un corredor aproximado de 3 kilómetros, desde el Canal Nacional hacia el bordo próximo a la Laguna de San Gregorio Atlapulco, considerando particularmente los sectores agrícolas y cuerpos de agua asociados a los parajes La Espejera, Tlamelaqui/Tlamelaca, Zacapa y Axoyopan, así como sectores conectados hidráulicamente dentro del sistema chinampero.',
  metodologia: 'Como primera aproximación se utilizaron tiras reactivas multiparámetro de lectura colorimétrica que evalúan pH, alcalinidad, carbonatos, dureza, ácido cianúrico, cobre, mercurio, cloro total, cloro libre, bromo, nitritos, nitratos, hierro, cromo, plomo y fluoruro.\n\nEsta evaluación debe considerarse un tamizaje preliminar de campo, realizado sobre 50 tiras reactivas. Las tiras no sustituyen un análisis de laboratorio; CIMA no presenta estos resultados como una caracterización química definitiva, sino como evidencia inicial suficiente para solicitar una evaluación oficial.',
  hallazgo: 'La detección de ácido cianúrico en uno de los canales merece especial atención. El ácido cianúrico está asociado al uso de determinados productos de cloración estabilizada. La Organización Mundial de la Salud establece para ácido cianúrico un valor guía de 40 mg/L en agua de consumo humano — esto no significa que dicho límite sea directamente aplicable al agua de los canales, pero proporciona una referencia sanitaria para comprender la importancia de determinar cuantitativamente su concentración.\n\nCIMA no atribuye en este momento el origen a una persona, vivienda, establecimiento o autoridad determinada.',
  conclusion: 'Los resultados obtenidos por CIMA A.C. no pretenden sustituir un análisis científico de laboratorio, pero constituyen un indicador preliminar suficientemente relevante para solicitar la intervención inmediata de las autoridades competentes.\n\nEl objetivo de CIMA no es señalar anticipadamente a una fuente o responsable, sino generar evidencia y solicitar que las autoridades determinen científicamente el origen, concentración, distribución y posible riesgo de los parámetros detectados.\n\nSolicitamos respetuosamente que se realice un muestreo oficial y urgente de la zona, se establezca una línea base de calidad del agua y se determine si existe riesgo para los cultivos, el ecosistema y la población.',
  firma: 'Gerard Ikbal Traverse',
  cargo: 'Presidente, CIMA A.C.',
};

export const SEMARNAT_URL = 'https://www.profepa.gob.mx/innovaportal/v/9199/1/mx/12_que_puedes_denunciar.html';