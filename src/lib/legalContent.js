const B = 'https://base44.app/api/apps/6a0001949163ade945a0c48b/files/mp/public/6a0001949163ade945a0c48b/';

export const FOLIO = '0920121';
export const FECHA = '12 de noviembre de 2026';
export const FECHA_EN = 'November 12, 2026';
export const VIDEO_URL = 'https://base44.app/api/apps/6a0001949163ade945a0c48b/files/mp/public/6a0001949163ade945a0c48b/cd8afa0d5_Embarcadero.mp4';

export const VIDEO_CAPTION = {
  es: 'Embarcadero turístico instalado sobre el borde del canal en el predio denunciado, Antiguo Canal de Cuemanco, Xochimilco. Grabación vertical de campo: se observan las embarcaciones atracadas, el relleno del borde de agua y la operación comercial dentro del Área Natural Protegida.',
  en: 'Tourist pier built on the canal edge of the reported property, Antiguo Canal de Cuemanco, Xochimilco. Vertical field recording: moored boats, the filled water edge and commercial operation inside the Protected Natural Area.',
};
export const SITE = 'https://axolotfinder.org';

export const TITULAR = {
  es: 'Denuncia por destrucción de una chinampa para un estacionamiento y embarcadero turístico',
  en: 'Complaint over the destruction of a chinampa for a parking lot and a tourist pier',
};

export const IMG = {
  s2014: B + '0fc83842d_01_satelital_2014-01.jpg',
  s2019: B + '2ff13fac8_02_satelital_2019-03.jpg',
  s2020: B + 'ee1dfc503_03_satelital_2020-04.jpg',
  s2022: B + '047d112dd_04_satelital_2022-12.jpg',
  s2023: B + '89adc0ed5_05_satelital_2023-01.jpg',
  s2024: B + 'dd766289e_06_satelital_2024-03.jpg',
  s2025: B + 'ade0312d1_07_satelital_2025-03.jpg',
  s2026: B + 'cb605d9bc_08_satelital_2026-01.jpg',
  borde: B + '50af87a76_09_comparativo_borde_canal_2019-2026.jpg',
  porton: B + '457666e68_14_porton_acceso_letreros.jpg',
  embarcaciones2025: B + 'bd4cf6cf7_15_acercamiento_embarcaciones_2025.jpg',
  atraques2026: B + '6b7a52af2_16_acercamiento_atraques_2026.jpg',
  infoMapa: 'https://base44.app/api/apps/6a0001949163ade945a0c48b/files/mp/public/6a0001949163ade945a0c48b/5255430e7_10am-1.png',
  infoSecuencia: 'https://base44.app/api/apps/6a0001949163ade945a0c48b/files/mp/public/6a0001949163ade945a0c48b/9471bb2f2_20am-2.png',
  infoOperacion: 'https://base44.app/api/apps/6a0001949163ade945a0c48b/files/mp/public/6a0001949163ade945a0c48b/790eb87ee_41am-3.png',
};

