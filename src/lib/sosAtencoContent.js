const V = 'https://base44.app/api/apps/6a0001949163ade945a0c48b/files/mp/public/6a0001949163ade945a0c48b/';

export const SOS_PATH = '/sos-atenco';
export const SOS_URL = 'https://axolotfinder.org/sos-atenco';
export const EARTH_URL = 'https://earth.google.com/earth/d/1FC-ANf7IX0GATJaHPZltl_yLzF9gt4qs?usp=sharing';

export const VIDEOS = [
  { n: 1, src: V + '48d0768b1_WhatsAppVideo2026-11-20at133203.mp4' },
  { n: 2, src: V + '03a8aaaf2_WhatsAppVideo2026-11-20at133208.mp4' },
  { n: 3, src: V + 'f3ddf10b4_WhatsAppVideo2026-11-20at133213.mp4' },
  { n: 4, src: V + '0b3deac36_WhatsAppVideo2026-11-20at133214.mp4' },
  { n: 5, src: V + '271bbeb8a_WhatsAppVideo2026-11-20at133218.mp4' },
  { n: 6, src: V + 'b9fac5c75_5d63ea611_WhatsAppVideo2026-11-20at1746561.mp4' },
  { n: 7, src: V + '0d4ea6021_b946ea2b0_WhatsAppVideo2026-11-20at174657.mp4' },
  { n: 8, src: V + '944807961_319a49f6e_WhatsAppVideo2026-11-20at1746572.mp4' },
];

const IMG = {
  extend: V + '2e0f7971c_2a3a883ae_asiseextiendelacontamiancion.JPG',
  corredor: V + '5c5c9c981_bf9f0b516_extencioncontamianda.JPG',
};

export const READINGS = [
  { k: 'O₂', es: 'Oxígeno disuelto', en: 'Dissolved oxygen', v: '0', bad: true },
  { k: 'pH', es: 'pH', en: 'pH', v: '9', bad: true },
  { k: 'ALK', es: 'Alcalinidad', en: 'Alkalinity', v: 'MAX', bad: true },
  { k: 'Br', es: 'Bromo', en: 'Bromine', v: 'MAX', bad: true },
  { k: 'NO₂', es: 'Nitritos', en: 'Nitrites', v: 'MAX', bad: true },
  { k: 'NO₃', es: 'Nitratos', en: 'Nitrates', v: 'MAX', bad: true },
];

