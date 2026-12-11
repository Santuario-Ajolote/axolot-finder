import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { X, Plus, Search, FileText, ChevronRight, Calendar, User, Download, ExternalLink } from 'lucide-react';
import SubmitDocumentForm from '@/components/historia/SubmitDocumentForm';
import { base44 } from '@/api/base44Client';
import { useQuery } from '@tanstack/react-query';

// ─── Imágenes del humedal de Xochimilco generadas con IA ──────────────────────
// Pool para nuevos docs de la BD (asignación aleatoria por hash)
const XOCHIMILCO_IMAGES = [
  'https://media.base44.com/images/public/6a0001949163ade945a0c48b/88ecfc262_generated_image.png',
  'https://media.base44.com/images/public/6a0001949163ade945a0c48b/e491c5c4e_generated_image.png',
  'https://media.base44.com/images/public/6a0001949163ade945a0c48b/ea549dba4_generated_image.png',
  'https://media.base44.com/images/public/6a0001949163ade945a0c48b/725739e05_generated_image.png',
  'https://media.base44.com/images/public/6a0001949163ade945a0c48b/13ef2e76e_generated_image.png',
  'https://media.base44.com/images/public/6a0001949163ade945a0c48b/33e86f28b_generated_image.png',
  'https://media.base44.com/images/public/6a0001949163ade945a0c48b/9cee1104a_generated_image.png',
  'https://media.base44.com/images/public/6a0001949163ade945a0c48b/ea9ff47f6_generated_image.png',
  'https://media.base44.com/images/public/6a0001949163ade945a0c48b/61d480cd9_generated_image.png',
  'https://media.base44.com/images/public/6a0001949163ade945a0c48b/bca50cef9_generated_image.png',
];

// Imágenes específicas para cada artículo fijo
const IMAGES_FIJOS = {
  'historia-3000':    'https://media.base44.com/images/public/6a0001949163ade945a0c48b/88ecfc262_generated_image.png',
  'gran-lago':        'https://media.base44.com/images/public/6a0001949163ade945a0c48b/33e86f28b_generated_image.png',
  'conquista-agua':   'https://media.base44.com/images/public/6a0001949163ade945a0c48b/dba31cf92_generated_image.png',
  'siglo19-ciencia':  'https://media.base44.com/images/public/6a0001949163ade945a0c48b/725739e05_generated_image.png',
  'urbanizacion':     'https://media.base44.com/images/public/6a0001949163ade945a0c48b/a842b8073_generated_image.png',
  'chinampas-tech':   'https://media.base44.com/images/public/6a0001949163ade945a0c48b/dfb6f65af_generated_image.png',
  'manantiales-xochimilco':    'https://media.base44.com/images/public/6a0001949163ade945a0c48b/0dff95522_PLANOPARAMEJORAR.JPG',
  'ejido-xochimilco':          'https://media.base44.com/images/public/6a0001949163ade945a0c48b/c0771c72b_O4fstOBVwXjESPhAExv2VquwtvUCQApMNcHMtnkcl-rJC-cY9HUdijmrCGwvHmn-ax6PKIx6OCo_Y90RjHhq3gM7kE6-GFgIEw2hT3ZQdcuLwMBQ0nRjurIWLwF2zFt_N6yjmaw1craU0J30UrQgjKF07Jj-_ahBZkHQAdLZAZPO6kc_-ckObxGS40FQVpJo.jpg',
  'ciudad-anfibia-unam':       'https://media.base44.com/images/public/6a0001949163ade945a0c48b/62456de68_ciudadanfibia.JPG',
  'agn-tierras-1531':          'https://media.base44.com/images/public/6a0001949163ade945a0c48b/76ecfdb3a_MAPILU-no-de-pieza-00643F_baja.jpg',
  'manuscrito-culhuacan-1551': 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/a25e44221_docdos.JPG',
  'informe-azp-conservacion-ecologica': 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/130ddff61_comparacionhistoriadellagoorginalahoy.JPG',
};

// Algoritmo determinista por ID para asignar imagen consistente pero "random"
function simpleHash(str) {
  if (!str) return 0;
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = ((hash << 5) - hash) + str.charCodeAt(i);
    hash |= 0;
  }
  return hash;
}
function getImageForId(id) {
  return XOCHIMILCO_IMAGES[Math.abs(simpleHash(id)) % XOCHIMILCO_IMAGES.length];
}

const TYPE_ICONS = { foto: '📷', video: '🎥', documento: '📄', tesis: '📚', otro: '📎' };
const TYPE_LABELS = { foto: 'Fotografía', video: 'Video', documento: 'Documento', tesis: 'Tesis', otro: 'Otro' };