// Infografías del expediente: una sola fuente para el banner del Observatorio y la página legal
export const INFOGRAFIAS = [
  {
    id: 'mapa',
    url: IMG.infoMapa,
    title: { es: 'Cuemanco: el embarcadero bajo investigación', en: 'Cuemanco: the pier under investigation' },
    caption: {
      es: 'Vista satelital del área intervenida: estacionamiento, presunto embarcadero y área de chinampa transformada sobre el Antiguo Canal de Cuemanco.',
      en: 'Satellite view of the intervened area: parking lot, alleged pier and transformed chinampa area on the Antiguo Canal de Cuemanco.',
    },
    credits: {
      es: 'Recreación periodística basada en imágenes satelitales y evidencia aportada. Ubicación y responsabilidades sujetas a verificación oficial.',
      en: 'Journalistic recreation based on satellite images and submitted evidence. Location and liabilities subject to official verification.',
    },
  },
  {
    id: 'secuencia',
    url: IMG.infoSecuencia,
    title: { es: 'Así cambió la zona: 2014–2026', en: 'How the area changed: 2014–2026' },
    caption: {
      es: 'Secuencia satelital de la transformación observada: de superficie de cultivo a estacionamiento y embarcadero.',
      en: 'Satellite sequence of the observed transformation: from farmland to parking lot and pier.',
    },
    credits: {
      es: 'Comparativo periodístico elaborado con base en evidencia visual aportada; las fechas y causas específicas deben corroborarse mediante peritajes y expedientes oficiales.',
      en: 'Journalistic comparison based on submitted visual evidence; specific dates and causes must be corroborated through expert review and official case files.',
    },
  },
  {
    id: 'operacion',
    url: IMG.infoOperacion,
    title: { es: 'Cómo opera el punto denunciado', en: 'How the reported site operates' },
    caption: {
      es: 'Estacionamiento, acceso al canal y salida de embarcaciones: el recorrido completo, de la llegada de vehículos al embarque en trajineras.',
      en: 'Parking, canal access and boat departures: the whole route, from arriving by car to boarding the boats.',
    },
    credits: {
      es: 'Visualización explicativa para fines periodísticos; la participación de cada empresa y la legalidad de las obras deben determinarse mediante investigación oficial.',
      en: 'Explanatory visualization for journalistic purposes; each company’s involvement and the legality of the works must be determined through official investigation.',
    },
  },
];

export const EMPRESAS_SENALADAS = [
  'Arca Tierra', 'Akali CDMX', 'Hecho en Xochimilco', 'Las Palmas de Don Rubén',
  'El Buen Campo', 'Fuego Vivo', 'Kawil', 'Asadero Roket',
];

// Cifras del expediente para el bloque de datos del encabezado
export const CIFRAS = [
  { valor: '2014–2026', es: 'Serie satelital del predio', en: 'Satellite series of the plot' },
  { valor: '>20 m', es: 'Franja ribereña intervenida (preliminar)', en: 'Shoreline strip intervened (preliminary)' },
  { valor: '5 marcas', es: 'Operando en un solo acceso', en: 'Operating from a single gate' },
  { valor: '2,522 ha', es: 'Superficie del ANP', en: 'Protected Area surface' },
];

// Qué es una chinampa: el dato que ordena toda la denuncia
export const CHINAMPA = {
  es: 'Una chinampa no es un lote vacío esperando inversión: es infraestructura agroecológica construida durante siglos, donde el suelo, el agua, la vegetación y el trabajo humano forman un solo sistema. Cuando se rellena, se nivela y se pavimenta, no “se desarrolla”: se destruye.',
  en: 'A chinampa is not an empty lot waiting for investment: it is an agroecological infrastructure built over centuries, where soil, water, vegetation and human labor form a single system. When it is filled, leveled and paved, it is not “developed”: it is destroyed.',
};