const es = {
  seoTitle: 'SOS Atenco: oxígeno cero y riesgo para los últimos ajolotes de Xochimilco | La Voz del Humedal',
  seoDesc: 'Reportaje especial: oxígeno disuelto en cero y pH 9 en los canales de Atenco, San Gregorio Atlapulco. Peces muertos y riesgo para los últimos ajolotes silvestres de Xochimilco.',
  alert: 'ALERTA AMBIENTAL · CONTINGENCIA REPORTADA POR CIMA',
  headline: 'SOS ATENCO',
  sub: 'Oxígeno en CERO en todos los puntos medidos. Peces muertos. ¿Y si esta agua alcanza a los últimos ajolotes de Xochimilco?',
  chips: ['O₂ = 0', 'pH 9', 'PECES MUERTOS', 'RIESGO DE EXTINCIÓN LOCAL'],
  cta: 'Leer el reportaje SOS',
  place: 'San Gregorio Atlapulco, Xochimilco · 20 de noviembre de 2026',
  byline: 'Por Redacción La Voz del Humedal',
  report: 'REPORTAJE ESPECIAL',
  videosTitle: 'Evidencia en video del 20 de noviembre',
  videosNote: 'Videos de campo sin audio, tomados por el equipo de Santuario Ajolote A.C. y CIMA A.C.',
  readingsTitle: 'Lecturas del recorrido del 20 de noviembre (puntos 1 a 5)',
  readingsNote: 'MAX = extremo de la escala de la tira reactiva; no permite saber cuánto más alta podría ser la lectura. El cero de oxígeno corresponde al parte general de todo el recorrido.',
  zoneTitle: 'Los canales señalados desde Atenco',
  zoneExtentLabel: 'Longitud acumulada de la red señalada',
  zoneExtent: '18,75 km',
  zoneExtentNote: 'El mapa comunitario del 20 de noviembre suma 62 trazos rojos. Los siete puntos de muestreo son estaciones concretas. El avance amarillo ilustra la conexión entre canales. La extensión efectiva del episodio requiere mediciones por tramo.',
  zoneImagesNote: 'Imágenes demostrativas del recorrido: la red de canales y las siete estaciones de monitoreo del 20 de noviembre, marcadas a mano sobre la fotografía satelital. No son un levantamiento topográfico.',
  zoneImages: [
    {
      src: IMG.extend,
      caption: 'La red de canales recorrida, con las siete estaciones de monitoreo del 20 de noviembre y el embarcadero de Cuacontle al norte.',
    },
    {
      src: IMG.corredor,
      caption: 'Vista amplia: el corredor va del embarcadero de Atenco hacia los ramales de San Gregorio Atlapulco y San Luis Tlaxialtemalco.',
    },
  ],
  mapBtn: 'Ver el proyecto original en Google Earth',
  earthUrl: EARTH_URL,
  sourcesTitle: 'De dónde viene la información',
  sources: [
    'La Jornada · Aguas negras en San Luis Tlaxialtemalco, agosto de 2024',
    'La Jornada · Reclamo por obras inconclusas, junio de 2024',
    'La Jornada · Zanjas secas en San Gregorio, febrero de 2025',
    'Publimetro · Recorrido con productores, junio de 2024',
    'PAOT · Expediente 2010-0201-SPA-124, San Luis Tlaxialtemalco',
    'El Heraldo de México · Protesta por el Colector Actopan, diciembre de 2022',
    'La Razón · Reclamos de abasto de los pueblos, octubre de 2024',
    'Gaceta Oficial · Programa de Manejo de los Ejidos de Xochimilco y San Gregorio',
  ],
  sourcesNote: 'La reconstrucción de octubre y noviembre procede de los partes de Santuario Ajolote A.C. y CIMA A.C. Al cierre, el expediente no incluía un dictamen oficial sobre el episodio del 20 de noviembre. Ningún registro documenta un ajolote muerto.',
  related: 'Datos del monitoreo 2024–2026',
  related2: 'Reporte extraordinario del 30 de octubre',
  back: 'Volver a La Voz del Humedal',
  sections: [
    { kicker: 'SOS', title: '¿Y si esta agua alcanza a los últimos ajolotes de Xochimilco?', paras: [
      'Primero aparecieron los peces muertos. Después, el 30 de octubre, un instrumento marcó cero de oxígeno disuelto cerca del embarcadero de Atenco. Hoy, tres semanas después, el equipo de Santuario Ajolote A.C. y CIMA A.C. volvió a medir. Cambió de punto y obtuvo el mismo resultado. Según su parte de campo, el cero se repitió en todas las estaciones visitadas.',
      'Para las familias de San Gregorio Atlapulco, ese canal tiene orillas, entradas de agua y vecinos capaces de decir cuándo empezó a oler distinto. Para un ajolote que todavía viviera en un ramal conectado, la pregunta sería cuánto espacio le queda para sobrevivir si el agua en esas condiciones llega hasta allí.',
      'Éste es el SOS de Atenco. Si el episodio se prolonga o alcanza uno de los refugios que aún sostienen vida silvestre, podría matar a algunos de los últimos ajolotes de Xochimilco. Ningún registro presentado para este reportaje documenta un ajolote muerto. La urgencia consiste precisamente en llegar a tiempo para averiguar qué está pasando mientras todavía sea posible protegerlos.',
    ] },
    { kicker: 'LA SEÑAL DE OCTUBRE', title: 'El agua cambiaba durante dos o tres días', paras: [
      'En el entorno del embarcadero, integrantes del proyecto situaron las primeras observaciones de mortandad de esta serie principalmente entre el 9 y el 30 de octubre. Describieron peces que, por su aspecto, parecían tilapias adultas. También registraron un ave acuática identificada a simple vista como gallareta. El expediente carece de un conteo completo de peces y de un examen veterinario del ave.',
      'Quienes dieron aviso distinguían los episodios por el aspecto y por el olor. El agua se veía por momentos blanquecina, verdosa o café. Reportaron olor a materia en descomposición y, en ocasiones, a azufre. Al cabo de dos o tres días las señales podían desaparecer y luego volver. Una inspección cuando el agua ya se aclaró puede dejar sin registrar lo que las familias vieron durante días.',
      'El 30 de octubre se hicieron cuatro muestreos en el entorno de Atenco. El reporte extraordinario consignó pH 9 y oxígeno disuelto en cero. En las tiras, el bromo llegó a 20, el cloro libre y el total a 10 y la dureza total a 425, todos en el extremo de sus escalas. Sin verificar unidades, método y escala, convertirlos en concentraciones exactas daría una precisión que el registro no tiene.',
    ] },
    { kicker: 'DOS AÑOS DE MONITOREO', title: 'Lo que ya se sabía antes de encontrar los peces', paras: [
      'En septiembre de 2024, el equipo comunitario ya comparaba el agua que llegaba por el exterior de un sistema de biofiltros con la que encontraba dentro. La red histórica tenía cuatro estaciones. Entre septiembre de 2024 y septiembre de 2026 se hicieron nueve jornadas.',
      'En los primeros cinco puntos del 20 de noviembre, el equipo dictó el mismo conjunto de lecturas: oxígeno disuelto en cero, pH 9 y alcalinidad, bromo, nitritos y nitratos en el máximo de la escala; también presencia de hierro y de ácido cianúrico. En los puntos 6 y 7 dejó de observar las señales de ácido cianúrico y de un indicador dictado como «flor». Entre el quinto y el sexto hay un lugar concreto al que volver con los chinamperos.',
    ] },
    { kicker: 'EL AJOLOTE SILVESTRE', title: 'La señal de vida que documentó CIMA A.C.', paras: [
      'El 17 de julio de 2026, durante el mantenimiento de un apantle en restauración, el equipo de CIMA A.C. vio un individuo entre ramas sumergidas en San Gregorio Atlapulco. Lo filmó durante aproximadamente un minuto, sin capturarlo. La observación 387789641 de la cuenta cimaac alcanzó grado de investigación como Ambystoma mexicanum en iNaturalist.',
      'Al cierre del 20 de noviembre de 2026, fue el registro más reciente de la consulta mundial de iNaturalist para la especie, filtrada por organismos silvestres y grado de investigación y ordenada por fecha de observación. La fecha corresponde al encuentro. Otras fichas del equipo sobre ese encuentro no representan animales adicionales.',
      'El censo original de CIMA reunió 595 entrevistas entre 2019 y 2023 en tres zonas. Consigna dos avistamientos en San Gregorio, en 2020 y 2021, y ninguno en las otras dos zonas consultadas. Su índice de integridad biótica fue 6 de 25. Los testimonios describen la rareza de los encuentros. Para estimar cuántos individuos sobreviven harían falta muestreos que midan también la probabilidad de detectarlos.',
    ] },
  ],
};