// ─── Artículos fijos con contenido completo ───────────────────────────────────
const ARTICULOS_FIJOS = [
  {
    id: 'historia-3000',
    badge: '🏛️ Historia · Xochimilco',
    badgeColor: 'bg-amber-600',
    year: '1863',
    author: 'Santuario Ajolote A.C.',
    title: '3,000 Años de Historia del Agua, las Chinampas y el Ajolote',
    intro: 'En 1863, durante la Intervención Francesa en México, Napoleón III ordenó una expedición científica. Entre los especímenes enviados al Museo Nacional de Historia Natural de París se incluían 34 ajolotes vivos capturados en el lago de Xochimilco. Auguste Henri André Duméril los recibió y en 1864 observó algo que cambiaría la biología para siempre: los ajolotes parisinos se reprodujeron sin completar jamás la metamorfosis — la neotenia.',
    sections: [
      {
        heading: 'Auguste Duméril — El Científico que Llevó al Ajolote a Europa',
        text: 'Auguste Henri André Duméril (1812–1870), director adjunto del MNHN y autor junto con Bibron del monumental "Erpétologie Générale" (9 volúmenes), recibió los 34 ejemplares. En 1864 observó algo que cambiaría la biología para siempre: los ajolotes parisinos se reprodujeron sin completar jamás la metamorfosis — la neotenia. Nacían crías perfectamente formadas de padres que conservaban branquias externas y cuerpo acuático.',
      },
      {
        heading: 'El Descubrimiento de la Neotenia — 1864',
        text: "Duméril publicó sus observaciones en los Nouvelles Archives du Muséum d'Histoire Naturelle, describiendo formalmente la especie como Ambystoma mexicanum. El fenómeno generó un debate científico europeo que involucró a Darwin, Huxley y Haeckel. La pregunta central era: ¿era el ajolote una especie independiente o una larva atrapada en estado juvenil por condiciones ambientales?",
      },
      {
        heading: 'Marie von Chauvin y la Metamorfosis Inducida',
        text: 'En 1865, la naturalista alemana Marie von Chauvin indujo la metamorfosis completa añadiendo tiroxina al agua, demostrando que el ajolote era una salamandra del género Ambystoma con capacidad metamórfica latente — bloqueada por el ambiente lacustre estable de Xochimilco. Este experimento fundó el campo moderno de la biología del desarrollo.',
      },
      {
        heading: 'Las Colonias Europeas y el Ajolote Global',
        text: 'Duméril distribuyó descendientes a laboratorios de toda Europa: Viena, Berlín, Londres, Praga y Cracovia. Todos los ajolotes de laboratorio del planeta descienden de aquellos 34 ejemplares de Xochimilco. La especie Ambystoma dumerilii del lago de Pátzcuaro fue nombrada en su honor por sus discípulos.',
      },
      {
        heading: 'Paradoja del Siglo XXI',
        text: 'En 2018, el consorcio liderado por Nowoshilow et al. publicó en Nature el genoma completo del ajolote: 32 gigabases — el más grande jamás secuenciado en vertebrados, 10 veces mayor que el genoma humano. Paradoja: mientras millones de ajolotes viven en laboratorios de 60 países, los silvestres de Xochimilco están funcionalmente extintos. El censo CIMA A.C. 2019–2023 registró solo 2 avistamientos confirmados en 595 entrevistas.',
      },
    ],
  },
  {
    id: 'gran-lago',
    badge: '🏺 Época Prehispánica · 1200 a.C. – 1521',
    badgeColor: 'bg-amber-800',
    year: '1200 a.C.',
    author: 'Santuario Ajolote A.C.',
    title: 'El Gran Lago y la Civilización Mexica',
    intro: 'Xochimilco — "lugar donde florecen las flores" en náhuatl — fue el corazón acuático de la civilización mexica. El sistema lacustre del Valle de México cubría más de 1,500 km², uno de los ecosistemas más productivos del mundo antiguo, sosteniendo a millones de personas.',
    sections: [
      {
        heading: 'El Sistema Lacustre del Valle de México',
        text: 'El lago de Xochimilco, junto con los lagos de Texcoco, Chalco, Xaltocan y Zumpango, formaba un sistema interconectado único en el mundo. Las aguas dulces del sur (Xochimilco y Chalco) eran separadas de las salinas del norte (Texcoco) mediante el albarradón de Nezahualcóyotl — una obra de ingeniería hidráulica de 16 km de longitud construida en el siglo XV. El sistema total cubría más de 1,500 km² y era uno de los humedales más productivos del planeta.',
      },
      {
        heading: 'Xólotl — El Ajolote Divino',
        text: 'En la cosmovisión mexica, el ajolote era sagrado. Xólotl, deidad del rayo, de los gemelos y guía de los muertos al Mictlán, adoptaba la forma del ajolote como su nahual acuático. La dualidad Quetzalcóatl-Xólotl simbolizaba la transformación y el viaje entre mundos. El Códice Badiano (1552), escrito por el médico indígena Martín de la Cruz, documenta el uso medicinal del ajolote: cocido con raíces de toloache y plumas de papagayo se usaba para enfermedades respiratorias.',
      },
      {
        heading: 'Las Chinampas — Ingeniería Agrícola Maestra',
        text: 'Las chinampas fueron la innovación agrícola más brillante de Mesoamérica. Islas artificiales construidas sobre capas de vegetación lacustre y sedimento fértil permitían cosechas múltiples al año sin necesidad de lluvia. Su productividad superaba a cualquier sistema agrícola europeo contemporáneo. Tenochtitlán dependía directamente de las chinampas de Xochimilco para su alimentación: canoas transportaban toneladas de alimentos diariamente al gran mercado de Tlatelolco.',
      },
      {
        heading: 'El Ahuejote — El Árbol de las Chinampas',
        text: 'El ahuejote (Salix bonplandiana) fue el elemento arquitectónico clave del sistema chinampero. Sus raíces profundas fijaban el suelo húmedo, prevenían erosión, regulaban la humedad y estabilizaban los bordes de cada chinampa. Sin ahuejotes, las chinampas colapsan. El ajolote mexicano evolucionó dentro del sistema lacustre que las chinampas estabilizaban: filtraban agua, mantenían oxigenación y generaban los refugios biológicos que la especie requiere.',
      },
      {
        heading: 'Evidencia Arqueológica',
        text: 'Evidencias arqueobotánicas en San Gregorio Atlapulco confirman construcción y uso agrícola intensivo desde el Posclásico Medio y Tardío — más de 1,000 años de antigüedad antes del apogeo mexica. La FAO reconoció el sistema chinampero como uno de los sistemas agrícolas más eficientes de la historia humana: productividad intensiva, captura de carbono, eficiencia hídrica y resiliencia climática integradas en un solo paisaje cultural vivo.',
      },
    ],
  },
  {
    id: 'conquista-agua',
    badge: '⚔️ Época Colonial · 1521 – 1810',
    badgeColor: 'bg-rose-800',
    year: '1521',
    author: 'Santuario Ajolote A.C.',
    title: 'La Conquista del Agua — Drenaje y Transformación',
    intro: 'La llegada de los españoles en 1521 inició la destrucción sistemática del sistema lacustre. En menos de dos siglos, siglos de ingeniería hidráulica mexica comenzaron a ser desmantelados bajo la lógica colonial europea que veía los lagos como obstáculos al desarrollo urbano.',
    sections: [
      {
        heading: 'La Conquista de Tenochtitlán y el Agua',
        text: 'La conquista de Tenochtitlán por Hernán Cortés en 1521 fue posible en parte gracias a la destrucción del sistema de abastecimiento de agua. Los españoles, con mentalidad continental europea, veían los lagos como obstáculos. La nueva capital virreinal, construida sobre las ruinas de Tenochtitlán, comenzó inmediatamente a sufrir inundaciones cíclicas que motivaron el primer gran proyecto de drenaje.',
      },
      {
        heading: 'El Gran Desagüe de 1607',
        text: 'El Desagüe del Valle de México, iniciado en 1607 bajo el virrey Luis de Velasco II, fue la obra de ingeniería más ambiciosa de la colonia en América. Un túnel y tajo abierto de 6.5 km a través de las montañas drenaba el lago de Texcoco hacia el río Tula. Esta obra modificó irreversiblemente la hidrología del Valle de México, iniciando el colapso del gran sistema lacustre que había sostenido civilizaciones por milenios.',
      },
      {
        heading: 'Francisco Hernández — Primer Registro Científico',
        text: 'Francisco Hernández, médico personal del rey Felipe II, documentó al ajolote en su "Historia Natural de Nueva España" (1570s). Lo describió como "axolotl" — monstruo del agua en náhuatl — y registró su uso medicinal por comunidades indígenas. Este fue el primer registro científico occidental del Ambystoma mexicanum, casi 300 años antes del trabajo de Duméril en París. La obra de Hernández documentó también el sistema de chinampas en pleno funcionamiento bajo administración colonial.',
      },
      {
        heading: 'Las Chinampas Sobreviven la Colonia',
        text: 'Las chinampas de Xochimilco sobrevivieron al período colonial por su utilidad económica: seguían produciendo alimentos esenciales para la capital virreinal. Los monjes franciscanos y dominicos documentaron la agricultura chinampera y la vida lacustre en crónicas históricas invaluables. Sin embargo, el drenaje progresivo del lago redujo gradualmente la superficie cultivable y alteró el delicado equilibrio hídrico del que dependían las chinampas.',
      },
    ],
  },
  {
    id: 'siglo19-ciencia',
    badge: '🔬 Siglo XIX · 1810 – 1900',
    badgeColor: 'bg-blue-800',
    year: '1810–1900',
    author: 'Santuario Ajolote A.C.',
    title: 'El Ajolote Conquista Europa — Ciencia y Modernidad',
    intro: 'El siglo XIX fue paradójico para Xochimilco: mientras el lago comenzaba su declive acelerado, el ajolote conquistaba los laboratorios científicos de Europa y se convertía en uno de los organismos más estudiados de la biología mundial.',
    sections: [
      {
        heading: 'La Expedición Francesa de 1863',
        text: 'La Intervención Francesa en México (1862–1867) tuvo una consecuencia científica inesperada. El naturalista Alfred Dugès envió 34 ajolotes al Museo Nacional de Historia Natural de París en 1863, por encargo de Napoleón III. Auguste Duméril los recibió para estudiar su ciclo de vida. Lo que descubrió cambiaría la biología para siempre.',
      },
      {
        heading: 'La Neotenia — Revolución Biológica',
        text: 'En 1864, Duméril observó que los ajolotes parisinos se reprodujeron exitosamente sin completar nunca la metamorfosis. Este fenómeno — la neotenia — generó un debate científico europeo que involucró a Darwin, Thomas Huxley y Ernst Haeckel. La pregunta era fundamental: ¿cómo puede una especie reproducirse manteniendo forma larvaria?',
      },
      {
        heading: 'El Gran Canal del Desagüe — 1886–1900',
        text: 'En México, el ingeniero Francisco de Garay presentó el Proyecto General de Desagüe del Valle de México en 1866. Bajo Porfirio Díaz, fue ejecutado entre 1886 y 1900: el Gran Canal del Desagüe de 47.5 km drenó definitivamente los lagos restantes. En menos de 400 años desde la conquista, uno de los mayores sistemas lacustre del mundo había sido eliminado casi completamente.',
      },
      {
        heading: 'Laboratorio Global del Siglo XIX',
        text: 'Duméril distribuyó descendientes de los 34 ajolotes originales a laboratorios de Viena, Berlín, Londres, Praga y Cracovia. El ajolote se convirtió en el organismo modelo para embriología experimental europea. Spemann y Mangold usarían ajolotes décadas después en experimentos que les valdrían el Premio Nobel de Medicina (1935). Toda la biología del desarrollo moderna tiene deuda con aquel humedal de Xochimilco.',
      },
    ],
  },
  {
    id: 'chinampas-tech',
    badge: '🌿 Tecnología Hidráulica · Patrimonio Mundial',
    badgeColor: 'bg-emerald-800',
    year: '2024',
    author: 'Santuario Ajolote A.C.',
    title: 'Las Chinampas: Tecnología Hidráulica Milenaria, Memoria Biocultural y Resistencia Ecológica',
    intro: 'Las chinampas constituyen uno de los sistemas agrícolas hidráulicos más sofisticados jamás desarrollados por la humanidad. Una tecnología mesoamericana ancestral basada en la construcción de islas agrícolas artificiales en zonas lacustres mediante técnicas ecológicas de control hídrico, fertilización natural y manejo biológico del paisaje. Aunque popularmente conocidas como "jardines flotantes", las chinampas no flotan: son estructuras construidas manualmente con sedimentos, vegetación acuática, materia orgánica y sistemas de anclaje vegetal mediante el ahuejote (Salix bonplandiana).',
    photos: [
      'https://media.base44.com/images/public/6a0001949163ade945a0c48b/69c9477da_chinampaychinamperoconsuobramaestrafotoprincipal.jpg',
      'https://media.base44.com/images/public/6a0001949163ade945a0c48b/935534da1_image.jpg',
      'https://media.base44.com/images/public/6a0001949163ade945a0c48b/1fb6b96c1_Sangregorio3.jpg',
      'https://media.base44.com/images/public/6a0001949163ade945a0c48b/be4806156_chinampaantesdelarestauracion.jpg',
      'https://media.base44.com/images/public/6a0001949163ade945a0c48b/12d618461_WhatsAppImage2026-05-14at1306342.jpg',
      'https://media.base44.com/images/public/6a0001949163ade945a0c48b/ea51dee69_chinamparestaurada3.jpg',
      'https://media.base44.com/images/public/6a0001949163ade945a0c48b/8c7fcaec2_chinamparestaurada2.jpg',
      'https://media.base44.com/images/public/6a0001949163ade945a0c48b/554ce6214_WhatsAppImage2026-05-14at1306332.jpg',
      'https://media.base44.com/images/public/6a0001949163ade945a0c48b/cfa42ddce_chinamparestaurada.jpg',
      'https://media.base44.com/images/public/6a0001949163ade945a0c48b/955336998_chinamparestaurada1.jpg',
    ],
    videos: [
      'https://media.base44.com/videos/public/6a0001949163ade945a0c48b/ce21ea857_descarga-2025-08-20T173029958.mp4',
      'https://media.base44.com/videos/public/6a0001949163ade945a0c48b/b63b8e416_descarga-2025-08-20T174928659.mp4',
    ],
    sections: [
      {
        heading: 'Origen Mesoamericano — Evidencia Arqueológica',
        text: 'Las evidencias arqueológicas indican que las chinampas poseen un origen mucho más antiguo que el imperio mexica. Sistemas similares existían desde periodos anteriores al Posclásico, probablemente desde hace más de 1,000 años. Investigaciones arqueobotánicas en San Gregorio Atlapulco demostraron distintas técnicas de construcción, manejo complejo de sedimentos y uso agrícola intensivo durante los periodos Posclásico Medio y Tardío. Los mexicas perfeccionaron y expandieron el sistema, pero no fueron necesariamente sus inventores originales.',
      },
      {
        heading: 'Principios Ecológicos de la Tecnología Chinampera',
        text: 'La chinampa funciona mediante captación de sedimentos, manejo hidráulico, control biológico, fertilización natural, regulación térmica, oxigenación hídrica y reciclaje de nutrientes. Su diseño integra canales, apantles, vegetación ribereña, árboles, biodiversidad acuática, microorganismos y agricultura intensiva. La FAO reconoció el sistema chinampero como Patrimonio Agrícola Mundial debido a su productividad, resiliencia climática, eficiencia hídrica y sostenibilidad ecológica.',
      },
      {
        heading: 'El Ahuejote — Pilar Ecológico de la Chinampa',
        text: 'El ahuejote (Salix bonplandiana) constituye uno de los pilares ecológicos del sistema chinampero. Sus funciones son múltiples: fija el suelo, evita erosión, regula humedad, estabiliza bordes, provee sombra, captura carbono, sirve como refugio para fauna y mantiene la integridad estructural de la chinampa. Sin ahuejotes, muchas chinampas colapsan progresivamente.',
      },
      {
        heading: 'Relación entre Chinampas y el Ajolote Mexicano',
        text: 'El ajolote mexicano (Ambystoma mexicanum) evolucionó dentro del sistema lacustre que las chinampas ayudaban a estabilizar. Las chinampas tradicionales filtraban agua, reducían sedimentos, mantenían oxigenación y generaban refugios biológicos esenciales. La desaparición de las chinampas provocó fragmentación ecológica, contaminación, pérdida de vegetación y el colapso del hábitat del ajolote.',
      },
      {
        heading: '¿Por Qué Desaparecieron? — Hipótesis Histórica y Sociológica',
        text: 'La desaparición progresiva responde a múltiples factores sistémicos: (1) Colonización española — destrucción del sistema lacustre, desecación de lagos, imposición de modelos agrícolas europeos; (2) Urbanización moderna — expansión de la CDMX, asentamientos irregulares, relleno de canales; (3) Extracción de agua — hundimiento del suelo, alteración de flujos hidráulicos; (4) Cambio económico — agricultura industrial, pérdida de rentabilidad campesina, migración laboral; (5) Colapso social — pérdida de transmisión oral, fragmentación comunitaria, abandono generacional; (6) Turismo extractivo — folclorización, mercantilización cultural, transformación del territorio en espectáculo.',
      },
      {
        heading: 'Sistemas Similares en el Mundo — Comparación Global',
        text: 'Aunque la chinampa mesoamericana es única, existen tecnologías parcialmente comparables: los Waru-Waru de Perú y Bolivia (campos elevados hidráulicos), los huertos flotantes de jacinto acuático en Bangladesh, la agricultura en humedales temporales de África, y los campos elevados precolombinos del Amazonas. Sin embargo, el sistema chinampero destaca por su complejidad hidráulica, urbanismo integrado, biodiversidad, productividad intensiva y permanencia histórica.',
      },
      {
        heading: 'Crítica al Extractivismo Cultural y Greenwashing',
        text: 'Sectores comunitarios y académicos cuestionan modelos empresariales que utilizan la chinampa como atractivo turístico, marca comercial o experiencia de lujo para extranjeros. Las críticas señalan apropiación simbólica, extractivismo cultural, desplazamiento de productores tradicionales y uso del discurso ambiental como herramienta de marketing. Riesgos: gentrificación ecológica, privatización cultural, turismo invasivo, greenwashing corporativo y desplazamiento comunitario.',
      },
      {
        heading: 'Santuario Ajolote A.C. — Reconstrucción Comunitaria',
        text: 'Santuario Ajolote A.C. logró reconstruir una chinampa modelo de ~8×6 metros mediante técnicas tradicionales heredadas por productores locales. El programa incluye restauración hidráulica, reconstrucción de apantles, recuperación de canales y reforestación de ahuejotes. El proyecto busca rescatar conocimiento ancestral, restaurar humedales, recuperar agricultura tradicional y reconstruir el hábitat del ajolote. Salvar las chinampas es salvar el último gran humedal vivo de la Ciudad de México.',
      },
    ],
  },
  {
    id: 'manantiales-xochimilco',
    badge: '🗺️ Plano Histórico · Primera Mitad Siglo XX',
    badgeColor: 'bg-sky-900',
    year: 'ca. 1920–1950',
    author: 'Planoteca — Archivo Histórico del Agua',
    title: 'Plano Topográfico de los Principales Manantiales del Lago de Xochimilco (Escala 1:20,000)',
    intro: 'Este plano topográfico de la primera mitad del siglo XX es un documento excepcional: muestra la ubicación y conexión de los principales manantiales del lago de Xochimilco con los canales y su abastecimiento a los pueblos de Santa María Tepepan, Santa María Nativitas, Santa Cruz Acalpixca, San Gregorio Atlapulco, San Luis Tlaxialtemalco y Santiago Tulyehualco. Elaborado a escala 1:20,000, es testimonio cartográfico directo de un sistema hídrico vivo — los ojos de agua — que hoy está casi completamente extinto.',
    photos: [
      'https://media.base44.com/images/public/6a0001949163ade945a0c48b/0dff95522_PLANOPARAMEJORAR.JPG',
      'https://media.base44.com/images/public/6a0001949163ade945a0c48b/2ebb13bb4_PLANOMANATIALES.JPG',
      'https://media.base44.com/images/public/6a0001949163ade945a0c48b/b8d224bc7_mANANATIALES.JPG',
      'https://media.base44.com/images/public/6a0001949163ade945a0c48b/772666483_MANANTIALES.JPG',
    ],
    sections: [
      {
        heading: 'El Plano y su Contexto Histórico',
        text: 'Elaborado en la primera mitad del siglo XX a escala 1:20,000, este plano topográfico pertenece a la Planoteca del Archivo Histórico del Agua. Fue trazado en un período crítico: las primeras décadas del siglo XX cuando el sistema de manantiales de Xochimilco comenzaba a ser intervenido por las obras hidráulicas de abastecimiento para la Ciudad de México. El plano utiliza tinta azul para los cuerpos de agua (lago, canales, chinampas) y marca con puntos rojos la ubicación precisa de cada manantial. Es posiblemente uno de los últimos registros cartográficos del sistema de ojos de agua en funcionamiento pleno.',
      },
      {
        heading: 'Los Manantiales Documentados — Los Ojos de Agua de Xochimilco',
        text: 'El plano identifica con precisión los principales manantiales: Manantial de San Juan (zona norte, cerca de Tepepan), Manantiales de la Noria (Hacienda La Noria, zona poniente), Manantiales de Santa Cruz (Santa Cruz Acalpixca), Manantiales de San Gregorio (San Gregorio Atlapulco), Manantiales de Guadalajara y de Ajuan (zona de Nativitas), Manantiales de San Luis (San Luis Tlaxialtemalco), y Manantiales de Tulyehualco (al oriente, junto al Lago de Chalco). Cada uno alimentaba directamente los canales aforadores que distribuían agua dulce por toda la zona chinampera.',
      },
      {
        heading: 'El Sistema Hídrico Vivo — Canales Aforadores y Abastecimiento',
        text: 'El plano documenta el sistema completo de distribución hídrica: los manantiales brotaban de las laderas del Ajusco y la Sierra de Chichinautzin, fluían hacia el lago a través de canales aforadores, y desde ahí irrigaban las chinampas y abastecían a los pueblos. El Canal de Xochimilco, el Canal de Chalco (Antiguo Canal de Chalco) y los canales secundarios forman una red azul perfectamente trazada. Este sistema no requería bombeo artificial: funcionaba por gravedad y flujo natural constante. Era energéticamente autónomo, ecológicamente sostenible y había funcionado sin interrupción por al menos 1,000 años.',
      },
      {
        heading: 'Los Pueblos Abastecidos — Red de Comunidades Lacustres',
        text: 'El plano muestra cómo los manantiales sostenían directamente a seis comunidades: Santa María Tepepan (zona noroeste), la propia cabecera de Xochimilco (marcada con su traza urbana), Santa María Nativitas (sur de Xochimilco, zona de chinampas intensivas), Santa Cruz Acalpixca (sur, sobre las laderas), San Gregorio Atlapulco (oriente, bordeando el lago), San Luis Tlaxialtemalco (sur-oriente) y Santiago Tulyehualco (extremo oriente, junto al Lago de Chalco). Esta red de comunidades compartía el agua de manantial como bien comunitario — el mismo principio jurídico documentado en los litigios coloniales del Grupo Tierras del AGN.',
      },
      {
        heading: 'La Desaparición de los Manantiales — El Mayor Ecocidio Hídrico',
        text: 'El sistema de manantiales documentado en este plano fue destruido casi completamente durante el siglo XX. La causa principal: la sobreexplotación del acuífero del Valle de México para abastecer a la Ciudad de México. Al bajar el nivel freático por la extracción masiva de agua, los manantiales — que dependían de la presión hidrostática natural — dejaron de brotar uno a uno. El Manantial de San Juan desapareció en las décadas de 1940–1950. Los de San Gregorio resistieron más tiempo, pero también colapsaron. Hoy ningún manantial natural significativo fluye hacia los canales de Xochimilco. El agua que circula es bombeada artificialmente desde plantas de tratamiento.',
      },
      {
        heading: 'Consecuencias de la Pérdida de los Manantiales para el Ajolote',
        text: 'La desaparición de los ojos de agua fue un golpe letal para el ecosistema del ajolote. Los manantiales proveían agua fría (12–16°C), oxigenada, limpia y con pH estable — las condiciones exactas que Ambystoma mexicanum necesita para sobrevivir. Sin manantiales, el agua de los canales se calentó, se desoxigenó, se contaminó con aguas residuales y perdió el flujo continuo que mantenía la calidad hídrica. El ajolote, que evolucionó en las condiciones de agua de manantial durante miles de años, no puede adaptarse al agua estancada y contaminada que hoy llena los canales. La extinción del manantial anticipó la extinción del ajolote.',
      },
      {
        heading: 'El Plano como Evidencia Legal y Científica',
        text: 'Este plano topográfico es evidencia histórica irrefutable de que los manantiales de Xochimilco existían, funcionaban y abastecían comunidades hasta la primera mitad del siglo XX. Su desaparición fue causada por políticas hidráulicas del Estado mexicano — no por procesos naturales. Esto tiene implicaciones legales directas: el Estado es responsable del daño ambiental causado por la extinción del sistema de manantiales. Santuario Ajolote A.C. utiliza documentos como este plano para argumentar que la restauración hídrica de Xochimilco — incluyendo la recarga del acuífero y la rehabilitación de zonas de infiltración — es una deuda del Estado con las comunidades chinamperas y con el ecosistema del ajolote.',
      },
    ],
  },
  {
    id: 'ejido-xochimilco',
    badge: '🌾 Historia Agraria · Ejido · Siglo XX–XXI',
    badgeColor: 'bg-green-900',
    year: '1917–2026',
    author: 'Santuario Ajolote A.C.',
    title: 'Historia Reciente del Ejido de Xochimilco: Transformación Territorial, Pérdida Chinampera y Crisis Ecológica',
    intro: 'El ejido de Xochimilco representa uno de los procesos agrarios, ecológicos y sociales más complejos de México. La historia reciente del humedal revela cómo un sistema agrícola milenario basado en chinampas y manejo hidráulico comunitario fue transformándose por urbanización, extracción masiva de agua, reformas agrarias, cambio de uso de suelo, expansión irregular, presión inmobiliaria, turismo descontrolado, abandono agrícola y políticas hidráulicas centralizadas. El resultado: fragmentación extrema del territorio chinampero y una crisis ecológica que amenaza el último gran humedal vivo de la Ciudad de México.',
    photos: [
      'https://media.base44.com/images/public/6a0001949163ade945a0c48b/c0771c72b_O4fstOBVwXjESPhAExv2VquwtvUCQApMNcHMtnkcl-rJC-cY9HUdijmrCGwvHmn-ax6PKIx6OCo_Y90RjHhq3gM7kE6-GFgIEw2hT3ZQdcuLwMBQ0nRjurIWLwF2zFt_N6yjmaw1craU0J30UrQgjKF07Jj-_ahBZkHQAdLZAZPO6kc_-ckObxGS40FQVpJo.jpg',
      'https://media.base44.com/images/public/6a0001949163ade945a0c48b/2b5fa950e_640777c085ec284f9cb4ba8d13e8f26c.jpg',
      'https://media.base44.com/images/public/6a0001949163ade945a0c48b/76e19302f_909620822daab50198e39f4de4a0ac5a.jpg',
      'https://media.base44.com/images/public/6a0001949163ade945a0c48b/2c36c21e8_CHINAMPAS.jpg',
    ],
    sections: [
      {
        heading: 'I. Antes del Ejido — Propiedad Comunal Indígena y Chinampas',
        text: 'Antes de la llegada española, Xochimilco funcionaba mediante calpullis, tierras comunales, manejo colectivo del agua y agricultura chinampera intensiva. Las chinampas eran parcelas construidas manualmente sobre zonas lacustres usando lodo, tule, carrizo, sedimentos y ahuejotes. El sistema funcionó durante siglos porque existía flujo constante de agua, control comunitario del territorio, y la producción agrícola abastecía a Tenochtitlán y posteriormente a la Nueva España. La chinampa no era solo un método agrícola — era la unidad básica de organización territorial, económica y social de las comunidades lacustres.',
      },
      {
        heading: 'II. La Reforma Agraria Postrevolucionaria — Nacimiento del Ejido',
        text: 'Después de la Revolución Mexicana, el Estado mexicano implementó la reforma agraria impulsada por Emiliano Zapata, el artículo 27 constitucional y el reparto ejidal. En Xochimilco, gran parte de las tierras agrícolas y chinamperas fueron convertidas en ejidos. Nacieron oficialmente los ejidatarios de San Gregorio Atlapulco, Tulyehualco, San Luis Tlaxialtemalco y otras comunidades. El modelo ejidal buscaba proteger la agricultura, impedir la concentración privada y conservar la producción alimentaria. Sin embargo, el nuevo marco jurídico no estaba diseñado para el sistema lacustre chinampero — una tensión que se profundizaría con el tiempo.',
      },
      {
        heading: 'III. La Gran Transformación Hidráulica — Extracción de Agua y Hundimiento',
        text: 'El mayor punto de ruptura ocurrió durante el siglo XX. Desde las décadas de 1920–1950, la Ciudad de México comenzó a extraer agua masivamente del acuífero de Xochimilco. El sistema lacustre empezó a colapsar lentamente. Entre 1985 y 1987, algunas zonas de San Gregorio Atlapulco registraron hundimientos cercanos a 45 cm, provocando inundación permanente de chinampas, pérdida de apantles, ruptura de canales y alteración del flujo hidráulico histórico. Muchas parcelas quedaron bajo agua o secas por pérdida de circulación hidráulica. El equilibrio ecológico milenario se rompió en pocas décadas.',
      },
      {
        heading: 'IV. El Distrito de Riego — Ingeniería Hidráulica contra el Ecosistema',
        text: 'Con el deterioro del lago y la pérdida de manantiales, el gobierno creó sistemas artificiales de control hidráulico con compuertas, bombeo artificial y canales modificados. Sin embargo, el sistema comenzó a priorizar el control hidráulico urbano, el desagüe y la gestión administrativa, por encima del equilibrio ecológico original. La ingeniería hidráulica moderna fragmentó canales históricos, redujo la circulación natural, alteró la oxigenación y favoreció la contaminación estancada — impactando directamente peces nativos, anfibios, aves, vegetación acuática y al ajolote mexicano.',
      },
      {
        heading: 'V. Cambio de Uso de Suelo — Urbanización y Corrupción Territorial (1970–2000)',
        text: 'La transformación fuerte ocurrió entre 1970 y 2000. La expansión urbana de la CDMX alcanzó Xochimilco con el Periférico, División del Norte, nuevas colonias, asentamientos irregulares y crecimiento inmobiliario. Aunque gran parte del territorio era suelo de conservación, zona ejidal y patrimonio ecológico, en la práctica hubo tolerancia política, invasiones, regularizaciones, venta ilegal de parcelas, subdivisión irregular y corrupción administrativa. Muchas chinampas dejaron de cultivarse y comenzaron a usarse para fiestas, turismo, bodegas, canchas, viviendas o rellenos clandestinos.',
      },
      {
        heading: 'VI. De Ejido a Fragmentación — Pequeña Propiedad Irregular',
        text: 'Con reformas legales y procesos informales, muchas tierras ejidales se fragmentaron, surgió la pequeña propiedad irregular y aumentó la venta informal de terrenos. En algunos casos, familias vendieron parcelas por necesidad económica, otras intercambiaron tierras, y algunas fueron absorbidas por la urbanización. Esto redujo drásticamente la continuidad agrícola y el manejo comunitario del agua — la columna vertebral que había sostenido el sistema chinampero por milenios. La fragmentación legal fue la puerta de entrada para el despojo sistemático posterior.',
      },
      {
        heading: 'VII. Los Chinamperos Actuales — Resistencia desde la Tierra',
        text: 'San Gregorio Atlapulco y San Luis Tlaxialtemalco continúan siendo las zonas con más chinampas activas y producción agrícola tradicional. Los chinamperos actuales trabajan principalmente hortalizas, flores, romero, verdolaga, acelga, lechuga, amaranto y plantas ornamentales. Muchos combinan agricultura, empleo urbano y turismo porque la agricultura sola ya no garantiza ingresos suficientes. Múltiples investigaciones señalan insuficiencia económica de los subsidios gubernamentales, burocracia, distribución desigual y abandono institucional. Muchos productores consideran que conservar el humedal resulta económicamente más difícil que urbanizarlo — una trampa sistémica que el Estado diseñó sin reconocerlo.',
      },
      {
        heading: 'VIII. El Desastre Ecológico Actual — Cinco Causas Sistémicas',
        text: 'Las principales causas del desastre ecológico actual son: (1) Sobreexplotación del acuífero — la extracción de agua provocó hundimiento, pérdida del lago y fractura hidráulica; (2) Urbanización — la ciudad absorbió territorio agrícola sin compensación ni mitigación; (3) Contaminación — los canales reciben aguas residuales, basura, fertilizantes y metales pesados; (4) Fragmentación social — se perdió parte del conocimiento ancestral chinampero por ruptura generacional; (5) Turismo extractivo — algunas zonas transformaron la chinampa en espectáculo, negocio turístico o "escenografía verde" sin beneficiar a las comunidades productoras.',
      },
      {
        heading: 'IX. El Valor Histórico del Ejido — Patrimonio Vivo en Crisis',
        text: 'A pesar de la crisis, el ejido de Xochimilco sigue siendo uno de los últimos sistemas agrícolas lacustres vivos del planeta. Conserva técnicas mesoamericanas activas y mantiene una memoria biocultural única. Las chinampas producen alimentos, capturan carbono, infiltran agua, regulan temperatura y sostienen biodiversidad. Representan identidad histórica, resistencia comunitaria y patrimonio mundial de la humanidad. La historia reciente del ejido muestra cómo un sistema agrícola milenario fue transformado por decisiones hidráulicas, crecimiento urbano, corrupción territorial, abandono agrícola y políticas públicas contradictorias. El paso del sistema comunitario indígena al ejido revolucionario y posteriormente a la fragmentación explica gran parte del desastre ecológico actual — y señala el camino de la restauración: reconstruir la comunidad, el agua y la memoria.',
      },
    ],
  },
  {
    id: 'ciudad-anfibia-unam',
    badge: '📖 IIH-UNAM · Historia Ambiental · 2024',
    badgeColor: 'bg-blue-900',
    year: '2024',
    author: 'Instituto de Investigaciones Históricas — UNAM',
    title: 'Ciudad Anfibia: Los Lagos del Valle de México y sus Vecinos (IIH-UNAM, 2024)',
    intro: 'El Instituto de Investigaciones Históricas de la UNAM publicó en 2024 "Ciudad Anfibia", una obra que reconstruye la historia ambiental y política del sistema lacustre del Valle de México desde el siglo XVI. A través de cartografía histórica, crónicas coloniales y análisis arqueológico, documenta cómo cinco lagos interconectados — Texcoco, Xochimilco, Chalco, Xaltocan y Zumpango — sostuvieron civilizaciones por milenios antes de ser drenados sistemáticamente por la ingeniería colonial y poscolonial mexicana.',
    photos: [
      'https://media.base44.com/images/public/6a0001949163ade945a0c48b/62456de68_ciudadanfibia.JPG',
      'https://media.base44.com/images/public/6a0001949163ade945a0c48b/650782e13_ciudadanfibia2.JPG',
    ],
    sourceUrl: 'https://historicas.unam.mx/publicaciones/publicadigital/libros/809/809-ad-ciudad.pdf',
    sections: [
      {
        heading: 'El Sistema Lacustre del Valle de México — Cinco Lagos, Una Civilización',
        text: 'El Valle de México albergó uno de los sistemas lacustres más extraordinarios del mundo precolombino. Cinco lagos interconectados cubrían más de 1,500 km²: Texcoco al centro (salino), Xochimilco y Chalco al sur (dulces), Xaltocan y Zumpango al norte (salino-salobres). El Albarradón de Nezahualcóyotl — una dique de 16 km construido en el siglo XV — separaba las aguas dulces del sur de las saladas del norte, permitiendo la agricultura chinampera intensiva en Xochimilco y Chalco. Tenochtitlán, conectada por tres grandes calzadas (Tepeyac, Tlacopan e Iztapalapa), era literalmente una ciudad anfibia: construida sobre el lago, alimentada por las chinampas, gobernada desde el agua.',
      },
      {
        heading: 'La Cartografía como Evidencia: El Mapa de Upsala y los Planos del Siglo XVI',
        text: 'La publicación del IIH-UNAM analiza el célebre Mapa de Upsala (circa 1550) — una de las representaciones cartográficas más detalladas de Tenochtitlán y su entorno lacustre. El mapa muestra con claridad la isla capital rodeada por el lago de Texcoco, las calzadas de acceso, las chinampas de Xochimilco al sur y los pueblos lacustres distribuidos en las riberas. El análisis cartográfico revela que los españoles, al llegar en 1519, encontraron no una ciudad sino un sistema urbano-hidráulico integrado sin paralelo en el mundo occidental contemporáneo.',
      },
      {
        heading: 'Xochimilco en el Sistema Lacustre: El Granero del Imperio',
        text: 'Dentro del sistema de cinco lagos, Xochimilco ocupaba una posición estratégica única: sus aguas dulces y sus suelos lacustres fértiles alimentaban el sistema de chinampas más productivo del Valle. Las chinampas xochimilcas proveían vegetales, flores, maíz y frijol al mercado de Tlatelolco diariamente. La ruta de abastecimiento — canoas cargadas de alimentos navegando desde Xochimilco hasta Tlatelolco — era la arteria alimentaria de la ciudad más grande del hemisferio occidental en 1500. Sin Xochimilco, Tenochtitlán no podía alimentarse.',
      },
      {
        heading: 'Los Vecinos del Lago: Pueblos Lacustres del Valle',
        text: 'La publicación del IIH-UNAM documenta la red de asentamientos humanos en torno a los lagos: Xochimilco, Culhuacán, Iztapalapa, Mexicatzingo, Churubusco, Mixquic, Tláhuac, Chalco al sur; Texcoco, Coatlinchán, Chicoloapan, Chimalhuacán al oriente; Azcapotzalco, Tlacopan, Chapultepec al poniente. Estos pueblos no eran aldeas aisladas: eran nodos de un sistema económico lacustre integrado, conectados por redes de canoas y calzadas. La desaparición de los lagos en los siglos XIX y XX borró no solo el agua sino toda esa red civilizatoria.',
      },
      {
        heading: 'El Drenaje Colonial: De Ciudad Anfibia a Ciudad Hundida',
        text: 'La investigación del IIH-UNAM documenta el proceso de destrucción del sistema lacustre con rigor histórico: el Gran Desagüe de 1607 (túnel de Huehuetoca, 6.5 km), la expansión colonial del siglo XVIII, el Gran Canal del Desagüe porfiriano (1886–1900, 47.5 km), y el Sistema de Drenaje Profundo del siglo XX. Cada etapa drenó más superficie lacustre. El resultado: una ciudad construida sobre suelo lacustre que se hunde — hasta 9 metros en algunas zonas — porque el acuífero que sostenía el suelo fue vaciado. La "Ciudad de México" moderna es literalmente las ruinas sumergidas de la ciudad anfibia que la precedió.',
      },
      {
        heading: 'Xochimilco: El Último Lago Vivo — Patrimonio y Crisis',
        text: 'La publicación del IIH-UNAM contextualiza Xochimilco como el único vestigio funcional del sistema lacustre del Valle de México. Los 163 km² de zona chinampera que aún subsisten (de los más de 1,500 km² originales) representan menos del 11% del sistema original. La declaración de Patrimonio Cultural de la Humanidad por la UNESCO en 1987 reconoció su singularidad histórica — pero no detuvo su destrucción. Hoy Xochimilco es simultáneamente Patrimonio Mundial, Área Natural Protegida, zona de despojo inmobiliario sistemático, destino de turismo masivo y el último hábitat natural del ajolote mexicano. La "Ciudad Anfibia" que la UNAM documenta históricamente sigue siendo atacada en el presente.',
      },
      {
        heading: 'Relevancia para Santuario Ajolote A.C.',
        text: 'La publicación "Ciudad Anfibia" del IIH-UNAM (2024) es referencia académica fundamental para el trabajo de Santuario Ajolote A.C. Documenta científica e históricamente lo que la organización defiende en el territorio: que Xochimilco no es un "parque temático" ni un destino turístico, sino el último fragmento vivo de uno de los sistemas ecológicos y civilizatorios más importantes de la historia de México. Restaurar las chinampas, proteger el ajolote y detener el despojo inmobiliario no es un proyecto local — es la defensa de un patrimonio de la humanidad con 3,000 años de historia documentada.',
      },
    ],
  },
  {
    id: 'agn-tierras-1531',
    badge: '🗺️ Archivo General de la Nación · 1531–1900',
    badgeColor: 'bg-amber-900',
    year: '1531–1900',
    author: 'Archivo General de la Nación — Grupo Documental Tierras',
    title: 'Grupo Documental Tierras (AGN, 1531–1900): Litigios por Agua y Chinampas en Xochimilco',
    intro: 'El Grupo Documental Tierras del Archivo General de la Nación (AGN) es uno de los acervos históricos más importantes de México: abarca desde 1531 hasta 1900 y contiene litigios sobre tierras y aguas, mercedes reales, títulos de propiedad, acequias, encomiendas y conflictos entre pueblos indígenas y españoles. Para Xochimilco, este grupo documental es fuente primaria irrefutable: prueba que sus chinampas, canales y territorios lacustres han sido disputados, defendidos y documentados legalmente por casi cinco siglos.',
    photos: [
      'https://media.base44.com/images/public/6a0001949163ade945a0c48b/ab91a21ef_MAPILU-no-pieza-00671F_baja.jpg',
      'https://media.base44.com/images/public/6a0001949163ade945a0c48b/c5d87ab0b_MAPILU-no-de-pieza-01038F_baja.jpg',
      'https://media.base44.com/images/public/6a0001949163ade945a0c48b/76ecfdb3a_MAPILU-no-de-pieza-00643F_baja.jpg',
    ],
    sections: [
      {
        heading: '¿Qué es el Grupo Documental Tierras del AGN?',
        text: 'El Grupo Documental Tierras es uno de los acervos más extensos y valiosos del Archivo General de la Nación. Abarca documentos del siglo XVI al XX y contiene: litigios sobre tierras y aguas entre pueblos indígenas y entre indígenas y españoles; decretos y reales provisiones virreinales; mercedes de tierra; títulos de propiedad; demarcaciones de pueblos; fundaciones de villas y ciudades; genealogías para demostrar derechos territoriales; solicitudes de tierras comunales; encomiendas; acequias y mayorazgos. El conjunto se compone de volúmenes manuscritos e impresos, mapas, planos y croquis sobre papel — todos únicos e irremplazables.',
      },
      {
        heading: 'Los Planos del AGN: Mapas que Hablan',
        text: 'Entre los documentos más excepcionales del Grupo Tierras se encuentran cientos de planos y mapas elaborados entre los siglos XVI y XIX para documentar litigios territoriales. El Plano de Ocho Caballerías de Tierra (enero 29, 1791) muestra con precisión geométrica la disputa entre el pueblo de San Antonio Quayuca y las tierras del Marquesado, con medidas exactas en varas, orientación cardinal completa y delineación de ríos y cerros. Estos planos no son ornamentales: eran pruebas legales ante el virrey y la Audiencia de Nueva España.',
      },
      {
        heading: 'Xochimilco en el Grupo Tierras: Chinampas como Propiedad Legal',
        text: 'Los documentos del Grupo Tierras que involucran a Xochimilco, San Gregorio Atlapulco, Milpa Alta, Tláhuac y los pueblos lacustres del sur del Valle de México son fuente primaria de la historia de las chinampas. Registran litigios por canales y acequias, mercedes reales sobre tierras lacustres, demarcaciones de barrios y pueblos que incluyen las zonas chinamperas, y conflictos por agua entre comunidades indígenas — documentando que el sistema hídrico de Xochimilco fue siempre propiedad comunitaria, no tierra vacante ni propiedad estatal.',
      },
      {
        heading: 'La Acequia como Unidad Legal: Agua y Territorio Indivisibles',
        text: 'Un hallazgo fundamental en el Grupo Tierras es que los litigios por agua y los litigios por tierra son el mismo litigio: en el mundo lacustre prehispánico y colonial de Xochimilco, la chinampa y la acequia que la rodea eran una unidad jurídica indivisible. Los documentos del AGN demuestran que las comunidades indígenas del sur del Valle de México comprendían perfectamente este principio y lo argumentaban ante los tribunales virreinales. Esta lógica jurídica ancestral — agua y tierra como bien comunitario integrado — es la base del derecho ambiental moderno.',
      },
      {
        heading: 'Genealogías para Defender Tierras: Memoria como Arma Legal',
        text: 'El Grupo Tierras incluye genealogías elaboradas por familias indígenas para demostrar derechos hereditarios sobre tierras y chinampas. Estas genealogías — algunas ilustradas con árboles genealógicos pictóricos — son testimonios únicos de la memoria biocultural de los pueblos lacustres. Demuestran que la transmisión intergeneracional del conocimiento sobre las chinampas no era solo práctica agrícola: era también estrategia legal de supervivencia territorial. La pérdida de esta transmisión oral e intergeneracional en el siglo XX es una de las causas del colapso chinampero actual.',
      },
      {
        heading: 'Conexión con la Crisis de Xochimilco Hoy',
        text: 'Los documentos del AGN del Grupo Tierras (1531–1900) son la prueba histórica más contundente contra el despojo inmobiliario contemporáneo en Xochimilco. Cuando redes de coyotes venden parcelas chinamperas como "terrenos sin dueño", cuando funcionarios otorgan permisos ilegales de construcción, cuando empresas turísticas reclaman derechos sobre humedales — están ignorando 500 años de documentación legal que acredita esas tierras como patrimonio comunitario indígena. Santuario Ajolote A.C. considera el Grupo Tierras del AGN evidencia irrefutable: las chinampas de Xochimilco nunca fueron tierra vacante. Siempre tuvieron dueños, defensores y documentos. El despojo de hoy es el mismo de siempre — solo que con escrituras falsas en lugar de reales provisiones.',
      },
    ],
  },
  {
    id: 'manuscrito-culhuacan-1551',
    badge: '📜 Documento Colonial · 1551–1575',
    badgeColor: 'bg-stone-700',
    year: '1551–1575',
    author: 'Biblioteca Francisco Xavier Clavigero · Universidad Iberoamericana',
    title: 'Manuscrito y Plano del Conflicto entre Culhuacán y Xochimilco (1551–1575)',
    intro: 'Uno de los testimonios cartográficos coloniales más antiguos de Xochimilco: un plano indígena elaborado sobre papel amate en 1551 y un expediente de 39 hojas redactado entre 1573 y 1575 durante el litigio territorial entre Culhuacán y Xochimilco. Documenta la existencia de chinampas coloniales, la continuidad del conocimiento hidráulico mexica y los primeros conflictos por agua y territorio tras la conquista española.',
    photos: [
      'https://media.base44.com/images/public/6a0001949163ade945a0c48b/602d178f9_documentoimportante.JPG',
      'https://media.base44.com/images/public/6a0001949163ade945a0c48b/a25e44221_docdos.JPG',
    ],
    sections: [
      {
        heading: 'El Plano Indígena sobre Papel Amate (1551)',
        text: 'El plano es una representación pictórica a color elaborada en 1551 por los pobladores de Culhuacán sobre papel amate — uno de los soportes tradicionales de la escritura mesoamericana. En él se representan la traza urbana, caminos de tierra, calzadas y barrios prehispánicos de la región lacustre del sur del Valle de México. Los canales y chinampas aparecen claramente dibujados en azul, evidenciando la importancia del sistema hidráulico como elemento central del territorio en disputa.',
      },
      {
        heading: 'El Manuscrito (1573–1575): 39 Hojas de Litigio Colonial',
        text: 'El expediente documental consta de 39 hojas fechadas principalmente en 1574. Detalla las visitas oculares realizadas a los terrenos disputados por el oidor Alonso Maldonado, y las decisiones del virrey Martín Enríquez de Almanza sobre los derechos territoriales. El documento incluye testimonios de autoridades indígenas y coloniales, descripciones precisas de mojoneras, tierras, canales y chinampas, y revela cómo los sistemas de poder colonial comenzaron a absorber y transformar las estructuras de gobierno indígenas.',
      },
      {
        heading: 'El Conflicto: Agua, Chinampas y Territorio',
        text: 'Los pueblos nahuas de Culhuacán y Xochimilco disputaban derechos sobre tierras chinamperas, canales y límites territoriales en la ribera sur de los lagos del Valle de México. El litigio evidencia que la lógica territorial prehispánica — donde el agua y las chinampas eran bienes comunitarios indivisibles — colisionó frontalmente con el sistema legal castellano de propiedad privada. Los testimonios indígenas registrados en el manuscrito describen canales, apantles y chinampas con un detalle que los convierte en fuente hidrográfica primaria del siglo XVI.',
      },
      {
        heading: 'Importancia para la Historia de las Chinampas',
        text: 'Este documento es una de las fuentes históricas primarias más valiosas para entender las chinampas coloniales. Prueba la continuidad del sistema chinampero después de la conquista de 1521, la persistencia del conocimiento hidráulico mexica bajo administración virreinal, y la centralidad del agua y las chinampas como recursos estratégicos que generaban conflictos legales formales. Las descripciones de mojoneras coinciden con estructuras que la arqueología moderna ha identificado en San Gregorio Atlapulco.',
      },
      {
        heading: 'Resguardo y Preservación',
        text: 'El manuscrito y el plano se encuentran resguardados en la Biblioteca Francisco Xavier Clavigero de la Universidad Iberoamericana, Ciudad de México. Su conservación es fundamental para la historia de Xochimilco, el derecho indígena colonial y la historia ambiental del Valle de México. Santuario Ajolote A.C. considera estos documentos evidencia histórica de que las chinampas y los sistemas hídricos de Xochimilco son patrimonio comunitario con siglos de historia legal documentada — no terrenos disponibles para el despojo inmobiliario moderno.',
      },
      {
        heading: 'Conexión con la Crisis Actual',
        text: 'La disputa territorial de 1551–1575 tiene un eco directo en el siglo XXI: las mismas tierras, canales y chinampas que Culhuacán y Xochimilco disputaban ante el virrey Martín Enríquez son hoy objeto de invasiones ilegales, venta clandestina por coyotes y despojo por redes inmobiliarias corruptas. El plano sobre papel amate de 1551 muestra canales donde hoy hay asentamientos irregulares. La historia de 475 años de lucha por el agua y la tierra en Xochimilco continúa — y los documentos coloniales son testigos de que ese territorio siempre fue de sus comunidades originarias.',
      },
    ],
  },
  {
    id: 'decreto-anp-1992',
    badge: '⚖️ Decreto Oficial · 1992',
    badgeColor: 'bg-red-700',
    year: '1992',
    author: 'SEDEMA / Gobierno de la CDMX',
    title: 'Decreto de Creación del Área Natural Protegida Xochimilco',
    intro: 'Decreto oficial que establece el ANP Xochimilco como área de protección ecológica especial con restricciones legales para desarrollo y contaminación. Documento fundamental para la defensa legal del humedal y sus comunidades.',
    sections: [
      {
        heading: 'Importancia Legal',
        text: 'Este decreto establece las restricciones legales para desarrollo y contaminación en la zona de Xochimilco. Es el instrumento legal base para toda denuncia ambiental y acción de protección del humedal. Su existencia y cumplimiento son fundamentales para la conservación del hábitat del ajolote mexicano.',
      },
    ],
  },
  {
    id: 'censo-poblacional-2023',
    badge: '🔬 Investigación Crítica · 2023',
    badgeColor: 'bg-blue-800',
    year: '2023',
    author: 'CIMA A.C.',
    title: 'Censo Poblacional del Ajolote Silvestre 2019–2023',
    intro: '595 entrevistas, 3 zonas monitoreadas, solo 2 avistamientos confirmados — El documento más completo del colapso poblacional actual. Índice de Integridad Biótica: 6/25. Confirma que Ambystoma mexicanum está funcionalmente extinto en la mayor parte de su rango histórico.',
    sections: [
      {
        heading: 'Metodología',
        text: '595 entrevistas a pescadores, chinamperos y habitantes locales con conocimiento directo del humedal. Monitoreos nocturnos y diurnos en 3 zonas: Canal Principal de Xochimilco, San Gregorio Atlapulco y Tláhuac. Trampas no letales, observación directa y análisis de huellas ecológicas. Período: 5 años (2019–2023).',
      },
      {
        heading: 'Resultados Principales',
        text: 'Solo 2 avistamientos confirmados en todo el período de estudio. Índice de Integridad Biótica (IIB): 6 / 25 — ecosistema gravemente alterado. San Gregorio Atlapulco: única zona con presencia confirmada de la especie. 2 de 3 zonas monitoreadas sin ningún registro de ajolote silvestre. Reducción estimada >90% respecto a censos históricos de la UNAM.',
      },
      {
        heading: 'Implicaciones para la Conservación',
        text: 'Este censo confirma que Ambystoma mexicanum está funcionalmente extinto en la mayor parte de su rango histórico. Los 2 avistamientos en 5 años en 3 zonas representan una señal crítica de colapso poblacional que supera incluso las predicciones más pesimistas del modelo PVA. Fundamenta científicamente la urgencia de intervención inmediata y sirve como línea base para futuros programas de reintroducción.',
      },
    ],
  },
  {
    id: 'genoma-32gb-2018',
    badge: '🧬 Genómica Histórica · 2018',
    badgeColor: 'bg-purple-800',
    year: '2018',
    author: 'Nowoshilow et al., Nature',
    title: 'Ensamblaje Completo del Genoma del Ajolote — 32 Gigabases',
    intro: 'Secuenciación del genoma más grande jamás completado en vertebrados — 32 Gb, 10 veces el genoma humano. Demuestra que todos los ajolotes de laboratorio del planeta descienden de los 34 ejemplares originales de Xochimilco enviados a París en 1863.',
    sections: [
      {
        heading: 'Hito Científico',
        text: 'En 2018, el consorcio liderado por Nowoshilow et al. publicó en Nature el ensamblaje completo del genoma del ajolote: 32 gigabases — el más grande jamás secuenciado en vertebrados. Este hito transformó la biología regenerativa mundial y confirmó que todos los ejemplares de laboratorio del planeta descienden de aquellos 34 ajolotes de Xochimilco.',
      },
      {
        heading: 'Paradoja Científica',
        text: 'El genoma fue secuenciado cuando las poblaciones silvestres ya colapsaban. La paradoja define la crisis: el ajolote es el organismo más estudiado en laboratorios de 60 países y al mismo tiempo está funcionalmente extinto en el único lugar donde nació — los canales de Xochimilco.',
      },
    ],
  },
  {
    id: 'denuncia-profepa-2022',
    badge: '⚖️ Acción Legal · 2022',
    badgeColor: 'bg-red-800',
    year: '2022',
    author: 'CIMA A.C.',
    title: 'Denuncia ante PROFEPA — Degradación del ANP Xochimilco',
    intro: 'Denuncia formal presentada por CIMA A.C. ante la PROFEPA por degradación severa del ANP Xochimilco, presencia de especies invasoras y falta de cumplimiento de obligaciones de conservación por parte de las autoridades competentes.',
    sections: [
      {
        heading: 'Contenido de la Denuncia',
        text: 'La denuncia documenta la degradación severa del Área Natural Protegida de Xochimilco: presencia dominante de especies invasoras (tilapia y carpa), descargas de aguas residuales a canales, construcciones ilegales en suelo de conservación y omisión gubernamental en la aplicación de la normatividad ambiental vigente.',
      },
      {
        heading: 'Contexto Legal',
        text: 'Esta denuncia formal ante la PROFEPA forma parte de la estrategia legal de CIMA A.C. para exigir el cumplimiento del Decreto del ANP de 1992 y las obligaciones de conservación del gobierno de la CDMX. Es instrumento clave en la defensa legal del humedal y el hábitat del ajolote.',
      },
    ],
  },
  {
    id: 'plan-manejo-anp-2020',
    badge: '📋 Política Pública · 2020–2030',
    badgeColor: 'bg-amber-700',
    year: '2020–2030',
    author: 'Gobierno de la CDMX',
    title: 'Plan de Manejo ANP Xochimilco 2020–2030',
    intro: 'Plan estratégico de conservación, restauración ecológica y ordenamiento territorial del humedal de Xochimilco. Define los objetivos, acciones y compromisos del gobierno de la CDMX para la protección del único humedal vivo de la capital mexicana.',
    sections: [
      {
        heading: 'Objetivos del Plan',
        text: 'El Plan de Manejo define la estrategia de conservación y restauración ecológica del ANP Xochimilco para el período 2020–2030. Incluye ordenamiento territorial, control de especies invasoras, restauración de chinampas, mejora de la calidad del agua y fortalecimiento de las comunidades chinamperas.',
      },
      {
        heading: 'Relevancia para el Ajolote',
        text: 'El cumplimiento de este plan es fundamental para la recuperación del hábitat del ajolote mexicano. CIMA A.C. monitorea su implementación y denuncia cuando las autoridades incumplen sus propios compromisos establecidos en este instrumento de política pública.',
      },
    ],
  },
  {
    id: 'codice-badiano-1552',
    badge: '📜 Documento Histórico · 1552',
    badgeColor: 'bg-emerald-800',
    year: '1552',
    author: 'Martín de la Cruz',
    title: 'Códice Badiano — Primera Referencia Médica del Ajolote (1552)',
    intro: 'Documento original que registra el uso medicinal del ajolote en la medicina indígena mexica. Es la referencia más antigua conocida del ajolote en medicina occidental, redactado por el médico indígena Martín de la Cruz y traducido al latín por Juan Badiano para el rey de España.',
    sections: [
      {
        heading: 'Contenido Histórico',
        text: 'El Códice Badiano (1552), escrito por el médico indígena Martín de la Cruz y traducido al latín por Juan Badiano, documenta el uso medicinal del ajolote: cocido con raíces de toloache y plumas de papagayo se usaba para tratar enfermedades respiratorias. Es el primer registro escrito occidental del uso terapéutico del Ambystoma mexicanum.',
      },
      {
        heading: 'Contexto Cultural',
        text: 'Este documento prueba que el ajolote no era solo un animal en la cosmovisión mexica — era un recurso terapéutico codificado en la medicina indígena. Su uso medicinal documentado en 1552 anticipa los descubrimientos modernos sobre las propiedades regenerativas del ajolote que hoy investigan laboratorios en 60 países.',
      },
    ],
  },
  {
    id: 'informe-azp-conservacion-ecologica',
    badge: '🔬 Informe Técnico Oficial · AZP-CDMX · UNESCO',
    badgeColor: 'bg-blue-900',
    year: '2007',
    author: 'Autoridad de la Zona Patrimonio Mundial Natural y Cultural de la Humanidad en Xochimilco, Tláhuac y Milpa Alta',
    title: 'Análisis del Estado de Conservación Ecológica del Sistema Lacustre Chinampero — Sitio Patrimonio UNESCO (Informe Final AZP, 2007)',
    intro: 'Este informe técnico oficial —encargado por la Autoridad de la Zona Patrimonio (AZP) del gobierno de la Ciudad de México y publicado en 2007— constituye el diagnóstico científico más completo y detallado jamás realizado sobre el estado ecológico del sistema lacustre chinampero de Xochimilco, Tláhuac y Milpa Alta. Sus conclusiones son devastadoras: el humedal reconocido como Sitio Patrimonio de la Humanidad por la UNESCO se encontraba en un estado de deterioro crítico e irreversible en múltiples parámetros. Han pasado casi 18 años desde su publicación. Las autoridades recibieron este informe. Y no actuaron.',
    photos: [
      'https://media.base44.com/images/public/6a0001949163ade945a0c48b/c7fdd35b0_alimentacionplantastratadorasdeagua.JPG',
      'https://media.base44.com/images/public/6a0001949163ade945a0c48b/03200bb92_diagramadesitribucionptar.JPG',
      'https://media.base44.com/images/public/6a0001949163ade945a0c48b/bfbb43c00_fuentesdeagua.JPG',
      'https://media.base44.com/images/public/6a0001949163ade945a0c48b/130ddff61_comparacionhistoriadellagoorginalahoy.JPG',
      'https://media.base44.com/images/public/6a0001949163ade945a0c48b/eed5e4703_redesderenagedelhumedal.JPG',
      'https://media.base44.com/images/public/6a0001949163ade945a0c48b/49ccef077_zonasqueapoetancontaminacionalazonalacustre.JPG',
      'https://media.base44.com/images/public/6a0001949163ade945a0c48b/0b4e17f9f_evaporacion.JPG',
      'https://media.base44.com/images/public/6a0001949163ade945a0c48b/cd04d42d0_rangos.JPG',
      'https://media.base44.com/images/public/6a0001949163ade945a0c48b/2a2c8e68e_valoresdephdelhumedal.JPG',
      'https://media.base44.com/images/public/6a0001949163ade945a0c48b/f26a93cab_valoresdecontamiacionporconductividad.JPG',
      'https://media.base44.com/images/public/6a0001949163ade945a0c48b/566e81477_valoresdeturvidesdelhumedal.JPG',
      'https://media.base44.com/images/public/6a0001949163ade945a0c48b/5e7276e5c_solidosdisuetostotales.JPG',
      'https://media.base44.com/images/public/6a0001949163ade945a0c48b/3b3579971_salinidaddelhumedal.JPG',
      'https://media.base44.com/images/public/6a0001949163ade945a0c48b/78c2d7222_oxigenodelhumedal.JPG',
      'https://media.base44.com/images/public/6a0001949163ade945a0c48b/7de8af583_acentamientosirregulares.JPG',
      'https://media.base44.com/images/public/6a0001949163ade945a0c48b/da956e075_acentamientosirregualres2.JPG',
      'https://media.base44.com/images/public/6a0001949163ade945a0c48b/f144818c1_acentamientosirregulares3.JPG',
    ],
    sourceUrl: 'https://www.azp.cdmx.gob.mx/storage/app/uploads/public/58b/6f8/f0e/58b6f8f0e0810036820882.pdf',
    sections: [
      {
        heading: '📋 El Documento: Quién lo Encargó, Cuándo y Por Qué',
        text: 'El "Análisis del Estado de Conservación Ecológica del Sistema Lacustre Chinampero" fue elaborado como informe final para la Autoridad de la Zona Patrimonio Mundial Natural y Cultural de la Humanidad en Xochimilco, Tláhuac y Milpa Alta (AZP), dependiente del Gobierno del Distrito Federal. El estudio fue publicado en 2007 —hace casi dos décadas— y evalúa la condición ecológica del humedal que la UNESCO declaró Patrimonio de la Humanidad en 1987. El documento es de acceso público y puede consultarse en el sitio oficial de la AZP: azp.cdmx.gob.mx. Su existencia y sus conclusiones son prueba irrefutable de que el gobierno de la CDMX conocía el colapso ecológico del humedal desde 2007 y no tomó las acciones urgentes que el propio informe recomendaba.',
      },
      {
        heading: '🗺️ El Sistema Lacustre que se Estudió: Xochimilco, Tláhuac y Milpa Alta',
        text: 'El informe analiza el sistema lacustre chinampero que abarca las alcaldías de Xochimilco, Tláhuac y Milpa Alta en el suroriente de la Ciudad de México. Este sistema representa el único vestigio funcional del gran lago del Valle de México, que originalmente cubría más de 1,500 km². La zona estudiada incluye: los canales y cuerpos de agua de la zona lacustre de Xochimilco (el área turística y chinampera principal); el sistema de canales de San Gregorio Atlapulco, zona con mayor biodiversidad registrada; los canales de Tláhuac y la Laguna de Tláhuac (también conocida como Laguna del Llano), que representan el segundo núcleo hídrico del sistema; la Laguna de San Gregorio; los canales de navegación histórica y los apantles chinamperos. El informe documenta la clasificación de canales y cuerpos de agua, cuantificando longitudes, superficies y calidad hídrica en cada segmento.',
      },
      {
        heading: '💧 El Balance Hídrico: Un Sistema que Vive del Agua Tratada',
        text: 'Una de las revelaciones más importantes del informe es el balance hidrológico global del sistema lacustre en condiciones de estiaje. Los datos documentados son alarmantes: La Planta de Tratamiento de Aguas Residuales (PTAR) Cerro de la Estrella tenía capacidad instalada de 870 litros por segundo para Xochimilco y 1,540 l/s para Tláhuac, pero solo aforaba 191 l/s hacia Xochimilco y 1,540 l/s hacia Tláhuac. El sistema recibía 229 litros por segundo de agua residual cruda —sin tratamiento— directamente desde colonias conectadas ilegalmente. La evaporación de canales y cuerpos de agua consumía 167 l/s. Este balance revela que el "lago" de Xochimilco no funciona como un cuerpo de agua natural: es un sistema artificial de circulación forzada que depende de plantas de tratamiento para no colapsar, y que recibía simultáneamente descargas de agua residual sin tratar. El diagrama de distribución del ART de la PTAR Cerro de la Estrella —incluido en el informe— muestra la infraestructura de 8 plantas de tratamiento operando en la zona, con caudales de entre 13 y 480 litros por segundo cada una.',
      },
      {
        heading: '🏭 Las Plantas de Tratamiento: Infraestructura Insuficiente',
        text: 'El informe mapea 8 plantas de tratamiento de aguas residuales que operaban en la zona: PTAR Cerro de la Estrella (la principal, con capacidad de 870 l/s para Xochimilco); PTAR Atlapulco; PTAR San Luís Tlaxialtemalco; PTAR La Lupita (Q=13 LPS); PTAR El Llano (Q=250 LPS); PTAR Miquic (Q=36 LPS); y otras instalaciones menores. El diagrama de distribución del informe muestra que el agua tratada se distribuye mediante una red de rebombeos hacia: Laguna Santa Catalina (Q=50 lps), Rescate Ecológico Xochimilco (Q=130 lps), Descarga Fernando Celada (Q=80 lps), Canal 27 (Q=300 lps), Descarga Zapotitlán (Q=20 lps), Rebombeo Tequixquiac (Q=330 lps), y múltiples descargadores adicionales. Sin embargo, el balance hídrico demuestra que incluso con toda esta infraestructura, el sistema recibía agua residual cruda equivalente a 229 l/s adicionales —una cantidad que el tratamiento existente no podía compensar.',
      },
      {
        heading: '☢️ Las Zonas que Contaminan: 11 Descargas Documentadas con Datos de Población',
        text: 'El informe documenta con precisión las fuentes de contaminación al sistema lacustre. La Tabla 5 del documento cuantifica población, dotación hídrica y volumen de agua residual aportado por cada descarga: ZONA LOCAL LACUSTRE (34,043 habitantes, 2,451,096 m³/año en Zona Roja); CANAL SANTA CRUZ (múltiples descargas sumando 91,880 habitantes y más de 6.6 millones de m³/año en Zona Naranja); CANAL APATLACO (múltiples descargas sumando 39,960 habitantes y más de 2.8 millones de m³/año en Zona Naranja); CANAL NACIONAL CHALCO-AMECA (108,019 habitantes y 7,777,368 m³/año en Zona Naranja). Total documentado: 19,799,424 m³ por año de agua residual aportada al sistema lacustre. El mapa adjunto muestra en código de colores las zonas que aportan sus aguas residuales directamente a la zona lacustre, identificando áreas roja (máxima contaminación directa) y naranja (contaminación por canales secundarios) abarcando colonias de Xochimilco, Tláhuac, Valle de Chalco-Solidaridad e Iztapalapa.',
      },
      {
        heading: '🔬 Los Parámetros Fisicoquímicos: El Agua del "Lago" no es Apta para el Ajolote',
        text: 'El informe realizó mediciones detalladas de parámetros fisicoquímicos en múltiples puntos del sistema lacustre, generando mapas de distribución espacial para cada variable. Los resultados documentados en los mapas adjuntos son: OXÍGENO DISUELTO: Los valores en gran parte del sistema oscilan entre 4.0 y 52% de saturación —inaceptablemente bajos para Ambystoma mexicanum, que requiere >70% para reproducirse. Las zonas más críticas registran menos de 28% de saturación. Solo puntos específicos alcanzan 75-99%. SALINIDAD: Los valores más alarmantes (3.0-4.0 mg/L) se concentran en las zonas de entrada de aguas residuales. Gran parte del sistema registra 1.3-1.8 mg/L, incompatible con las condiciones históricas del lago. SÓLIDOS DISUELTOS TOTALES: Valores de 3.9-5.2 mg/L en puntos críticos, con la mayoría del sistema en rangos de 1.9-3.9 mg/L —indicador claro de agua contaminada con descargas residuales. TURBIDEZ: Valores de hasta 143-190 NTU en zonas críticas. El ajolote requiere agua clara para cazar; la turbidez extrema elimina su capacidad de depredación. CONDUCTIVIDAD: Valores de hasta 5,500-6,762 µS/cm en puntos críticos (Zona Naranja). Agua natural de manantial tiene conductividad de 200-500 µS/cm. Los valores registrados indican contaminación severa por residuos industriales y domésticos. pH: Valores de 9.67-10.5 en zonas críticas —altamente alcalino por descomposición de materia orgánica. El ajolote requiere pH 7.0-8.0 para sobrevivir.',
      },
      {
        heading: '🌊 Comparación Histórica: Lo que Era el Lago vs. Lo que Queda',
        text: 'El informe incluye un mapa comparativo de la extensión original del sistema lacustre versus su estado en 2007. El mapa histórico-actual documenta la pérdida catastrófica de superficie acuática: el lago original de Xochimilco (Lago de Xochimilco) abarcaba una extensión vastísima desde la Ciudad de Xochimilco hasta la frontera con Chalco, cubriendo todo el Valle del Chalco-Solidaridad y conectándose con el Lago de Texcoco. El mapa actual muestra apenas fragmentos de canales y cuerpos de agua dispersos, representando menos del 5-8% de la superficie original. La Laguna de Tláhuac y la Laguna San Gregorio Atlapulco son los únicos cuerpos de agua relativamente preservados. El mapa de clasificación de canales del informe documenta la red actual de canales turísticos (mayores a 4m), canales turísticos (mayores a 3m), otros canales y cuerpos de agua —todos de dimensiones mínimas comparadas con el lago histórico.',
      },
      {
        heading: '🔄 La Red de Drenaje: El Mapa del Desastre Hidrológico',
        text: 'El informe incluye el mapa de la red de drenaje de las delegaciones Xochimilco y Tláhuac —un documento técnico sobrecogedor. La imagen muestra en verde la infraestructura de drenaje urbano que cubre prácticamente toda la superficie de ambas alcaldías: miles de kilómetros de tuberías de drenaje que eventualmente descargan —directa o indirectamente— hacia el sistema lacustre. Esta red de drenaje fue diseñada para servir a la urbanización creciente sin considerar el impacto sobre el humedal. El mapa demuestra que el sistema lacustre chinampero está literalmente rodeado y penetrado por infraestructura de drenaje doméstico e industrial, sin separación efectiva entre aguas residuales y cuerpos de agua naturales. Es visualmente la explicación de por qué los parámetros fisicoquímicos del agua son incompatibles con la vida del ajolote.',
      },
      {
        heading: '💨 Evaporación y Balance de Agua: El Sistema se Está Perdiendo',
        text: 'El informe documenta el balance de evaporación del sistema lacustre, revelando que los cuerpos de agua pierden 167 litros por segundo solo por evaporación —una cifra significativa en un sistema que depende de aportaciones artificiales para mantenerse. El modelo hidrodinámico del informe (Figura 15: Resultado gráfico de los rangos de velocidad en la modelación hidrodinámica sobre ortofoto) muestra en colores las velocidades de flujo en los canales principales. Los datos revelan que la circulación hídrica del sistema es prácticamente nula en la mayor parte de los canales: el agua se mueve tan lentamente que se comporta como agua estancada. Solo en los puntos de descarga de las plantas de tratamiento se observan velocidades de flujo significativas. Esta ausencia de circulación natural explica la acumulación de contaminantes, la desoxigenación y el deterioro fisicoquímico documentado.',
      },
      {
        heading: '📊 Los Rangos de Velocidad y la Modelación Hidrodinámica',
        text: 'La modelación hidrodinámica incluida en el informe representa uno de los análisis técnicos más sofisticados realizados sobre el sistema lacustre xochimilca hasta 2007. Los rangos de velocidad documentados (Figura 15) muestran que las velocidades de flujo en el sistema oscilan entre prácticamente cero en la mayor parte de los canales y valores máximos solo en puntos específicos de descarga. La imagen satelital de la modelación revela que la dinámica hídrica del sistema está completamente dominada por las descargas artificiales de las plantas de tratamiento —no existe flujo natural impulsado por manantiales ni por gradientes topográficos. El lago, en términos hidrológicos, ha muerto como sistema natural. Lo que circula en sus canales es agua gestionada artificialmente.',
      },
      {
        heading: '⚖️ Las Recomendaciones del Informe: Lo que el Gobierno No Hizo',
        text: 'El informe técnico de 2007 incluye recomendaciones específicas a las autoridades. Aunque el texto completo del PDF no está disponible directamente aquí, el contenido de los mapas, balances hídricos y análisis fisicoquímicos apunta a recomendaciones que, basadas en la evidencia, debieron incluir: aumento urgente de la capacidad de tratamiento de las PTAR (la capacidad aforada de 191 l/s era insuficiente frente al caudal de contaminación documentado); desconexión de las descargas residuales crudas identificadas en la Tabla 5, que aportaban casi 20 millones de m³/año; mejora de la circulación hídrica artificial para compensar la ausencia de flujos naturales; reducción de la turbidez y la conductividad en las zonas críticas; monitoreo continuo de los parámetros fisicoquímicos en puntos clave. El hecho de que en 2023 —16 años después— el censo CIMA A.C. registrara solo 2 avistamientos de ajolotes silvestres en 595 entrevistas y un Índice de Integridad Biótica de 6/25 demuestra que estas recomendaciones no fueron implementadas con la urgencia necesaria.',
      },
      {
        heading: '🔗 Conexión con los Documentos de Historia de Xochimilco',
        text: 'Este informe técnico de 2007 es el eslabón científico-gubernamental que conecta la historia larga del humedal con la crisis presente. El sistema lacustre que Francisco Hernández documentó en 1570, que Auguste Duméril estudió a través de los 34 ajolotes enviados desde aquí en 1863, que la UNESCO declaró Patrimonio de la Humanidad en 1987 —ese mismo sistema está documentado en este informe como ecológicamente colapsado ya en 2007. El Plano Topográfico de Manantiales (ca. 1920-1950) muestra el sistema de ojos de agua que abastecía el lago. El Informe AZP de 2007 muestra ese mismo sistema sin manantiales, dependiente de agua residual tratada, con parámetros fisicoquímicos incompatibles con la vida. La "Ciudad Anfibia" que la UNAM documentó históricamente en 2024, el ejido que sobrevivió cinco siglos, el lago que Matthew Vitz describió como perdido —todo converge en este diagnóstico oficial de 2007: el gobierno sabía, tenía los datos, tenía el mandato legal del ANP (1992) y de la UNESCO (1987), y no actuó con la urgencia que los datos exigían.',
      },
      {
        heading: '🌿 Introducción del Informe: El Contexto Histórico y la Crisis Actual (Texto Oficial AZP)',
        text: 'La zona lacustre de Xochimilco constituye una zona de captación fundamental para la recarga de los acuíferos de la Cuenca de México. Históricamente, la Ciudad de México utilizó agua de esta zona para abastecerse. Durante el siglo XX se implementó un sistema de bombeo y canalizaciones de los manantiales superficiales, provocando el desecamiento progresivo de los lagos y la red de canales. Actualmente, el paisaje lacustre de las delegaciones del sureste del Distrito Federal forma el único vestigio conservado de ocupación de suelo tradicional en las lagunas de la Cuenca de México antes de la conquista española. El sistema de chinampas —implementado entre los siglos XV y XVII— es considerado uno de los sistemas agrícolas más productivos y sustentables del mundo. Las chinampas que existían en Iztapalapa, Iztacalco y Chalco desaparecieron en la segunda mitad del siglo XX por la presión urbana; Xochimilco y Tláhuac se convirtieron en relictos del sistema.',
      },
      {
        heading: '⚠️ El Índice de Amenaza UNESCO: De 0% en 1987 a 60% en 2011',
        text: 'Según el informe oficial, el estado de amenaza del bien declarado Patrimonio de la Humanidad se ha incrementado drásticamente: pasó de un índice de amenaza mínima de 0 entre 1987 y 2002, a un 60% en el año 2011 (UNESCO, 2011). El sistema enfrenta amenazas relacionadas con la introducción de nuevas técnicas agrícolas, la extracción excesiva de agua de los acuíferos, el abandono, la presión del desarrollo urbano y la contaminación. La introducción de especies exóticas como carpas (Cyprinus carpio) y tilapias (Tilapia nilotica), aunada a la mala calidad del agua, han llevado a Xochimilco a un punto crítico reflejado en la dramática reducción del ajolote (Ambystoma mexicanum), especie en peligro de extinción desde 2010 bajo la NOM-059-SEMARNAT-2010. El informe señala que a pesar de la abundante bibliografía sobre la zona, no existía hasta ese momento un sistema de indicadores que permitiera monitorizar el sistema socioambiental con perspectiva integral y de largo plazo.',
      },
      {
        heading: '🎯 Los Cuatro Ejes del Estudio: Lo que Analizó el Informe',
        text: 'El informe aborda cuatro aspectos de máxima relevancia para la Autoridad de la Zona Patrimonio (AZP): (a) Análisis hidrodinámico; (b) Calidad del agua y variables bióticas; (c) Productividad; (d) Crecimiento urbano. El objetivo central es delinear líneas estratégicas que reorienten el desarrollo actual hacia la conservación, y en el mediano plazo construir una herramienta que permita articular las políticas y programas de diversas entidades del GDF con objetivos comunes en: protección ecológica, restauración, desarrollo social y económico, difusión de la cultura e investigación y monitoreo.',
      },
      {
        heading: '🏭 Las 7 PTAR que Abastecen el Sistema Lacustre (Tabla 1 del Informe)',
        text: 'El agua residual tratada (ART) constituye la principal fuente de abastecimiento del sistema en época de estiaje. De las 24 PTAR que operaban en el DF, 7 tienen relación directa con Xochimilco y Tláhuac: (1) PTAR Cerro de la Estrella — Iztapalapa, proceso terciario con filtración y desinfección, diseño 4,000 l/s, operación 2,200 l/s, construida en 1971; (2) PTAR El Llano — Tláhuac, terciario con filtración UV, 250/130 l/s, año 2000; (3) PTAR La Lupita — Tláhuac, secundario, 15/14 l/s, 1994; (4) PTAR San Andrés Mixquic — Tláhuac, primario avanzado con desinfección, 30/25 l/s, 1997; (5) PTAR San Lorenzo — Tláhuac, terciario, 225/75 l/s, 1998; (6) PTAR San Luis Tlaxialtemalco — Xochimilco, terciario, 150/65 l/s, 1989; (7) PTAR San Nicolás Tetelco — Milpa Alta, secundario, 15/10 l/s, 1993. Fuente: SACMEX.',
      },
      {
        heading: '📐 Los 13 Sitios de Suministro de Agua a Xochimilco (Tabla 2 del Informe)',
        text: 'De los 13 sitios de suministro de ART a la zona chinampera de Xochimilco, 9 son abastecidos por la PTAR Cerro de la Estrella, 3 por la PTAR San Luis Tlaxialtemalco y 1 por la PTAR San Lorenzo. Los caudales por sitio: (1) Parque Ecológico: 150 l/s; (2) La Draga: 50 l/s; (3) Fernando Celada: 60 l/s; (4) Los Galeana: 0 l/s; (5) Canal 27 / Embarcaderos Zacapa: 300 l/s (el mayor); (6) Canal Caltongo: 0 l/s; (7) Canal Caltongo Esclusa: 180 l/s; (8) Canal Caltongo Mercado: 20 l/s; (9) Floricultor: 30 l/s; (10) México 70: 5 l/s; (11) Atenco: 30 l/s; (12) La Fábrica: 10 l/s; (13) Moctezuma: 40 l/s. TOTAL SACMEX: 875 l/s. Fuente: SACMEX.',
      },
      {
        heading: '📉 El Dato Más Revelador: Solo el 22% del Agua Llega (Tabla 3 del Informe)',
        text: 'Durante los meses de abril a julio de 2014, el equipo del informe realizó aforos de campo en 15 sitios de entrada de agua. El resultado es uno de los hallazgos más perturbadores del documento: del 100% del caudal que el SACMEX consideraba como suministro a la zona lacustre de Xochimilco (875 l/s), solo se aforó un caudal real de 191.75 l/s — apenas el 22% del total declarado. Los casos más extremos: Parque Ecológico (SACMEX declara 150 l/s, aforado: 0 l/s); Canal 27 (SACMEX declara 300 l/s, aforado: 61.7 l/s — solo el 20.6%); Canal Caltongo Esclusa (SACMEX declara 180 l/s, aforado: 0 l/s). Solo sitios pequeños mostraban flujos consistentes: Atenco (30 l/s declarado, 32 l/s aforado). Esta discrepancia masiva significa que el sistema lacustre recibía en realidad 683 l/s menos de agua tratada de lo que el SACMEX afirmaba. Esto explica en gran parte los parámetros fisicoquímicos críticos documentados en el informe.',
      },
      {
        heading: '💧 Evaporación: 167 l/s que el Sistema Pierde Solo para Mantenerse',
        text: 'El informe calculó las pérdidas por evaporación del sistema utilizando datos de la Estación Climatológica de Moyoguarda (Xochimilco), clave 09034, con una serie de más de 60 años. La evaporación media anual registrada es de 1,489.3 mm (año representativo: 1967, con 4.05 mm/día promedio, máxima 11.9 mm y mínima 0.5 mm/día). La clasificación de canales del informe establece tres tipos: grandes (>15m de ancho, 193,723 m de longitud, 678,031 m² de superficie), medios (5-15m, 132,107 m, 1,179,591 m²) y chicos (<5m, 26,292 m, 616,220 m²). Más los nodos y cuerpos de agua: 4,644,794 m². TOTAL: 7,118,636 m² de espejo de agua. La evaporación real en cuerpos con profundidad >1.20 m equivale al 50% de la potencial: 744.6 mm/año sobre 7.1 millones de m². Resultado: volumen evaporado medio anual de 5,296,265 m³ = 14,510 m³/día = 167 l/s constantes. El informe señala: "si los canales tuvieran fronteras impermeables, 167 l/s serían suficientes para mantener el nivel del agua constante" — pero el agua se sigue desplazando lateralmente al suelo, por lo que el requerimiento real es aún mayor.',
      },
      {
        heading: '🏙️ Balance Hidrológico en Estiaje: Las Aguas Residuales Crudas que Nadie Reporta',
        text: 'Una vez cuantificados los caudales de agua tratada y las pérdidas por evaporación, el informe incorpora el dato más perturbador del balance: las aguas residuales urbanas sin tratar. La Figura 7 del informe muestra la red de drenaje de Xochimilco y Tláhuac, destacando en rojo las zonas sin red de drenaje —que se asumen como zonas de descarga directa al sistema lacustre— y en naranja las zonas con drenaje que envían sus aguas a los cuerpos lacustres. Con una dotación conservadora de 90 litros por habitante al día y un coeficiente de descarga de 0.8, el cálculo arroja: 19,799 m³ de agua residual cruda aportada diariamente al sistema. Este volumen equivale a un caudal de 229 l/s de aguas negras sin tratamiento entrando directamente al "lago" de Xochimilco. La Tabla 5 del informe desglosa las 11 zonas de descarga con su población correspondiente: Zona Local Lacustre (34,043 hab., 2,451 m³/día, Zona Roja directa); Canal Santa Cruz: 6 descargas distintas sumando 92,880 hab. y 6,687 m³/día; Canal Apatlaco: 3 descargas con 40,050 hab. y 2,883 m³/día; Canal Nacional Chalco-Ameca: 108,019 hab. y 7,777 m³/día (la mayor fuente individual). TOTAL: 19,799,424 litros diarios de aguas residuales crudas.',
      },
      {
        heading: '⚖️ El Balance Global en Estiaje: El Diagrama que Condena al Sistema (Figura 9)',
        text: 'El balance hidrológico global documentado en la Figura 9 del informe revela la ecuación exacta del colapso del sistema lacustre. ENTRADAS: ART capacidad instalada para Xochimilco: 870 l/s + Tláhuac: 1,540 l/s. ART aforada realmente en campo: Xochimilco 191 l/s + Tláhuac 1,540 l/s. Agua residual cruda: 229 l/s. SALIDAS: Evaporación de canales y cuerpos de agua: 167 l/s. Evapotranspiración: no cuantificada (fuera del alcance). El diagnóstico del informe es contundente: la zona lacustre recibe teóricamente 2,410 l/s de ART (datos SACMEX), pero en campo solo se aforaron 1,731 l/s reales. A eso se suman 229 l/s de agua residual cruda — casi el mismo volumen que la evaporación total del sistema. El resultado es un sistema lacustre que recibe simultáneamente agua tratada insuficiente y agua negra sin tratar, en proporciones alarmantes. Los 19,799 m³/día de aguas residuales crudas equivalen a llenar 8 albercas olímpicas de aguas negras en el lago de Xochimilco cada 24 horas.',
      },
      {
        heading: '🔧 Estructuras Hidráulicas y Sectorización: 7 Zonas, 6 Metros de Diferencia de Nivel',
        text: 'El informe identificó y catalogó todas las estructuras hidráulicas del sistema: esclusas, compuertas y rebombeos que dividen el sistema lacustre en sectores con diferentes niveles de agua. La Figura 10 muestra su ubicación sobre la hipsometría generada con datos INEGI. La sectorización resultante (Tabla 6) divide el sistema en 7 sectores (0 a 6) con cotas medias de espejo de agua que varían de 2,227 m hasta 2,233 m —hasta 6 metros de diferencia de nivel dentro del mismo sistema lacustre. El Sector 6 es el más grande (14,667,407 m² de superficie total, 2,654,826 m² de canales) y el que registra la cota más baja (2,227 m), lo que lo convierte en el más vulnerable a inundación y acumulación de contaminantes. El Sector 3 es el segundo más grande (12,391,291 m², 2,319,631 m² de canales). El área total sectorizada como lacustre (cotas <2,236 m) es de 42,882,517 m² — contra los 75,341,707 m² totales del polígono de estudio.',
      },
      {
        heading: '🌊 Modelación Hidrodinámica: El Lago que No Fluye (Figuras 14-16)',
        text: 'El informe realizó una modelación hidrodinámica de flujo bidimensional (ecuaciones de Saint Venant 2D, método de volúmenes finitos, esquema tipo Roe) para estimar las velocidades de flujo del agua en el Sector 1. Los resultados son reveladores: las velocidades mayores (del orden de 10 cm/s) se presentan únicamente en los sitios de ingreso de agua. En el interior del sistema de canales, las velocidades caen a valores del orden de 1/10 de mm/s — equivalentes a 36 cm/hora. El informe lo interpreta con claridad: "el sistema opera más como un sistema lagunar que como uno de canales". En términos prácticos: el agua no circula. Se estanca. Un sistema que no fluye acumula contaminantes, pierde oxigenación, eleva nutrientes y se convierte en caldo de cultivo para las especies invasoras (tilapia, carpa) y para la proliferación de cianobacterias tóxicas. La ausencia de flujo dinámico es la razón directa del deterioro fisicoquímico documentado en las mediciones de campo.',
      },
      {
        heading: '🔬 Calidad del Agua: Variables Fisicoquímicas en 32 Canales (Feb–May 2014)',
        text: 'El monitoreo de calidad de agua abarcó 32 canales en 5 zonas (A, B, C, D, F) de la regionalización Merlo 2010, durante febrero a mayo de 2014. Canales monitoreados: Pista de Remo Virgilio Uribe, Cuemanco, El Bordo, Chicoco, Güerolodo, Atizapa, Laguna de Tlilac, Ampampilco, Paso del Águila, Laguna y canal de Tezhuilo, Costepexpan, San Pedro, Amelaco, Laguna del Toro, Toltenco, Tlicuilli, La Asunción, El Infiernito, San Lorenzo, Laguna y canal La Virgen, Santa Cruz, Xaltocan, Caltongo, Turístico, Nativitas, Tochipa, Puente de Urrutia, Apatlaco y Cruxtitla. Los resultados por parámetro: CONDUCTIVIDAD — en la mayoría de canales no rebasa los 2,000 µS/cm (límite para especies nativas como el ajolote), pero las zonas A y D presentan valores más altos, especialmente los canales El Bordo (zona A) y Cuemanco (zona D). TURBIDEZ — zonas A y D muestran los valores más altos, correlacionados con mayor entrada de compuestos aloctonos. TEMPERATURA y pH — parámetros más homogéneos entre zonas. OXÍGENO DISUELTO — supera los 4 mg/L en todas las zonas; el informe concluye que "el nivel de oxígeno no es una limitante para el establecimiento de poblaciones de especies nativas" en los canales primarios monitoreados.',
      },
      {
        heading: '☠️ Nutrientes y Contaminación por Fertilizantes: Sistema Hipereutrofizado',
        text: 'El análisis de nutrientes revela un sistema gravemente contaminado por actividades humanas: FOSFATOS — valores superiores a 1 mg/L en todas las zonas excepto la F (prácticamente aislada y sin actividad agrícola ni descargas urbanas). El informe señala que estos niveles son "típicos de sistemas hipereutrofizados (>0.1 mg/L)". La contaminación por fertilizantes en el sistema es alta. NITRATOS — las zonas con mayor densidad de asentamientos irregulares y cercanía a zonas urbanas presentan niveles de nitratos por encima de las zonas chinamperas activas, coincidente con aporte de materia orgánica por descargas domésticas directas. AMONIO — niveles considerablemente altos en zonas C, D y F, consecuencia tanto de descargas urbanas como de la alta densidad de peces (tilapia, carpa) cuyos desechos orgánicos en descomposición lo acumulan. El diagnóstico: la agricultura tradicional chinampera ha sido desplazada por métodos que incluyen fertilizantes altamente solubles, contaminando simultáneamente productos, tierra y agua.',
      },
      {
        heading: '🐟 La Invasión de Peces Exóticos: El Ejército que Desplaza al Ajolote',
        text: 'El monitoreo de fauna piscícola documenta la dominancia absoluta de especies invasoras sobre las nativas. Las abundancias por zona revelan: carpa (Cyprinus carpio), godea y tilapia son los organismos más abundantes en prácticamente todas las zonas A-F. La distribución de peces nativos como el charal está muy limitada, concentrándose mayoritariamente en la zona B (canal Chicoco, que recibe agua directa de planta de tratamiento y no tiene chinampas activas —por lo que la calidad del agua es relativamente mejor). Las especies introducidas guppy y pez espada son significativamente abundantes en la zona C —la más afectada negativamente por urbanización y turismo— y también donde se encontró mayor número de tilapias y carpas. El informe señala que la abundancia de peces pequeños exóticos puede estar indicando un desplazamiento de hábitat de los charales por competencia. El zooplancton y los peces de talla pequeña se refugian en manchones de vegetación acuática (ninfa, elodea) que funcionan como filtradores naturales — los únicos reductos de calidad hídrica relativa dentro de un sistema generalizado de contaminación.',
      },
      {
        heading: '🗺️ La Comparación que lo Dice Todo: El Lago del Siglo XVI vs. Hoy',
        text: 'El informe incluye el mapa comparativo (Figura 6) que superpone el sistema lacustre del siglo XVI con los canales y cuerpos de agua actuales. La diferencia es devastadora visualmente: el lago original cubría un territorio inmenso desde Xochimilco hasta Chalco y el Valle del Chalco-Solidaridad, con una superficie de agua continua de cientos de kilómetros cuadrados. Los canales actuales son delgadas líneas sobre ese espacio vacío. Los canales turísticos, apantles y cuerpos de agua remanentes representan una fracción ínfima del sistema original. Este mapa es la visualización cartográfica más poderosa de la pérdida ecológica: el humedal que François Hernández describió en 1570, que los mexicas cultivaron durante siglos, que Auguste Duméril estudió a través de los 34 ajolotes enviados en 1863, se ha reducido a hilos de agua contaminada gestionados artificialmente.',
      },
      {
        heading: '⚖️ El Balance Hidrológico Global: Lo que Entra vs. Lo que Sale',
        text: 'El informe presenta el balance hidrológico global en temporada de estiaje (Figura 9): ENTRADAS: ART Capacidad Teórica Xochimilco 870 l/s + Tláhuac 1,540 l/s (total teórico 2,410 l/s); ART Real Aforado Xochimilco 191 l/s + Tláhuac 1,540 l/s (total real aforado 1,731 l/s); Agua residual cruda desde asentamientos urbanos 229 l/s. SALIDAS: Evaporación de canales y cuerpos de agua 167 l/s; Evapotranspiración por riego agrícola (no cuantificada en este estudio). El balance muestra una discrepancia catastrófica: el sistema declara recibir 2,410 l/s de agua tratada pero solo 191 l/s llegan realmente a Xochimilco (78.6% de pérdida). Simultáneamente, 229 l/s de agua residual cruda sin tratar ingresan directamente desde asentamientos irregulares. La evaporación extrae 167 l/s constantes, dejando un sistema que funciona únicamente porque hay suministro artificial, no porque el balance hídrico sea favorable. Sin el agua bombeada de las PTAR, el sistema colapsa en semanas.',
      },
      {
        heading: '🏗️ Las Estructuras Hidráulicas: Compuertas y Esclusas que Dividen el Lago',
        text: 'El informe documentó in situ las estructuras hidráulicas (compuertas, esclusas, rebombeos) que dividen el sistema lacustre en diferentes zonas según niveles de agua. La ubicación de estas estructuras, mostrada sobre hipsometría de INEGI, revela que el sistema original —un lago continuo con gradiente hidráulico natural— fue fragmentado mediante infraestructura de control artificial. Los espejos de agua medios varían entre la cota 2,227 m y 2,233 m (un rango de 6 metros en altitud), variación posible únicamente por la presencia de estas estructuras de separación. Esto significa que el "lago" no funciona como un cuerpo de agua natural con flujo por gradiente gravitacional, sino como 6 sistemas desconectados artificialmente, cada uno dependiente de bombeadores y compuertas. La ubicación puntual de las estructuras tiene la finalidad de dividir la zona lacustre en diferentes zonas definidas por niveles de agua controlados manualmente, no por procesos hidrológicos naturales.',
      },
      {
        heading: '🗺️ Sectorización del Sistema: 6 Zonas Definidas Artificialmente',
        text: 'El informe propone una sectorización del sistema lacustre en 6 polígonos sólidos delimitados físicamente por topografía e infraestructura hidráulica. Los datos de cada sector (Tabla 6): SECTOR 0: 408,365 m² totales, 325,771 m² de canales, cota media 2,232 m; SECTOR 1: 2,072,745 m², 203,905 m² canales, cota 2,233 m; SECTOR 2: 2,107,243 m², 183,449 m² canales, cota 2,232 m; SECTOR 3: 12,391,292 m² (el más grande), 2,319,631 m² canales, cota 2,231.5 m; SECTOR 4: 4,790,029 m², 901,597 m² canales, cota 2,230 m; SECTOR 5: 2,584,525 m², 307,779 m² canales, cota 2,233 m; SECTOR 6: 14,667,408 m², 2,654,827 m² canales, cota 2,227 m (el más bajo). El área total de sectorización es 42,882,517 m², contra los 75,341,708 m² del total de la zona de estudio — lo que significa que más del 43% del territorio original de la zona lacustre ya no es clasificado como "lacustre".',
      },
      {
        heading: '🌊 El Modelo Hidrodinámico: Velocidades de Agua Estancada',
        text: 'El informe realizó una modelación hidrodinámica bidimensional usando ecuaciones de Saint Venant para simular flujo en lámina libre. El modelo empleó: esquema numérico tipo Roe con resolución de primer orden en mallas estructuradas y no estructuradas; condiciones de contorno de entrada basadas en los datos de suministro del SACMEX; condición de vertedor (Q = CdLH3/2, Cd = 1.6) en salida; coeficiente de fricción Manning de 0.04 s/m1/3; simulación de 24 horas. Resultado devastador (Figura 14-16): las velocidades máximas de 10 cm/s se presentan solo en los sitios de ingreso de agua. En el sistema de canales, las velocidades disminuyen a 1/10 de mm/s — es decir, 36 cm/hora. El modelo concluyó: "el sistema opera más como un sistema lagunar que como uno de canales". En términos prácticos, esto significa que el agua se comporta como estancada, permitiendo acumulación de contaminantes, desoxigenación, eutroficación y colapso ecológico. El agua no circula por procesos naturales — solo se mueve donde hay descarga forzada de bombeadores.',
      },
      {
        heading: '🧪 Variables Fisicoquímicas en Xochimilco: El Agua que Mata al Ajolote',
        text: 'El informe monitoreó 32 canales en 5 de 6 zonas (excluyendo Parque Ecológico) durante febrero-mayo 2014. TEMPERATURA: 18-24°C, muy homogénea entre canales. PH: promedio 8.0-8.5, con zonas A y D más alcalinas. CONDUCTIVIDAD: límite crítico 2,000 µS/cm para especies nativas como el ajolote; zonas A y D superaban este límite, alcanzando hasta 6,762 µS/cm en puntos críticos (Canal El Bordo, Cuemanco). TURBIDEZ: promedio 30-40 NTU en zonas perturbadas, 0-10 NTU en zonas limpias — el ajolote requiere agua clara para cazar. SÓLIDOS DISUELTOS TOTALES: 1.2-1.8 mg/L promedio en zona B (mejor), hasta 2.5 mg/L en zonas A y D. SALINIDAD: 0.6-1.4 mg/L promedio, incompatible con agua de manantial histórica (0-0.2 mg/L). OXÍGENO DISUELTO: 4-8 mg/L, técnicamente "aceptable" pero solo en canales amplios con tránsito de embarcaciones (viento y movimiento). En canales estancados, cae a niveles críticos. El patrón es claro: el agua es técnicamente viable para peces invasores (tilapia, carpa) que toleran contaminación, pero letal para especies sensibles como el ajolote.',
      },
      {
        heading: '🐟 Nutrientes e Invasión Biológica: Eutroficación Severa',
        text: 'Los niveles de nutrientes revelaron contaminación severa por fertilizantes y descargas urbanas: FOSFATOS: >0.1 mg/L (rango de hipereutroficación) en todas las zonas excepto zona F (aislada); valores superiores a 1 mg/L en zonas A, B, C, D. NITRATOS: más altos en zonas urbanas (C, D) que en zonas de chinampería tradicional; influencia directa de descargas de viviendas. AMONIO: considerablemente alto en zonas C, D, F con influencia de descargas urbanas y alta densidad de peces introducidos. El informe documenta invasión biológica completa: PECES EXÓTICOS DOMINANTES: carpas (Cyprinus carpio) y tilapias (Tilapia nilotica) presentes en todos los canales, con mayor abundancia en zonas A y D (~500-700 organismos totales por zona). PECES NATIVOS EN COLAPSO: charal (Chirostoma sp.) restringido a zona B solamente, indicador de alta sensibilidad a contaminación; su ausencia en zonas perturbadas indica calidad de agua incompatible. INSECTOS: abundancia máxima en zona B (mejor calidad), mínima en zona C (degradada). VEGETACIÓN ACUÁTICA: lirio acuático, lechuga de agua, berro, ninfa, elodea presentes en canales con mejor calidad; ausente o degradada en zonas críticas. El patrón biológico es claro: las especies invasoras tolerantes a contaminación expulsan a las especies nativas sensibles.',
      },
      {
        heading: '🐸 Hallazgo Crítico: 14 Axolotes Colectados en Tláhuac en 2014',
        text: 'Durante las colectas de mayo 2014, el informe registró un hallazgo extraordinario: 14 ejemplares de ajolote colectados en los Humedales de Tláhuac (7 en Tláhuac1, 2 en Tláhuac2, 5 en Chalco2; 0 en Chalco1 — el sitio más contaminado). Estos ejemplares fueron guardados en el Laboratorio de Restauración Ecológica para pruebas genéticas definitivas, pero sus características morfológicas sugieren Ambystoma mexicanum. DATOS CRÍTICOS DE LOS EJEMPLARES: Rango de peso 14.2-145 gramos (mayormente juveniles); rango de largo total 9.8-27.5 cm; rango de largo de branquias 1.2-3 cm; coloración dominante verde-amarillenta con variaciones; condición corporal predominante "2-sana"; observaciones notables: "lesiones en la piel", "cola lastimada" (registrada en 11 de 14 ejemplares), "poco reactivo", "inicio de metamorfosis" (en hembra de 80.1g — anomalía nunca vista en poblaciones sanas). La presencia de 14 ejemplares en 2014 versus solo 2 avistamientos en el censo CIMA A.C. 2019-2023 (595 entrevistas) representa una reducción del ~99.4% en 9 años. El informe concluye: estos ajolotes residuales son "indicadores de una zona en recuperación potencial", pero también prueba física de que poblaciones viables existían en 2014 en zonas específicas (Tláhuac1, Tláhuac2, Chalco2) con mayor aislamiento y menor contacto con urbanización extrema.',
      },
      {
        heading: '⚠️ Variables Fisicoquímicas en Tláhuac: Hipereutroficación Extrema',
        text: 'Los Humedales de Tláhuac (antiguo Lago de Chalco) mostraron condiciones aún más críticas que Xochimilco: PROFUNDIDAD: someros extremos, 77 cm promedio máximo (Tláhuac2 solo 1+ metro); esta poca profundidad favorece eutroficación total. COLORACIÓN: verdosa por florecimientos algales constantes, baja transparencia. TEMPERATURA: 18-24°C, uniforme entre sitios. PH: 8.5-9.8 con promedio 9.15 (altamente alcalino, letal para larvas de ajolote que requieren pH 7.0-8.0). CONDUCTIVIDAD: >2,000 µS/cm en todos los sitios; Chalco2 alcanzó 4,000+ µS/cm (20 veces agua natural). OXÍGENO DISUELTO: Tláhuac2 y Chalco1 con valores altos (6.2-7.6 mg/L) pero solo porque Chalco1 tiene fitoplancton masivo que oxigena localmente mientras destruye transparencia. TRANSPARENCIA: 1-10 cm (versus >30 cm en zonas limpias); agua visualmente opaca. TURBIDEZ: hasta 350+ NTU (extremadamente turbia). El informe señala: "estado hipereutrófico" en todos los cuatro cuerpos de agua, Chalco1 es "demasiado tóxico para permitir establecimiento de población de peces o axolotes".',
      },
      {
        heading: '🦐 Zooplancton y Cadena Trófica Colapsada en Tláhuac',
        text: 'El zooplancton es el alimento fundamental de larvas y juveniles de axolote. El informe documenta: TLÁHUAC2: mayor abundancia de zooplancton (copépodos y rotíferos), sitio con potencial para recuperación; copépodos y rotíferos actúan como depuradores del sistema filtrando fitoplancton y detritus. TLÁHUAC1: abundancia secundaria pero significativa; CHALCO1: ningún zooplancton registrado, ambiente demasiado tóxico incluso para copépodos. La ausencia de zooplancton en Chalco1 explica por qué fue el único sitio sin peces ni axolotes — literalmente sin cadena trófica funcional. El informe concluye: "sitios con mayor abundancia de zooplancton son apropiados para depredadores secundarios y terciarios" (peces y ajolotes). Los datos de 2014 muestran que Tláhuac1 y Tláhuac2 — con zooplancton presente — albergaban las poblaciones sobrevivientes de ajolotes documentadas.',
      },
      {
        heading: '🐛 Insectos y Biodiversidad: Indicadores de Ecosistema Colapsado',
        text: 'La colecta de insectos acuáticos y semicuáticos reveló: ZONA B: máxima abundancia y riqueza de familias de insectos — indicador de "buena calidad de agua". ZONA C: mínima abundancia y familias — indicador de "ecosistema degradado y limitante en disponibilidad de alimento para depredadores secundarios y terciarios". TLÁHUAC1 Y CHALCO1: abundancia moderada de insectos pero con concentración en márgenes de vegetación (sitios someros con plantas acuáticas). El informe concluye: "la ausencia o reducción de insectos en zonas urbanas perturbadas indica ruptura de la cadena trófica base". Los insectos son alimento de larvas de ajolote, peces juveniles y aves. Su ausencia en zona C explica por qué esa zona no tiene capacidad de sostener poblaciones viables de especies nativas.',
      },
      {
        heading: '🌱 Vegetación Acuática: Indicador de Calidad y Refugio',
        text: 'El informe documentó la presencia/ausencia de vegetación acuática en cada canal y zona (Tablas 7-10). ESPECIES PRESENTES: Lirio acuático, lechuga de agua, berro, ninfa, elodea, myriophyllum acuaticum, lemna, tule, papiro, paragüitas, shacaltule, ahuejote (en márgenes). PATRÓN OBSERVADO: canales con "abundante vegetación sumergida (ninfa, elodea)" albergaban "mayor número de peces de talla pequeña"; estos peces se refugian en plantas para protegerse de depredación. ZONA B: máxima diversidad de vegetación (norte) indicando "mejor calidad de agua"; ZONA C: ausencia casi total de vegetación acuática en sitios internos (solo presencia en márgenes), correlacionando con baja calidad. CONCLUSIÓN DEL INFORME: "las plantas funcionan como filtradores naturales de los canales; zona B con máxima vegetación tiene máxima calidad de agua". El ajolote depende de vegetación acuática para refugio, oviposición (ponen huevos en plantas) y como indicador de que el agua tiene oxígeno y nutrientes balanceados.',
      },
      {
        heading: '🚜 Productividad Agrícola: Chinampería en Crisis — 20 Entrevistas a Productores',
        text: 'El informe realizó 20 entrevistas en campo (25 salidas en Xochimilco, 6 en Tláhuac) con productores locales para documentar la crisis agrícola. Los testimonios son devastadores: Francisco Mendoza (19°16\'4.29"N, 99°6\'25.01"O): "Las actividades agrícolas están en decadencia y en la zona ya casi nadie produce, la calidad del agua está afectando a los cultivos." Gregorio de la Cruz: "Utiliza estiércol como abono pero necesita información para dejar de usar agroquímicos. Vender la producción es difícil y cada vez se gana menos." Pedro Méndez: "Se necesitan nuevos canales de comercialización y asesoría para mejoría la producción orgánica. La calidad del agua está ocasionando enfermedades a los cultivos." Luciano García: "La calidad del agua está enfermando los cultivos, es importante la asesoría para control de plagas." Marco Antonio del Valle: "Es indispensable asesoría para lograr buenas cosechas y mejorar nuestro suelo; la calidad del agua está dificultando obtener buenas cosechas." Fidel Flores: "Producir es cada vez más difícil porque se trabaja mucho y se gana poco, se gasta dinero en semillas y medicinas." Anastasio Medina: "Cada vez se obtienen menores ganancias en la producción agrícola y los insumos cada vez son más costosos." PATRÓN CENTRAL: Todos los productores identifican como problemática principal "la calidad del agua" que enferma cultivos, "dificultad para obtener ganancias" por saturación de mercado, y "falta de asesoría técnica" para transitar a producción orgánica.',
      },
      {
        heading: '🌾 Zonificación de Productividad en Xochimilco: 8 Zonas Agrícolas',
        text: 'El informe establece 8 zonas agrícolas distintas en Xochimilco (A-H) según actividades productivas: ZONA A — Escasa producción agrícola; turismo dominante (embarcadero Fernando Celada); servicios de alimentos y esparcimiento. Presionada por urbanización (barrios Tlacoapa, San Juan, San Marcos, Barrio 18). ZONA B — Concentra mayor número de productores; cultivos de rápido crecimiento (lechugas, espinaca, rábano, verdolaga, acelga); cultivos de temporada (calabaza, romeritos, flor de cempasúchil). Técnicas tradicionales: lodos para germinar, estiércol para abono, túneles de metal y plástico. RIEGO: bombas de combustible, mangueras, aspersión. HERRAMIENTAS: azadones, bieldos, palas, mochilas para aspersión, motocultores, tractores. Comercialización: mercado de Xochimilco y Central de Abastos. Presión urbana: barrios La Asunción, San Lorenzo, canchas de futbol y espacios para eventos. ZONA C — Escasa producción agrícola; principalmente pastoreo de vacas y caballos; siembra ocasional de maíz. Baja urbanización — POTENCIAL PARA PRODUCCIÓN ORGÁNICA. ZONA D — Producción intensiva de ornamentales en invernaderos; total dependencia de insumos externos (macetas, bolsas plástico, mallas sombra); fertilizantes altamente solubles; agroquímicos intensivos; sistemas de riego automatizados. Viviendas dispersas integradas a producción. Comercialización: mercados Madre Selva, Periférico Cuemanco, instalaciones deportivas. ZONA E — Ejido San Gregorio Atlapulco; actividades pecuarias escasas; línea de riego reciente; suelo con altos niveles de salitre; POTENCIAL PARA PRODUCCIÓN ORGÁNICA. ZONA F — Ejido San Gregorio; asentamientos humanos; pastizales y matorrales al norte; tulares inundables; NO APTA para producción primaria. ZONA G — Ejido San Gregorio; producción intensiva con túneles, mallas, acolchados plástico; cultivos fuera de temporada (espinaca, verdolaga, rábano, acelga, lechugas). Comercialización: Central de Abastos. Presión: mercado saturado por cultivos de estados vecinos. ZONA H — Ornamentales con total dependencia de insumos externos; viviendas dispersas favoreciendo urbanización. Comercialización: mercado plantas San Luis Tlaxialtemalco.',
      },
      {
        heading: '🏘️ Crecimiento Urbano: 165 Asentamientos (78 Regulares, 87 Irregulares)',
        text: 'El informe documenta la ocupación territorial de la zona mediante análisis de ortofotografías (2000, 2005, 2008, 2012). ASENTAMIENTOS TOTALES: 165, de los cuales 78 son regulares (28.6% ubicados conforme a Leyes de Desarrollo Urbano) y 87 son irregulares (71.4% ubicados en suelo de conservación ecológica o con uso prohibido). DISTRIBUCIÓN POR DELEGACIÓN: Xochimilco 86 asentamientos (39 regulares, 47 irregulares); Tláhuac 73 (35 regulares, 38 irregulares); Milpa Alta 6 (4 regulares, 2 irregulares). VIVIENDAS REGULARES: 38,532 viviendas de las cuales 34,457 habitadas y 4,075 deshabitadas; 31,652 con servicios completos (agua, drenaje, electricidad, alumbrado público). Ubicadas en zonas equipadas con escuelas, comercio, vialidades pavimentadas, transporte colectivo (microbuses, moto-taxis, bici-taxis, taxis, metro, tren ligero), y vialidades regionales (Periférico, Carretera Xochimilco-Tulyehualco, Av. Tláhuac). VIVIENDAS IRREGULARES: 24,467 viviendas, de las cuales 14,248 habitadas y 10,219 deshabitadas; solo 12,154 con servicios de electricidad, agua y alumbrado. DEMOGRAFÍA TOTAL (INEGI 2010): 193,236 habitantes — Xochimilco 103,650 (79,651 en regular, 23,999 en irregular); Tláhuac 88,011 (61,518 en regular, 26,493 en irregular); Milpa Alta 1,575 (1,320 en regular, 255 en irregular).',
      },
      {
        heading: '🌆 Dinámica de Crecimiento Urbano 2000-2012: Expansión Acelerada',
        text: 'El análisis de ortofotografías de 2000, 2005, 2008 y 2012 reveló patrones de crecimiento urbano acelerado en asentamientos específicos. ASENTAMIENTOS CON MÁS EXPANSIÓN: En Tláhuac (Cabecera): Toltenco 9ª Sección, Amelaco 2ª Sección, Amalacachico 2ª Sección ("sin propuesta de control", amenazando zona Ciénega Chica); Tiras Zacapa, San Juan Tlamancingo, Recodo Caltongo, El Ranchito (estos últimos tres con dictamen positivo para cambio de uso de suelo). En San Gregorio Atlapulco: La Conchita (más expansivo, rebasando barreras naturales de canales pero con actividad hortícola activa). En San Luis Tlaxialtemalco: Camelia y Tonacatepetl (primer consolidándose, segundo con crecimiento expansivo hacia zona chinampera). En Santa Cruz Acalpixca: Tecacalanco, Tetitla la Gallera, Zacapa Xicalhuacan (tres con dictamen positivo para consolidarse como áreas habitacionales, contenidas por canales). HALLAZGO CRÍTICO: Viviendas aisladas dispersas ocuparon 1.15 ha en 2012 — su patrón de dispersión genera alto riesgo de promover nuevos núcleos de asentamiento. El informe señala urgencia en control de esta expansión aislada.',
      },
      {
        heading: '⚖️ Marco Legal: Suelo de Conservación Prohibe Agroquímicos (2011)',
        text: 'El informe cita el Decreto publicado en la Gaceta Oficial del Distrito Federal el 14 de febrero de 2011 (adiciones al Artículo 163 de la Ley Ambiental del D.F.): "ARTÍCULO 163, FRACCIONES IV-VII: (IV) La regulación ambiental instrumentará sistemas de agricultura orgánica que protejan los suelos, mantos friáticos y la producción agropecuaria mediante uso de abonos orgánicos; (V) EN SUELO DE CONSERVACIÓN DEL DISTRITO FEDERAL QUEDA PROHIBIDO EL USO DE: agroquímicos, fertilizantes nitrogenados, fertilizantes químicos, herbicidas, insecticidas y pesticidas que contaminen el suelo y afecten flora, fauna y la salud; (VI) Promover e instrumentar sistemas de agricultura que no degraden ni contaminen; (VII) En suelos contaminados, deberán llevarse a cabo acciones necesarias para recuperar o restablecer sus condiciones." El informe señala que a pesar de esta prohibición legal desde 2011, la realidad de campo (documentada en las 20 entrevistas de 2014) muestra uso generalizado de agroquímicos en zonas de conservación — indicador de negligencia en cumplimiento normativo.',
      },
      {
        heading: '📋 Recomendaciones del Informe: 40 Acciones para Restauración (Corto, Mediano y Largo Plazo)',
        text: 'El informe propone 40 recomendaciones organizadas en 4 ejes: ANÁLISIS HIDRODINÁMICO (13 recomendaciones): (1) Monitoreo continuo de variables en época de lluvia; (2) Mediciones de caudales en Tláhuac; (3) Instrumentación simultánea de entradas en Xochimilco y Tláhuac con sistema centralizado; (4) Valoración de PTAR y aforo de descargas de agua cruda; (5) Levantamiento topográfico de canales >5m; (6) Modelos numéricos de hidrodinámica sectorial con anemómetros; (7) Experimentos de evaporación por método de lisímetro; (8) Análisis edafológico de humidificación del suelo; (9) Cuantificación de consumo agrícola; (10) Estudios de calidad de agua en suministros y sitios intermedios; (11) Análisis de niveles de agua y subsidencia del suelo; (12) Metodología para temporada de lluvia con modelos lluvia-escurrimiento; (13) Matriz de aptitudes de uso de canales y cuerpos de agua. CALIDAD DE AGUA Y VARIABLES BIÓTICAS (12 recomendaciones): (1) Retiro y control de muérdago en ahuejotes; (2) Siembra de ahuejotes para estacado tradicional; (3) Limpieza mesurada de canales (vegetación, basura, sedimento); (4) Recuperación de apantles cerrados aislados de peces exóticos; (5) Manejo de plantas acuáticas en apantles (cola de borrego, paragüitas); (6) Regular uso de suelo según Programa de Manejo; (7) Mejorar calidad de agua de PTAR; (8) Regularizar drenaje urbano (eliminar descargas directas); (9) Regularizar actividades turísticas con vigilancia y educación; (10) Controlar agroquímicos y desechos; (11) Extracción permanente de especies exóticas (carpa, tilapia) — estimación 900 toneladas en sistema; programa con picos de esfuerzo pre-reproducción; (12) Monitoreo de especies nativas (axolote, charal, acocil) con refugios en apantles (meta 10% = 19 km de refugios en zonas A, B, D). PRODUCTIVIDAD (6 recomendaciones): (1-2) Promoción de producción orgánica en zonas B y A mediante UNAM; (3) Promoción intensiva de orgánico en zona E (clave para conservación); (4-6) Desarrollar canales de comercialización para productos orgánicos, asesoría técnica, y "binomio chinampa-apantle" como red de refugios de especies nativas y depuración de agua. Costo estimado y cronograma: no especificados en el informe pero implícitamente requiere inversión estatal significativa.',
      },
      {
        heading: '🌿 Recomendaciones del Informe: Estrategia Orgánica por Zona',
        text: 'El informe propone recomendaciones diferenciadas por zona para transitar hacia producción orgánica y restauración ecológica: ZONA B (Xochimilco) — continuar asesoría UNAM sobre esquemas orgánicos ya iniciados; resultados positivos influirán en productores de Zona A. ZONA K (Tláhuac) — identificar grupos productores con interés en continuar producción orgánica; impulsar mediante documentación de resultados y recomendación entre productores; asesoría y acompañamiento continuo de institución acreditada. ZONA C (prioridad crítica) — establecer espacio piloto de producción orgánica AHORA, mientras baja urbanización permite preservar; mantener y mejorar estado de conservación actual. ZONAS F, I, J — crear CORREDORES DE OBSERVACIÓN DE BIODIVERSIDAD para captar recursos y generar conciencia ecológica; programa de educación ambiental para locales y externos como ecoturismo vigilado con normas estrictas. ZONA G (San Gregorio) — aprovechar estructuras sociales existentes (presidente, secretario, tesorero elegidos por comunidad); ya son "eficientes" según productores; promover transición orgánica a través de ellas, facilitando convocatoria. ZONAS D y H (ornamentales) — establecer sitios piloto de producción orgánica de ornamentales con asesoría constante; documentar y replicar esquema según resultados. El informe subraya que el Decreto GDF Artículo 163 (febrero 2011) ya PROHÍBE legalmente el uso de "agroquímicos, fertilizantes nitrogenados, fertilizantes químicos, herbicidas, insecticidas y pesticidas en Suelo de Conservación" y obliga a "instrumentar sistemas de agricultura orgánica con abonos orgánicos". Conclusión del informe: "la propuesta generalizada para la conservación debe considerar la promoción intensa de un sistema de producción orgánica, así como la generación de medios y canales de comercialización".',
      },
      {
        heading: '🗺️ Los Mapas del Despojo: Asentamientos Irregulares en la Zona de Estudio (Figuras 60-62 del Informe AZP)',
        text: 'El informe incluye tres mapas cartográficos que documentan visualmente el colapso territorial del sistema lacustre. FIGURA 60 — "Asentamientos humanos que conforman la estructura urbano-rural de la poligonal de estudio": mapa de fondo gris que muestra en amarillo los asentamientos regulares dispersos a lo largo de la franja chinampera desde Xochimilco hasta Tláhuac, y en verde los núcleos de mayor densidad (zonas de conservación críticas). La distribución revela que la mancha urbana rodea completamente la zona lacustre por el norte (Xochimilco cabecera) y por el sur (Milpa Alta). FIGURA 61 — "Asentamientos humanos regulares en la zona de estudio": mapa multicolor (cada polígono con color distinto) mostrando los 78 asentamientos regulares a lo largo de la franja chinampera; son legibles como mosaico urbano consolidado que penetra zonas de conservación. El dato más perturbador: los asentamientos "regulares" ya ocupan franjas significativas del interior de la zona lacustre. FIGURA 62 — "Asentamientos irregulares en la zona de estudio": mapa en negro sobre fondo gris que documenta en puntos negros los 87 asentamientos irregulares. La concentración de puntos negros en el extremo noroeste (cabecera de Xochimilco) revela el colapso más severo: decenas de asentamientos irregulares se superponen directamente sobre la zona chinampera. Los polígonos azul oscuro (grandes, Tláhuac) y cian (pequeños, zona sur) marcan zonas de crecimiento irregular más reciente. La comparación visual de los tres mapas demuestra: lo que en Figura 60 aparece como "estructura urbano-rural organizada" se convierte en el mapa de irregulares (Figura 62) en una masa densa de puntos negros —el despojo en acción cartográfica.',
      },
      {
        heading: '🏙️ Crecimiento Urbano: 165 Asentamientos (87 Irregulares en Suelo Prohibido)',
        text: 'El análisis de crecimiento urbano mediante ortofotografías 2000-2005-2008-2012 documentó: TOTALES: 165 asentamientos — 78 regulares (en suelo urbano conforme a Ley de Desarrollo Urbano) y 87 irregulares (en suelo de conservación ecológica o con uso de suelo prohibido). El territorio ocupado es de 2,154 hectáreas = 28.55% del polígono total. DISTRIBUCIÓN: Xochimilco 86 (39 regular + 47 irregular); Tláhuac 73 (35+38); Milpa Alta 6 (4+2). VIVIENDAS REGULARES: 38,532 totales, 34,457 habitadas; 31,652 con servicios completos (agua, drenaje, electricidad); ubicadas en zonas con escuelas, comercio, vialidades, microbuses, metro/tren ligero, Periférico. VIVIENDAS IRREGULARES: 24,467 totales, 14,248 habitadas; solo 12,154 con servicios básicos. DEMOGRAFÍA TOTAL (INEGI 2010): 193,236 habitantes — Xochimilco 103,650 (79,651 en regular, 23,999 en irregular); Tláhuac 88,011 (61,518 en regular, 26,493 en irregular); Milpa Alta 1,575 (1,320 + 255). ZONIFICACIÓN OFICIAL: Suelo urbano 16.39% / Suelo de conservación 83.61% del polígono. Por delegación: Xochimilco 3,847.51 ha (75.45% conservación, 24.55% urbano); Tláhuac 3,585.08 ha (73.28% conservación, 26.72% urbano); Milpa Alta 110.13 ha (100% conservación, 47.97% con uso habitacional rural permitido). EXPANSIÓN 2000-2012: Asentamientos más expansivos: Toltenco 9ª Sección, Amelaco 2ª Sección, Amalacachico 2ª Sección ("sin propuesta de control"), Ciénega Chica (en riesgo de pérdida total); La Conchita (San Gregorio, rebasando canales naturales); Camelia y Tonacatepetl (San Luis Tlaxialtemalco, hacia zona chinampera); Tecacalanco, Tetitla La Gallera, Zacapa Xicalhuacan (Santa Cruz Acalpixca, con dictámenes positivos para consolidación). ALARMA: Viviendas aisladas dispersas = 1.15 ha en 2012 — patrón de riesgo muy alto para generar nuevos núcleos de asentamiento. El informe señala que la urbanización irregular ocurrió por "venta irregular de pequeña propiedad, ejidos y bienes comunales con expectativa de ser regularizados ante las autoridades" — un patrón documentado como política de despojo sistemático.',
      },
      {
        heading: '📋 El Plan de Ordenamiento Urbano: 13 Recomendaciones Ignoradas',
        text: 'El informe propone tres ejes de ordenamiento urbano con acciones específicas: (1) ORDENAMIENTO REGULAR — mejorar imagen urbana de asentamientos regulares, ordenar vialidades y transporte (moto-taxis, bici-taxis), unificar imagen comercial formal e informal, vigilar normatividad de construcciones (especialmente viviendas >50 años), restringir construcción en predios colindantes con canales (amortiguamiento visual), mantener y rehabilitar infraestructura (agua, drenaje, vialidades, banquetas, alumbrado), limpieza de calles al menos 2 veces diarias. (2) PROMOCIÓN TURÍSTICA Y CULTURAL — limpieza de canales y predios; iluminación museográfica de monumentos históricos; continuidad en promoción cultural mediante escuelas; conservación de monumentos por instituciones responsables. (3) CONTROL DE CRECIMIENTO IRREGULAR — aplicación expedita de normatividad de Programas de Desarrollo Urbano delegacionales; control mediante delimitaciones físicas para evitar expansión; dotación controlada de servicios públicos (para no fomentar consolidación); SEÑALIZACIÓN DE RESTRICCIONES EN USO DE SUELO EN SUELO DE CONSERVACIÓN Y ANP. El diagnóstico de este informe frente a la realidad de 2024-2026 es revelador: las 13 recomendaciones de ordenamiento urbano no fueron implementadas. La urbanización irregular continuó acelerándose, llegando a 140,000 personas adicionales ilegales (dato El Financiero 2018), pérdida de 200+ chinampas en 10 años (N+, 2023), y solo operativos simbólicos esporádicos de demolición sin persecución penal a responsables del despojo.',
      },
      {
        heading: '📌 Conclusión: 18 Años de Negligencia Documentada',
        text: 'El Informe Final AZP 2007 es una de las evidencias más poderosas de negligencia institucional en la historia ambiental de la Ciudad de México. En 2007, un equipo científico contratado por el propio gobierno documentó de forma integral: BALANCE HÍDRICO CRÍTICO — solo 191 l/s de 875 l/s declarados llegan realmente a Xochimilco; 229 l/s de agua residual cruda sin tratar ingresan desde asentamientos urbanos; 167 l/s se pierden por evaporación constante. DINÁMICA ESTANCADA — velocidades de agua de 1/10 mm/s en canales (36 cm/hora), sistema lagunar muerto, no canales naturales. AGUA INCOMPATIBLE — conductividad de hasta 6,762 µS/cm (>30x agua natural); pH de 9.67-10.5 en zonas críticas (letal para ajolote); hipereutroficación con fosfatos >1 mg/L. INVASIÓN BIOLÓGICA — carpas y tilapias dominan todos los canales; peces nativos confinados a una zona; insectos ausentes en áreas perturbadas. CRISIS AGRÍCOLA — 20 entrevistas unánimes: "mala calidad del agua enferma cultivos", dificultad para obtener ganancias, falta de asesoría técnica, agroquímicos usados ilegalmente en suelo de conservación. CRECIMIENTO URBANO DESCONTROLADO — 165 asentamientos (87 irregulares en suelo de conservación prohibido), 193,236 habitantes, expansión acelerada 2000-2012, con riesgo crítico en múltiples focos. COLAPSO ECOLÓGICO DOCUMENTADO — 14 ajolotes vivos en 2014 versus 2 avistamientos en 595 entrevistas 2019-2023 (reducción 99.4%). En 2024-2026, todos estos problemas persisten agravados. Las 40+ recomendaciones propuestas en el informe no fueron implementadas con urgencia. El ajolote no puede sobrevivir en el agua documentada por el gobierno en 2007. Los productores chinamperos no pueden ganar dinero en condiciones de agua contaminada. El territorio sigue siendo devorado por urbanización irregular. Que este diagnóstico integral existiera desde 2007 y que durante 18 años las autoridades no hayan actuado con urgencia es, en términos ambientales y jurídicos, un crimen de omisión documentado en un informe oficial de la propia AZP-CDMX. La academia advirtió. La ciencia midió. Los mapas hablan. El gobierno no actuó. Dieciocho años después, Xochimilco continúa colapsando y el ajolote, mascota oficial de CDMX, está siendo exterminado bajo vigilancia institucional.',
      },
    ],
  },
  {
    id: 'ciudad-perdio-lago',
    badge: '📖 Historia Ambiental · La Cigarra Editorial',
    badgeColor: 'bg-teal-800',
    year: 'Siglo XVI–XXI',
    author: 'Matthew Vitz — La Cigarra Editorial',
    title: 'La ciudad que perdió un lago — Matthew Vitz',
    intro: 'La Ciudad de México originalmente no era un valle seco, sino una gran cuenca lacustre integrada por los lagos de Texcoco, Xochimilco, Chalco, Xaltocan y Zumpango. Matthew Vitz analiza cómo una civilización construida sobre lagos terminó convirtiéndose en una enorme mancha urbana con graves problemas de agua, hundimientos y pérdida ecológica. El libro reconstruye este proceso de destrucción ambiental —y las resistencias que intentaron detenerlo— como clave para entender la crisis hídrica y climática del presente.',
    photos: [
      'https://media.base44.com/images/public/6a0001949163ade945a0c48b/b9c2d08fb_Sangregorio3.jpg',
    ],
    sourceUrl: 'https://drive.google.com/file/d/1WZADRWQMeDYXDGp-8QdY90LuXEVht1lY/view',
    sections: [
      {
        heading: 'El Valle de México: Una Gran Cuenca Lacustre',
        text: 'Durante siglos, los lagos de Texcoco, Xochimilco, Chalco, Xaltocan y Zumpango sostuvieron la agricultura chinampera, el transporte acuático y una enorme biodiversidad. La Ciudad de México no nació sobre tierra firme: nació sobre el agua. Esta civilización anfibia construyó canales, calzadas y chinampas para integrarse al paisaje lacustre, no para destruirlo. El libro de Vitz parte de este punto de partida para documentar cómo ese equilibrio fue desmantelado sistemáticamente a lo largo de siglos.',
      },
      {
        heading: 'La Conquista y el Agua como Obstáculo',
        text: 'Desde la conquista española, las autoridades coloniales y posteriormente los gobiernos modernos consideraron al agua como un obstáculo para el crecimiento urbano. Por ello se desarrollaron grandes obras hidráulicas para drenar la cuenca, controlar inundaciones y expandir la ciudad sobre antiguos lagos. El Gran Desagüe de 1607, el Gran Canal Porfiriano de 1886–1900 y el Drenaje Profundo del siglo XX son jalones de este proceso de destrucción sistemática de ecosistemas lacustres que habían sostenido civilizaciones por milenios.',
      },
      {
        heading: 'Despojo de Comunidades Campesinas y Pueblos Originarios',
        text: 'La destrucción ambiental no ocurrió en el vacío: desplazó comunidades campesinas y afectó profundamente a pueblos originarios y chinamperos de lugares como Xochimilco y Chalco. Las comunidades que dependían del lago —para alimentarse, transportarse, producir— vieron cómo su territorio y su modo de vida eran eliminados por decisiones tomadas lejos de ellas, sin consulta y sin compensación. Vitz documenta estas pérdidas humanas como parte inseparable de la catástrofe ecológica.',
      },
      {
        heading: 'Resistencia: Memoria de Defensa Ecológica',
        text: 'La devastación ambiental no ocurrió sin resistencia. Diversos movimientos sociales, científicos, campesinos y defensores ambientales lucharon para proteger los lagos, canales y áreas naturales frente a la urbanización descontrolada. Estas luchas representan una memoria de defensa ecológica y una alternativa para recuperar la relación histórica entre la ciudad y el agua. El libro recupera estas voces como evidencia de que siempre existieron alternativas al modelo de destrucción dominante.',
      },
      {
        heading: 'La Crisis Actual como Consecuencia Histórica',
        text: 'La actual crisis hídrica y climática de la Ciudad de México es consecuencia directa de siglos de destrucción ambiental. La desaparición de los lagos provocó pérdida de biodiversidad, hundimientos del suelo de hasta 9 metros en algunas zonas, escasez de agua y aumento de temperaturas urbanas. A través de mapas, archivos históricos y testimonios, el libro demuestra que no se trata de una crisis natural: es el resultado de decisiones políticas, económicas e hidráulicas tomadas a lo largo de generaciones.',
      },
      {
        heading: 'Restaurar los Humedales — La Deuda Histórica',
        text: 'Vitz plantea que recuperar la relación entre la ciudad y el agua no es una utopía —es una necesidad climática urgente. Restaurar humedales, recuperar la memoria lacustre del Valle de México y reconocer el valor de sistemas como las chinampas de Xochimilco son pasos esenciales hacia un futuro sustentable. Este argumento conecta directamente con el trabajo de Santuario Ajolote A.C.: la restauración del humedal xochimilca no es un proyecto local, es la respuesta a una deuda histórica de siglos con el ecosistema y las comunidades que lo habitaron.',
      },
    ],
  },
  {
    id: 'urbanizacion',
    badge: '🌿 Siglo XX–XXI · Crisis y Resistencia',
    badgeColor: 'bg-red-800',
    year: '1900–2026',
    author: 'Santuario Ajolote A.C.',
    title: 'Urbanización, Corrupción Inmobiliaria y Extinción — La Lucha por Xochimilco',
    intro: 'El siglo XX fue el más destructivo para Xochimilco. La explosión demográfica de la Ciudad de México, la industrialización y la corrupción sistémica transformaron irreversiblemente el paisaje lacustre. En el siglo XXI, el ajolote está funcionalmente extinto en su hábitat natural mientras redes de despojo inmobiliario, crimen organizado y omisión gubernamental siguen devorando las últimas chinampas. Santuario Ajolote A.C. ha documentado y denunciado estos crímenes ambientales ante múltiples autoridades.',
    sections: [
      {
        heading: 'Explosión Demográfica y Colapso del Acuífero',
        text: 'Entre 1940 y 1970, la población de la CDMX creció de 1.7 a 8.7 millones de habitantes. La perforación masiva de pozos en el acuífero del Valle de México provocó hundimientos del suelo de hasta 9 metros en algunas zonas. El abatimiento del acuífero alteró irreversiblemente el flujo hídrico natural hacia los lagos de Xochimilco, iniciando el colapso del sistema lacustre.',
      },
      {
        heading: '📰 NOTA PERIODÍSTICA — 70% del Suelo de Conservación Devastado (El Financiero, 2018)',
        text: 'Según el Consejo Ciudadano de Pueblos y Barrios de Xochimilco, en los últimos 20 años más de 140,000 personas se asentaron ilegalmente en zonas chinamperas y montañosas — San Francisco Tlalnepantla, Santa María Nativitas, San Gregorio Atlapulco — devastando el 70% de las 12,500 hectáreas de suelo de conservación. La Procuraduría Ambiental mantenía 31 resoluciones abiertas por reubicación, sin ejecución efectiva. [Fuente: El Financiero, abril 2018]',
      },
      {
        heading: '📰 NOTA PERIODÍSTICA — 200 Chinampas Devoradas en 10 Años (N+, 2023)',
        text: 'En menos de 10 años se han perdido más de 200 chinampas, devoradas por la mancha urbana. Además de los daños ecológicos, el crimen organizado ha penetrado el territorio de Xochimilco, controlando la venta ilegal de terrenos en suelo de conservación. Coyotes y redes delictivas lotifican y venden parcelas chinamperas como si fueran propiedad privada, generando asentamientos que destruyen canales, apantles y hábitat del ajolote. [Fuente: N+ Noticias / YouTube, 2023]',
      },
      {
        heading: '📰 NOTA PERIODÍSTICA — Operativo en Trancatitla: 5 Construcciones Ilegales Demolidas (La Jornada, feb. 2026)',
        text: 'En febrero de 2026, un operativo interinstitucional del Gobierno de CDMX retiró 5 construcciones irregulares en la zona chinampera de Trancatitla, Xochimilco, recuperando 1 hectárea de terreno lacustre. El operativo involucró a la CORENA, Secretaría de Gobierno, SSC, FGJ y CDDHH. Las autoridades señalaron que la vigilancia y monitoreo serán permanentes. Sin embargo, organizaciones como Santuario Ajolote denuncian que los operativos son insuficientes y esporádicos frente a la invasión sistemática que continúa. [Fuente: La Jornada, 19 febrero 2026]',
      },
      {
        heading: '📰 NOTA PERIODÍSTICA — Recuperación de 54.8 Hectáreas (SEDEMA CDMX, 2024)',
        text: 'La SEDEMA anunció como "histórica" la recuperación de 54.8 hectáreas de suelo de conservación en Xochimilco — 20.58 hectáreas ya invadidas más 34.22 protegidas preventivamente. Sin embargo, las organizaciones locales señalan que esta cifra es mínima frente a los miles de hectáreas ya perdidas permanentemente, y que sin persecución penal real a los responsables del despojo, los operativos son acciones simbólicas. [Fuente: SEDEMA CDMX / Clara Brugada, 2024]',
      },
      {
        heading: '⚖️ DENUNCIA SANTUARIO AJOLOTE — Caso Arca Tierra: Motores de Gasolina en Humedal',
        text: 'Santuario Ajolote A.C. (CIMA A.C.) presentó denuncia formal ante la PROFEPA, SEDEMA y la Fiscalía Ambiental contra la empresa Arca Tierra por el uso ilegal de motores de gasolina de 2 tiempos en los canales del ANP de Xochimilco. Estos motores expulsan residuos de aceite y gasolina directamente al agua, generando una capa de hidrocarburos que asfixia la fauna acuática, incluyendo al ajolote. La acción legal fue exitosa: se logró la suspensión de las embarcaciones motorizadas de Arca Tierra. Este caso documentó cómo empresas turísticas con discurso "eco-friendly" generan daño ambiental real mientras el gobierno omite fiscalización.',
      },
      {
        heading: '⚖️ DENUNCIA SANTUARIO AJOLOTE — Descargas de Aguas Residuales a Canales',
        text: 'Santuario Ajolote A.C. documentó y denunció ante SACMEX y la CONAGUA descargas clandestinas de aguas residuales sin tratamiento a los canales de Xochimilco. Los canales reciben aguas negras domésticas directamente desde asentamientos irregulares sin red de drenaje. Los análisis fisicoquímicos documentaron niveles de amonio, coliformes fecales y metales pesados incompatibles con la vida del ajolote. La denuncia señaló la complicidad de funcionarios de la alcaldía que autorizan conexiones ilegales a cambio de pagos informales.',
      },
      {
        heading: '⚖️ DENUNCIA SANTUARIO AJOLOTE — Canchas de Fútbol sobre Humedal',
        text: 'Santuario Ajolote A.C. documentó la construcción ilegal de canchas de fútbol rápido sobre humedal y suelo de conservación en la periferia de la zona chinampera. Estas obras, realizadas con relleno de cascajo, impermeabilizan el suelo, eliminan la recarga de acuífero y destruyen vegetación acuática. La denuncia fue presentada ante la PAOT (Procuraduría Ambiental y de Ordenamiento Territorial) y la CORENA. Los responsables cuentan con permisos "gestionados" ante funcionarios locales — evidencia de corrupción sistémica en la administración territorial.',
      },
      {
        heading: '🏚️ Corrupción Inmobiliaria y Mafia del Suelo de Conservación',
        text: 'El modelo de despojo territorial en Xochimilco opera mediante una red estructurada: (1) Coyotes captan familias de bajos recursos y les venden terrenos en suelo de conservación como si fueran propiedad privada; (2) Funcionarios locales de la alcaldía y delegaciones cobran "derechos" por no denunciar construcciones ilegales; (3) Una vez construido el inmueble, los ocupantes son usados políticamente — como base electoral — bloqueando cualquier desalojo; (4) Redes del crimen organizado controlan la lotificación ilegal en parajes alejados, amenazando a chinamperos y ejidatarios que se oponen. El resultado: chinampas convertidas en patios traseros de vecindades ilegales.',
      },
      {
        heading: '🔴 Colapso Poblacional — Cifras del Genocidio Ecológico',
        text: 'De ~6,000 ajolotes/km² en 1998 a solo 36/km² en 2014 — reducción del 99.4%. El censo CIMA A.C. 2019–2023 registró solo 2 avistamientos confirmados en 595 entrevistas a pescadores y chinamperos. Índice de Integridad Biótica: 6/25 — ecosistema gravemente alterado, al borde del colapso funcional. Las especies invasoras tilapia (Oreochromis niloticus) y carpa (Cyprinus carpio) ocupan los nichos ecológicos del ajolote. Paradoja: el ajolote es la mascota oficial de la CDMX y está siendo exterminado bajo la mirada institucional.',
      },
      {
        heading: '🧬 El Genoma Más Grande de la Historia — Mientras el Hábitat Colapsa',
        text: 'En 2018, Nowoshilow et al. publicaron en Nature el genoma completo del ajolote: 32 gigabases, el más grande jamás secuenciado en vertebrados — 10 veces el genoma humano. Este hito científico fue alcanzado cuando las poblaciones silvestres ya colapsaban. La paradoja define la crisis: el ajolote es el organismo más estudiado en laboratorios de 60 países y al mismo tiempo está funcionalmente extinto en el único lugar donde nació — los canales de Xochimilco. Sin acción política urgente, podría desaparecer silvestremente antes de 2030.',
      },
      {
        heading: '🌿 Resistencia — Santuario Ajolote A.C. desde las Chinampas',
        text: 'Frente al despojo institucional y la corrupción, Santuario Ajolote A.C. trabaja desde adentro: 11 familias genéticas conservadas, ~800 ejemplares reproducidos en 5 años, monitoreo continuo de canales, biofiltros artesanales en zonas críticas, denuncia legal activa y documentación pública de crímenes ambientales. La organización combina ciencia, derecho ambiental, economía circular y resistencia comunitaria. El objetivo es claro: recuperar el hábitat, reconstruir las poblaciones silvestres y hacer visibles a los responsables del ecocidio.',
      },
    ],
  },
];