// Hechos tal como se narran en el escrito de denuncia (numerados para seguimiento)
export const HECHOS = [
  {
    es: 'El predio es una chinampa ribereña en el borde del Antiguo Canal de Cuemanco, dentro del ANP «Ejidos de Xochimilco y San Gregorio Atlapulco», del Sitio Ramsar 1363 y de la zona de patrimonio mundial. Las imágenes de 2014 a 2022 muestran superficie abierta de cultivo y una franja continua de arbolado y vegetación ribereña.',
    en: 'The plot is a riverside chinampa on the edge of the Antiguo Canal de Cuemanco, inside the “Ejidos de Xochimilco and San Gregorio Atlapulco” Protected Area, Ramsar Site 1363 and the World Heritage zone. The 2014 to 2022 images show open farmland and a continuous strip of trees and riparian vegetation.',
  },
  {
    es: 'En enero de 2023 se observa suelo removido en el centro del predio; en marzo de 2024, el retiro de la masa forestal y la superficie nivelada. La chinampa deja de ser superficie de cultivo y pierde su función ecológica e hidráulica.',
    en: 'In January 2023 soil was removed in the middle of the plot; by March 2024 the tree mass was gone and the surface leveled. The chinampa stops being farmland and loses its ecological and hydrological function.',
  },
  {
    es: 'En marzo de 2025 la superficie aparece ocupada por decenas de vehículos: el predio opera como estacionamiento. En 2026 se observa subdivisión e intervención topográfica del terreno.',
    en: 'In March 2025 the surface is occupied by dozens of vehicles: the plot operates as a parking lot. In 2026 the land shows subdivision and topographic work.',
  },
  {
    es: 'Donde había vegetación ribereña, 2025 y 2026 muestran el borde del canal despejado y estructuras de atraque. La franja intervenida supera preliminarmente los 20 metros lineales; la medida debe verificarse con levantamiento oficial.',
    en: 'Where riparian vegetation stood, 2025 and 2026 show a cleared canal edge and mooring structures. The intervened strip preliminarily exceeds 20 linear meters; the measurement must be verified with an official survey.',
  },
  {
    es: 'En el acceso operan varias marcas de recorridos, alimentos, bebidas y eventos. El conjunto funciona como un solo sistema: llegada en vehículo, estacionamiento, traslado al borde del canal, embarque y retorno.',
    en: 'At the gate, several brands offer tours, food, drinks and events. The whole works as one system: arrival by car, parking, transfer to the canal edge, boarding and return.',
  },
  {
    es: 'La denuncia pide evaluar el conjunto —terreno, estacionamiento, embarcadero, restaurante y eventos— como un solo proyecto, por sus impactos acumulativos, y ordenar la restauración del suelo, la vegetación ribereña y el borde del canal.',
    en: 'The complaint asks that the whole — plot, parking lot, pier, restaurant and events — be assessed as one project because of its cumulative impacts, and that the soil, riparian vegetation and canal edge be restored.',
  },
  {
    es: 'De este mismo acceso zarpan embarcaciones que no acreditan autorización: no exhiben inscripción en padrón, permiso de SEDEMA (Reglas 73 y 74), revisión de seguridad ni identificación del operador. Son las trajineras piratas del punto. El padrón y las actas de inspección que se solicitan a la autoridad (Anexo III, puntos 09 y 11) permitirán establecer cuántas de las embarcaciones que operan aquí están registradas y cuántas trabajan al margen de toda autorización.',
    en: 'Boats leave from this same access point without proving authorization: no register entry, no SEDEMA permit (Rules 73 and 74), no safety review and no operator identification. These are the point’s pirate boats. The register and inspection records requested from the authority (Annex III, items 09 and 11) will establish how many of the vessels operating here are registered and how many work outside any authorization.',
  },
];

// Normas que la denuncia invoca como marco de análisis (la calificación es de la autoridad)
export const NORMAS = [
  { es: 'LGEEPA arts. 28 y 189–204 — impacto ambiental y denuncia popular', en: 'LGEEPA arts. 28 and 189–204 — environmental impact and popular complaint' },
  { es: 'Programa de Manejo del ANP (2018) — zonificación, Reglas 39, 99 y 108', en: 'Protected Area Management Program (2018) — zoning, Rules 39, 99 and 108' },
  { es: 'Ley Ambiental de la Ciudad de México (2024) art. 138 — usos en ANP y suelo de conservación', en: 'Mexico City Environmental Act (2024) art. 138 — uses in protected areas' },
  { es: 'Ley de Aguas Nacionales — cauce, zona federal y descargas', en: 'National Waters Act — channel, federal zone and discharges' },
  { es: 'Ley Federal de Responsabilidad Ambiental — reparación del daño', en: 'Federal Environmental Liability Act — damage repair' },
  { es: 'Ramsar (Sitio 1363), Patrimonio Mundial (1987) y NOM-059 (ajolote en peligro)', en: 'Ramsar (Site 1363), World Heritage (1987) and NOM-059 (endangered axolotl)' },
];