const en = {
  ...es,
  seoTitle: 'SOS Atenco: zero oxygen and risk to the last axolotls of Xochimilco | La Voz del Humedal',
  seoDesc: 'Special report: dissolved oxygen at zero and pH 9 in the Atenco canals, San Gregorio Atlapulco. Dead fish and risk to the last wild axolotls of Xochimilco.',
  alert: 'ENVIRONMENTAL ALERT · EMERGENCY REPORTED BY CIMA',
  sub: 'Oxygen at ZERO at every point measured. Dead fish. What if this water reaches the last axolotls of Xochimilco?',
  chips: ['O₂ = 0', 'pH 9', 'DEAD FISH', 'LOCAL EXTINCTION RISK'],
  cta: 'Read the SOS report',
  place: 'San Gregorio Atlapulco, Xochimilco · November 20, 2026',
  byline: 'By La Voz del Humedal Newsroom',
  report: 'SPECIAL REPORT',
  videosTitle: 'Video evidence from November 20',
  videosNote: 'Field videos without audio, recorded by Santuario Ajolote A.C. and CIMA A.C.',
  readingsTitle: 'Readings from the November 20 survey (points 1 to 5)',
  readingsNote: 'MAX = top of the test-strip scale; it cannot show how much higher the real value is. The zero oxygen reading applies to the whole survey.',
  zoneTitle: 'Canals reported around Atenco',
  zoneExtentLabel: 'Combined length of reported canal branches',
  zoneExtent: '18.75 km',
  zoneExtentNote: 'The November 20 community map totals 62 red lines. Seven stations mark discrete sampling sites. Yellow illustrates channel connections. The extent of the event requires measurements along each branch.',
  zoneImagesNote: 'Illustrative images of the survey: the canal network and the seven monitoring stations of November 20, marked by hand on the satellite photo. They are not a topographic survey.',
  zoneImages: [
    {
      src: IMG.extend,
      caption: 'The canal network surveyed, with the seven monitoring stations of November 20 and the Cuacontle pier to the north.',
    },
    {
      src: IMG.corredor,
      caption: 'Wider view: the corridor runs from the Atenco pier toward the branches of San Gregorio Atlapulco and San Luis Tlaxialtemalco.',
    },
  ],
  mapBtn: 'Open the original project in Google Earth',
  earthUrl: EARTH_URL,
  sourcesTitle: 'Where the information comes from',
  sourcesNote: 'The October and November reconstruction comes from field reports by Santuario Ajolote A.C. and CIMA A.C. At press time there was no official ruling on the November 20 episode. No record documents a dead axolotl.',
  related: 'Monitoring data 2024–2026',
  related2: 'Extraordinary report of October 30',
  back: 'Back to La Voz del Humedal',
  sections: [
    { kicker: 'SOS', title: 'What if this water reaches the last axolotls of Xochimilco?', paras: [
      'First came the dead fish. Then, on October 30, an instrument read zero dissolved oxygen near the Atenco pier. Three weeks later, the Santuario Ajolote A.C. and CIMA A.C. team measured again, at different points, and got the same result. According to their field report, zero was repeated at every station visited.',
      'This is the SOS of Atenco. If the episode persists or reaches one of the refuges that still sustain wild life, it could kill some of the last axolotls of Xochimilco. No record presented for this report documents a dead axolotl. The urgency lies in arriving in time to find out what is happening while protection is still possible.',
    ] },
    { kicker: 'THE OCTOBER SIGNAL', title: 'The water changed for two or three days at a time', paras: [
      'Between October 9 and 30, residents recorded dead fish that looked like adult tilapia and a coot. Water looked whitish, greenish or brown, with a smell of decay and sometimes sulfur. Signs vanished after two or three days and then returned, so an inspection after the water clears can miss what families saw.',
      'On October 30, four samplings in the Atenco area recorded pH 9 and dissolved oxygen at zero; test strips reached the top of their scales. Without verifying units and method, converting them to exact concentrations would be false precision.',
    ] },
    { kicker: 'TWO YEARS OF MONITORING', title: 'What was already known before the fish were found', paras: [
      'Between September 2024 and September 2026 the community team held nine monitoring days across a four-station network. On November 20, the first five points showed the same readings: zero oxygen, pH 9, and alkalinity, bromine, nitrites and nitrates at the top of the scale, plus iron and cyanuric acid. Between points 5 and 6 there is a concrete place to return to with the chinampa farmers.',
    ] },
    { kicker: 'THE WILD AXOLOTL', title: 'The encounter documented by CIMA A.C.', paras: [
      'On July 17, 2026, CIMA A.C. filmed an individual among submerged branches in a restored canal in San Gregorio Atlapulco for about a minute without handling it. Observation 387789641 by cimaac reached research grade as Ambystoma mexicanum on iNaturalist.',
      'As of November 20, it was the latest worldwide iNaturalist observation for this species when filtered for wild organisms and research grade and sorted by observation date. Other entries covering this encounter do not indicate additional animals.',
      'CIMA’s original 2019–2023 survey included 595 interviews across three areas. It recorded two sightings in San Gregorio, in 2020 and 2021, and none in the other two surveyed areas. Its biotic integrity score was 6/25. Estimating population size requires accounting for the probability of detection.',
    ] },
  ],
};

export const getSos = (lang) => (lang === 'es' ? es : en);