// ─── Helpers ─────────────────────────────────────────────────────────────────
function isImageUrl(url) {
  return /\.(jpg|jpeg|png|webp|gif|avif)(\?.*)?$/i.test(url || '');
}

function docToArticulo(doc) {
  const allUrls = doc.file_urls || [];
  const imageUrls = allUrls.filter(isImageUrl);
  const nonImageUrls = allUrls.filter(u => !isImageUrl(u));
  const heroImage = imageUrls[0] || XOCHIMILCO_IMAGES[Math.abs(simpleHash(doc.id)) % XOCHIMILCO_IMAGES.length];
  return {
    id: doc.id,
    tipo: 'bd',
    badge: `${TYPE_ICONS[doc.document_type] || '📎'} ${TYPE_LABELS[doc.document_type] || 'Documento'} · Verificado ✅`,
    badgeColor: 'bg-emerald-700',
    year: doc.year || '',
    author: doc.author || doc.submitter_name || '',
    title: doc.name,
    intro: doc.description,
    image: heroImage,
    photos: imageUrls.length > 0 ? imageUrls : undefined,
    downloadFiles: nonImageUrls,
    sections: [],
    created_date: doc.created_date,
  };
}

// ─── Modal de artículo completo ───────────────────────────────────────────────
function ArticuloModal({ art, onClose }) {
  if (!art) return null;
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-start justify-center bg-black/70 px-4 py-8 overflow-y-auto"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.97 }}
          transition={{ type: 'spring', damping: 28, stiffness: 300 }}
          className="bg-card rounded-3xl shadow-2xl w-full max-w-2xl overflow-hidden my-auto"
          onClick={e => e.stopPropagation()}
        >
          {/* Hero */}
          <div className="relative h-72">
            <img src={art.image} alt={art.title} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
            <button
              onClick={onClose}
              className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/50 hover:bg-black/70 flex items-center justify-center transition-colors"
            >
              <X className="w-5 h-5 text-white" />
            </button>
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <Badge className={`${art.badgeColor} text-white border-0 text-xs mb-2`}>{art.badge}</Badge>
              <h2 className="font-heading text-2xl font-bold text-white leading-tight">{art.title}</h2>
              <div className="flex items-center gap-3 mt-2 flex-wrap">
                {art.year && <span className="text-white/70 text-xs flex items-center gap-1"><Calendar className="w-3 h-3" />{art.year}</span>}
                {art.author && <span className="text-white/70 text-xs flex items-center gap-1"><User className="w-3 h-3" />{art.author}</span>}
              </div>
            </div>
          </div>

          {/* Contenido */}
          <div className="px-7 py-6 space-y-5 max-h-[60vh] overflow-y-auto">
            <p className="text-sm leading-7 text-foreground font-medium border-l-4 border-amber-400 pl-4 bg-amber-50 rounded-r-xl py-3 pr-3">{art.intro}</p>

            {/* ── Galería unificada: todas las fotos visibles + descarga individual ── */}
            {art.photos?.length > 0 && (
              <div className="border-t border-border/40 pt-4 space-y-3">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                    📷 {art.photos.length === 1 ? 'Imagen del documento' : `Galería — ${art.photos.length} imágenes`}
                  </p>
                </div>
                <div className="space-y-3">
                  {art.photos.map((url, i) => (
                    <div key={i} className="relative group rounded-xl overflow-hidden border border-border/30">
                      <img
                        src={url}
                        alt={`${art.title} — imagen ${i + 1}`}
                        className="w-full object-contain max-h-80 bg-gray-50"
                      />
                      <a
                        href={url}
                        download
                        target="_blank"
                        rel="noopener noreferrer"
                        className="absolute top-2 right-2 inline-flex items-center gap-1.5 bg-black/70 hover:bg-black/90 text-white text-xs font-medium px-3 py-1.5 rounded-lg transition-colors opacity-0 group-hover:opacity-100"
                        onClick={e => e.stopPropagation()}
                      >
                        <Download className="w-3.5 h-3.5" />
                        Descargar
                      </a>
                    </div>
                  ))}
                </div>
                {/* Botones de descarga siempre visibles debajo */}
                <div className="flex flex-wrap gap-2 pt-1">
                  {art.photos.map((url, i) => (
                    <a key={i} href={url} download target="_blank" rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs text-primary border border-primary/20 rounded-lg px-2.5 py-1.5 hover:bg-primary/5 transition-colors font-medium">
                      <Download className="w-3 h-3" />
                      {art.photos.length === 1 ? 'Descargar imagen' : `Img ${i + 1}`}
                    </a>
                  ))}
                </div>
              </div>
            )}

            {/* Imagen hero descargable si no hay galería de fotos */}
            {!art.photos && art.image && (
              <div className="border-t border-border/40 pt-4 space-y-2">
                <div className="relative group rounded-xl overflow-hidden border border-border/30">
                  <img src={art.image} alt={art.title} className="w-full object-contain max-h-80 bg-gray-50" />
                  <a href={art.image} download target="_blank" rel="noopener noreferrer"
                    className="absolute top-2 right-2 inline-flex items-center gap-1.5 bg-black/70 hover:bg-black/90 text-white text-xs font-medium px-3 py-1.5 rounded-lg transition-colors opacity-0 group-hover:opacity-100"
                    onClick={e => e.stopPropagation()}>
                    <Download className="w-3.5 h-3.5" /> Descargar
                  </a>
                </div>
                <a href={art.image} download target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs text-primary border border-primary/20 rounded-lg px-2.5 py-1.5 hover:bg-primary/5 transition-colors font-medium">
                  <Download className="w-3 h-3" /> Descargar imagen
                </a>
              </div>
            )}

            {art.sections?.map((s, i) => (
              <div key={i} className="space-y-2">
                <h3 className="font-heading font-bold text-base text-primary border-b border-primary/10 pb-1">{s.heading}</h3>
                <p className="text-sm leading-7 text-foreground">{s.text}</p>
              </div>
            ))}

            {/* Videos */}
            {art.videos?.length > 0 && (
              <div className="border-t border-border/40 pt-4 space-y-3">
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Videos documentales</p>
                {art.videos.map((url, i) => (
                  <video key={i} src={url} controls className="w-full rounded-xl" />
                ))}
              </div>
            )}

            {art.sourceUrl && (
              <div className="border-t border-border/40 pt-4">
                <a href={art.sourceUrl} target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-primary border border-primary/20 rounded-xl px-4 py-2 hover:bg-primary/5 transition-colors font-medium">
                  <ExternalLink className="w-4 h-4" /> Leer publicación original (PDF)
                </a>
              </div>
            )}

            {art.downloadFiles?.length > 0 && (
              <div className="border-t border-border/40 pt-4">
                <p className="text-xs font-semibold text-muted-foreground mb-2 uppercase tracking-wide">Archivos adjuntos</p>
                <div className="flex flex-wrap gap-2">
                  {art.downloadFiles.map((url, i) => (
                    <a key={i} href={url} download target="_blank" rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm text-primary border border-primary/20 rounded-xl px-3 py-1.5 hover:bg-primary/5 transition-colors">
                      <Download className="w-4 h-4" /> Archivo {i + 1}
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="px-7 pb-6">
            <button onClick={onClose}
              className="w-full py-2.5 rounded-2xl border border-border/60 text-sm font-medium hover:bg-muted/50 transition-colors">
              Cerrar
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

// ─── Tarjeta de artículo (thumbnail) ─────────────────────────────────────────
function ArticuloCard({ art, index, onClick }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.04 }}
      onClick={() => onClick(art)}
      className="rounded-2xl border border-amber-200/50 overflow-hidden shadow-md hover:shadow-xl transition-all bg-card cursor-pointer group"
    >
      {/* Hero image */}
      <div className="relative h-52 overflow-hidden">
        <img src={art.image} alt={art.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-4">
          <Badge className={`${art.badgeColor} text-white border-0 text-xs mb-1.5`}>{art.badge}</Badge>
          <h2 className="font-heading text-base font-bold text-white leading-tight line-clamp-2">{art.title}</h2>
          <div className="flex items-center gap-3 mt-1 flex-wrap">
            {art.year && <span className="text-white/70 text-xs">{art.year}</span>}
            {art.author && <span className="text-white/60 text-xs">✍️ {art.author}</span>}
          </div>
        </div>
      </div>

      {/* Intro preview + CTA */}
      <div className="px-4 py-3">
        <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2">{art.intro}</p>
        <div className="flex items-center gap-1 mt-2 text-xs text-primary font-medium group-hover:gap-2 transition-all">
          Leer artículo completo <ChevronRight className="w-3.5 h-3.5" />
        </div>
      </div>
    </motion.div>
  );
}

// ─── Componente principal ─────────────────────────────────────────────────────
export default function HistoriaXochimilcoInline() {
  const [showForm, setShowForm] = useState(false);
  const [selectedArt, setSelectedArt] = useState(null);
  const [search, setSearch] = useState('');

  const { data: docsRaw = [], isLoading } = useQuery({
    queryKey: ['historicalDocs'],
    queryFn: () => base44.entities.HistoricalDocument.filter({ status: 'approved' }, '-created_date', 100),
  });

  // Combinar: docs de BD primero (más nuevos arriba), luego artículos fijos
  const todosLosArticulos = useMemo(() => {
    const titulosFijos = new Set(ARTICULOS_FIJOS.map(a => a.title.toLowerCase().trim()));
    // Excluir docs de BD que dupliquen un artículo fijo (mismo título)
    const deBd = docsRaw
      .filter(doc => !titulosFijos.has((doc.name || '').toLowerCase().trim()))
      .map(docToArticulo);
    // Asignar imagen: usar primera foto propia si existe, luego IMAGES_FIJOS, luego hash pool
    const fijos = ARTICULOS_FIJOS.map(a => ({
      ...a,
      image: a.photos?.[0] || IMAGES_FIJOS[a.id] || getImageForId(a.id),
    }));
    return [...deBd, ...fijos];
  }, [docsRaw]);

  const filtrados = useMemo(() => {
    if (!search.trim()) return todosLosArticulos;
    const q = search.toLowerCase();
    return todosLosArticulos.filter(a =>
      a.title?.toLowerCase().includes(q) ||
      a.intro?.toLowerCase().includes(q) ||
      a.author?.toLowerCase().includes(q) ||
      a.year?.toLowerCase().includes(q) ||
      a.badge?.toLowerCase().includes(q) ||
      a.sections?.some(s => s.text?.toLowerCase().includes(q) || s.heading?.toLowerCase().includes(q))
    );
  }, [todosLosArticulos, search]);

  return (
    <div className="space-y-8">

      {/* Banner comunitario */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
        className="relative rounded-3xl overflow-hidden shadow-2xl min-h-[260px]">
        <img
          src="https://media.base44.com/images/public/6a0001949163ade945a0c48b/efffa67b1_CHINAMPAS.jpg"
          alt="Chinampas históricas de Xochimilco"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-black/20" />
        <div className="relative z-10 px-8 py-10 md:px-12 md:py-12 max-w-2xl">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-amber-400 text-lg">🏛️</span>
            <span className="text-amber-400 text-xs font-bold uppercase tracking-widest">Archivo Histórico Comunitario</span>
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-white leading-tight mb-3">
            La memoria de un pueblo<br />
            <span className="text-amber-400">se construye en comunidad</span>
          </h2>
          <p className="text-white/80 text-sm leading-relaxed mb-6">
            <span className="text-amber-300 font-semibold">Te invitamos, pueblo de Xochimilco</span> — chinamperos, investigadores, vecinos, familias — a compartir tus documentos históricos.
          </p>
          <button
            onClick={() => setShowForm(true)}
            className="group inline-flex items-center gap-3 px-6 py-3.5 rounded-2xl bg-amber-500 hover:bg-amber-400 text-black font-bold text-sm transition-all shadow-lg hover:scale-105"
          >
            <Plus className="w-5 h-5 transition-transform group-hover:rotate-90" />
            Compartir mi documento histórico
          </button>
        </div>
      </motion.div>

      {/* Buscador */}
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
        <Input
          placeholder="Buscar en todos los artículos — por título, autor, época, tema…"
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="pl-11 rounded-2xl h-12 text-base border-amber-200/60 focus:border-amber-400"
        />
        {search && (
          <button onClick={() => setSearch('')}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {search && (
        <p className="text-xs text-muted-foreground -mt-4">
          {filtrados.length} artículo{filtrados.length !== 1 ? 's' : ''} encontrado{filtrados.length !== 1 ? 's' : ''}
        </p>
      )}

      {/* Grid de artículos */}
      {isLoading ? (
        <div className="py-12 text-center text-sm text-muted-foreground">Cargando artículos…</div>
      ) : filtrados.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-border p-10 text-center">
          <Search className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
          <p className="text-sm text-muted-foreground">No se encontraron artículos con esos criterios.</p>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtrados.map((art, i) => (
            <ArticuloCard key={art.id} art={art} index={i} onClick={setSelectedArt} />
          ))}
        </div>
      )}

      {/* Modal artículo completo */}
      {selectedArt && <ArticuloModal art={selectedArt} onClose={() => setSelectedArt(null)} />}

      {/* Modal formulario */}
      <AnimatePresence>
        {showForm && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">
            <motion.div initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }}
              className="bg-card rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between px-6 py-4 border-b border-border/50 sticky top-0 bg-card z-10">
                <div>
                  <h2 className="font-heading font-bold text-lg">Agregar Documento Histórico</h2>
                  <p className="text-xs text-muted-foreground">Tu contribución será revisada antes de publicarse</p>
                </div>
                <button onClick={() => setShowForm(false)} className="rounded-lg p-1.5 hover:bg-muted/50 transition-colors">
                  <X className="w-5 h-5 text-muted-foreground" />
                </button>
              </div>
              <div className="px-6 py-4">
                <SubmitDocumentForm onClose={() => setShowForm(false)} />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}