export const PRUEBAS = [
  { es: 'Ocho imágenes satelitales del predio: enero 2014, marzo 2019, abril 2020, diciembre 2022, enero 2023, marzo 2024, marzo 2025 y enero 2026.', en: 'Eight satellite images of the plot: January 2014, March 2019, April 2020, December 2022, January 2023, March 2024, March 2025 and January 2026.' },
  { es: 'Comparativo del borde del canal en cinco fechas, con el punto de atraque señalado.', en: 'Canal-edge comparison across five dates, with the mooring point marked.' },
  { es: 'Acercamientos de 2025 y 2026: del borde con vegetación al borde despejado con estructuras de atraque.', en: '2025 and 2026 close-ups: from a vegetated edge to a cleared edge with mooring structures.' },
  { es: 'Fotografía del portón de acceso con la señalética comercial de los servicios que se ofrecen.', en: 'Photograph of the access gate showing the commercial signage of the services offered.' },
];

export const TIMELINE = [
  { when: 'Enero 2014', whenEn: 'January 2014', img: IMG.s2014, es: 'Terreno de cultivo abierto; franja arbolada continua hacia el canal.', en: 'Open farmland; a continuous strip of trees along the canal.' },
  { when: 'Marzo 2019', whenEn: 'March 2019', img: IMG.s2019, es: 'Cubierta vegetal y trazo de cancha; arbolado ribereño continuo.', en: 'Vegetation cover and a sports-field layout; continuous riparian trees.' },
  { when: 'Abril 2020', whenEn: 'April 2020', img: IMG.s2020, es: 'Sin cambios relevantes respecto de 2019.', en: 'No relevant changes compared with 2019.' },
  { when: 'Diciembre 2022', whenEn: 'December 2022', img: IMG.s2022, es: 'Aparecen áreas de suelo descubierto en el centro del predio.', en: 'Bare-soil areas appear in the middle of the plot.' },
  { when: 'Enero 2023', whenEn: 'January 2023', img: IMG.s2023, es: 'Suelo removido en el centro del predio; la masa forestal aún es visible.', en: 'Soil removed in the middle of the plot; the tree mass is still visible.' },
  { when: 'Marzo 2024', whenEn: 'March 2024', img: IMG.s2024, es: 'Retiro de la masa forestal y superficie nivelada: la chinampa deja de cultivar.', en: 'Tree mass removed and surface leveled: the chinampa stops producing.' },
  { when: 'Marzo 2025', whenEn: 'March 2025', img: IMG.s2025, es: 'Estacionamiento en uso con decenas de vehículos; el borde del canal aparece despejado.', en: 'Parking lot in use with dozens of vehicles; the canal edge is now cleared.', hot: true },
  { when: 'Enero 2026', whenEn: 'January 2026', img: IMG.s2026, es: 'Subdivisión del terreno, intervención topográfica y estructuras de atraque en el borde.', en: 'Land subdivision, topographic work and mooring structures on the edge.', hot: true },
];

export const PROTECCION = [
  { es: 'Área Natural Protegida «Ejidos de Xochimilco y San Gregorio Atlapulco» (1992)', en: 'Protected Natural Area "Ejidos de Xochimilco and San Gregorio Atlapulco" (1992)' },
  { es: 'Sitio Ramsar núm. 1363 (2004)', en: 'Ramsar Site No. 1363 (2004)' },
  { es: 'Patrimonio Mundial UNESCO (1987)', en: 'UNESCO World Heritage (1987)' },
  { es: 'Zona de Monumentos Históricos de Xochimilco (1986)', en: 'Historic Monuments Zone of Xochimilco (1986)' },
  { es: 'Ajolote: «en peligro de extinción» (NOM-059) y «en peligro crítico» (UICN)', en: 'Axolotl: "endangered" (NOM-059) and "critically endangered" (IUCN)' },
];

export const DENUNCIA_PUNTOS = [
  { es: 'Destrucción de superficie chinampera: relleno, nivelación y retiro de vegetación ribereña.', en: 'Destruction of chinampa surface: fill, leveling and removal of riparian vegetation.' },
  { es: 'Habilitación y explotación comercial de un estacionamiento sin autorización acreditada.', en: 'Construction and commercial use of a parking lot with no proven authorization.' },
  { es: 'Apertura de un embarcadero y estructuras de atraque sobre el borde del canal.', en: 'Opening of a pier and mooring structures on the canal edge.' },
  { es: 'Servicios de alimentos, bebidas y eventos en un sitio que debe verificarse contra el Programa de Manejo.', en: 'Food, drink and events at a site that must be checked against the management program.' },
];

export const AUTORIDADES = [
  'PROFEPA', 'SEMARNAT', 'CONAGUA', 'PAOT', 'SEDEMA', 'SEDUVI',
  'INAH', 'Autoridad Zona Patrimonio Mundial', 'Alcaldía Xochimilco',
  'INVEA', 'Protección Civil', 'Autoridad sanitaria',
];

export const PEDIMOS = [
  { es: 'Inspección inmediata, diurna y nocturna, con acta, video y georreferenciación.', en: 'Immediate day and night inspection, with report, video and georeferencing.' },
  { es: 'Dictamen oficial de zonificación por cada superficie intervenida y cada actividad.', en: 'Official zoning ruling for each intervened surface and activity.' },
  { es: 'Determinar superficie, titularidad y naturaleza jurídica del predio, de la franja ribereña y del espacio de atraque.', en: 'Determine the surface, ownership and legal nature of the plot, the shoreline strip and the mooring space.' },
  { es: 'Determinar con imágenes históricas, topografía y peritaje forestal, ambiental e hidrológico la extensión y las consecuencias de la remoción.', en: 'Determine, with historical images, surveying and forestry, environmental and hydrological expert review, the extent and consequences of the removal.' },
  { es: 'Evaluar el proyecto completo y sus impactos acumulativos, sin fragmentarlo en piezas.', en: 'Assess the whole project and its cumulative impacts, without splitting it into pieces.' },
  { es: 'Restauración del sitio y reparación del daño: recuperar suelo, vegetación ribereña y borde del canal, con monitoreo.', en: 'Site restoration and damage repair: recover the soil, riparian vegetation and canal edge, with monitoring.' },
];

export const PASOS = [
  { estado: 'hecho', es: 'Denuncia popular presentada ante PROFEPA', en: 'Popular complaint filed with PROFEPA', nota: FECHA, notaEn: FECHA_EN },
  { estado: 'hecho', es: 'Folio PROFEPA ' + FOLIO + ' asignado', en: 'PROFEPA folio ' + FOLIO + ' assigned', nota: 'Seguimiento por expediente', notaEn: 'Tracked by case file' },
  { estado: 'curso', es: 'Acuerdo de calificación y admisión', en: 'Qualification and admission ruling', nota: 'Esperamos notificación de PROFEPA', notaEn: 'Awaiting notice from PROFEPA' },
  { estado: 'pendiente', es: 'Turno a SEDEMA, PAOT, CONAGUA y Alcaldía según competencia', en: 'Referral to SEDEMA, PAOT, CONAGUA and the borough as competent', nota: 'Art. 191 LGEEPA', notaEn: 'Art. 191 LGEEPA' },
  { estado: 'pendiente', es: 'Inspección conjunta diurna y nocturna', en: 'Joint day and night inspection', nota: 'Solicitada con carácter prioritario', notaEn: 'Requested as a priority' },
  { estado: 'pendiente', es: 'Solicitudes de información sobre autorizaciones del predio', en: 'Information requests on the plot’s authorizations', nota: 'Expedientes y dictámenes, en versión pública', notaEn: 'Case files and rulings, in public version' },
  { estado: 'pendiente', es: 'Coadyuvancia con pruebas y seguimiento público', en: 'Providing evidence and public follow-up', nota: 'Art. 193 LGEEPA', notaEn: 'Art. 193 LGEEPA' },
];