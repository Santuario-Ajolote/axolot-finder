// Medios del Proyecto Rescate de 7 Chinampas
const BASE = 'https://media.base44.com/images/public/6a0001949163ade945a0c48b';

export const RESCATE_MEDIA = {
  hero: `${BASE}/453a9adab_chinampaychinamperoconsuobramaestrafotoprincipal.jpeg`,
  satellite: `${BASE}/73461bb13_Sangregorio3.JPG`,
  before: `${BASE}/7705468bd_chinampaantesdelarestauracion.jpeg`,
  restored1: `${BASE}/ef3aa0c64_chinamparestaurada.jpeg`,
  restored2: `${BASE}/464e179b4_chinamparestaurada1.jpeg`,
  restored3: `${BASE}/62e17b12b_chinamparestaurada2.jpeg`,
  restored4: `${BASE}/4bea4037a_chinamparestaurada3.jpeg`,
  restored5: `${BASE}/5b58a7186_WhatsAppImage2026-05-14at1306332.jpeg`,
};

export const RESCATE_VIDEOS = {
  general: 'iZ3uZPJj7w0',
  sobrevuelo: '4VoHpfzvVO0',
};

export const RESCATE_GALLERY = [
  { url: RESCATE_MEDIA.before, caption: { es: 'Antes de la restauración — Humedal de San Gregorio Atlapulco', en: 'Before restoration — San Gregorio Atlapulco Wetland' } },
  { url: RESCATE_MEDIA.restored1, caption: { es: 'Chinampa restaurada con trazo de canales recuperado', en: 'Restored chinampa with recovered canal layout' } },
  { url: RESCATE_MEDIA.restored2, caption: { es: 'Trabajo comunitario en el humedal', en: 'Community work in the wetland' } },
  { url: RESCATE_MEDIA.restored3, caption: { es: 'Siembra y recuperación agrícola', en: 'Planting and agricultural recovery' } },
  { url: RESCATE_MEDIA.restored4, caption: { es: 'Chinampa restaurada — vista aérea', en: 'Restored chinampa — aerial view' } },
  { url: RESCATE_MEDIA.restored5, caption: { es: 'Suelo preparado para cultivo', en: 'Soil prepared for cultivation' } },
  { url: RESCATE_MEDIA.satellite, caption: { es: 'Mapa satelital — medidas del sitio de rescate (180.21 m)', en: 'Satellite map — rescue site measurements (180.21 m)' } },
];

// Diagrama de la red viva de restauración (Sección 8)
export const RESCATE_FLOW = [
  { es: 'Cuerpo de agua', en: 'Water body', icon: '💧' },
  { es: 'Canales restaurados', en: 'Restored canals', icon: '🌊' },
  { es: 'Chinampas', en: 'Chinampas', icon: '🌾' },
  { es: 'Biofiltros', en: 'Biofilters', icon: '🌿' },
  { es: 'Humedales artificiales', en: 'Artificial wetlands', icon: '🪷' },
  { es: 'Agua con mejores condiciones', en: 'Better quality water', icon: '✨' },
  { es: 'Recuperación de hábitat', en: 'Habitat recovery', icon: '🏞️' },
  { es: 'Biodiversidad', en: 'Biodiversity', icon: '🦎' },
  { es: 'Agricultura chinampera', en: 'Chinampa agriculture', icon: '🥬' },
  { es: 'Comunidad', en: 'Community', icon: '👥' },
];

export const RESCATE_SECTIONS = [
  {
    num: 1,
    title: { es: 'Presentación del Proyecto', en: 'Project Overview' },
    body: {
      es: 'Agua por Xochimilco es un proyecto de restauración socioecológica desarrollado por Santuario Ajolote, cuyo objetivo es recuperar la funcionalidad hidrológica de una zona estratégica del humedal de San Gregorio Atlapulco, Xochimilco.\n\nEl proyecto surge de una problemática acumulada durante décadas: modificación de los flujos de agua, hundimiento diferencial del suelo, inundación de antiguas zonas agrícolas, pérdida de canales, deterioro de chinampas, contaminación del agua y disminución de la biodiversidad.\n\nLa propuesta no consiste únicamente en restaurar una chinampa. Se busca recuperar un sistema completo.',
      en: 'Agua por Xochimilco is a socio-ecological restoration project developed by Santuario Ajolote, whose goal is to recover the hydrological functionality of a strategic area of the San Gregorio Atlapulco wetland in Xochimilco.\n\nThe project arises from decades of accumulated problems: modification of water flows, differential soil subsidence, flooding of former agricultural zones, loss of canals, deterioration of chinampas, water pollution, and loss of biodiversity.\n\nThe proposal is not simply to restore one chinampa. It seeks to recover an entire system.',
    },
    system: {
      es: 'agua + canales + chinampas + biofiltros + vegetación + agricultura + biodiversidad + comunidad',
      en: 'water + canals + chinampas + biofilters + vegetation + agriculture + biodiversity + community',
    },
  },
  {
    num: 2,
    title: { es: 'El Problema', en: 'The Problem' },
    body: {
      es: 'El sistema chinampero de San Gregorio Atlapulco ha sufrido una transformación profunda. El hundimiento del suelo, las modificaciones de los flujos hidráulicos, la contaminación y el abandono de determinadas zonas agrícolas han provocado la pérdida de funcionalidad de canales y chinampas.\n\nEl proyecto documenta antecedentes de inundación y hundimiento del suelo desde la década de 1980, incluyendo afectaciones importantes a las zonas agrícolas de San Gregorio Atlapulco.',
      en: 'The chinampa system of San Gregorio Atlapulco has undergone a profound transformation. Soil subsidence, modifications to hydraulic flows, pollution, and the abandonment of certain agricultural zones have caused the loss of functionality in canals and chinampas.\n\nThe project documents flooding and soil subsidence dating back to the 1980s, including significant impacts on the agricultural zones of San Gregorio Atlapulco.',
    },
    chain: {
      es: ['Alteración hidráulica', 'Pérdida de chinampas', 'Pérdida de canales', 'Pérdida de biodiversidad', 'Abandono agrícola', 'Mayor deterioro del ecosistema'],
      en: ['Hydraulic alteration', 'Loss of chinampas', 'Loss of canals', 'Loss of biodiversity', 'Agricultural abandonment', 'Greater ecosystem deterioration'],
    },
    media: RESCATE_MEDIA.before,
    mediaCaption: { es: 'Antes de la restauración — zona degradada del humedal', en: 'Before restoration — degraded wetland area' },
  },
  {
    num: 3,
    title: { es: 'La Solución: Restaurar el Sistema Hidrológico', en: 'The Solution: Restore the Hydrological System' },
    body: {
      es: 'El proyecto propone aprovechar nuevamente la dinámica natural del agua existente en la zona. El objetivo es que el agua vuelva a circular dentro del sistema de manera funcional. No se pretende solamente retirar agua de una zona inundada. Se pretende recuperar la relación histórica entre el agua y la chinampa.',
      en: 'The project proposes to harness once again the natural water dynamics existing in the area. The goal is for water to circulate within the system in a functional way. It is not simply about removing water from a flooded zone. It is about recovering the historical relationship between water and the chinampa.',
    },
    steps: {
      es: ['Recuperar los flujos de agua', 'Reconectar cuerpos de agua existentes', 'Recuperar los canales históricos', 'Restaurar las chinampas', 'Integrar el sistema con los biofiltros existentes', 'Recuperar vegetación nativa', 'Reactivar la producción agrícola', 'Generar hábitat para fauna y flora'],
      en: ['Recover water flows', 'Reconnect existing water bodies', 'Recover historical canals', 'Restore chinampas', 'Integrate the system with existing biofilters', 'Recover native vegetation', 'Reactivate agricultural production', 'Generate habitat for fauna and flora'],
    },
  },
  {
    num: 4,
    title: { es: 'Área de Intervención', en: 'Intervention Area' },
    body: {
      es: 'El proyecto se desarrolla en los parajes de La Espejea y Tlalmelaqui, en San Gregorio Atlapulco. Dentro de esta zona se encuentra un cuerpo de agua que representa una oportunidad estratégica para recuperar la conectividad hidrológica del sistema.\n\nEl proyecto contempla utilizar este cuerpo de agua como punto de captación y distribución para recuperar la conexión con las chinampas y posteriormente conducir el flujo hacia la red de biofiltros existente.',
      en: 'The project is being developed in the parajes (localities) of La Espejea and Tlalmelaqui, in San Gregorio Atlapulco. Within this zone there is a water body that represents a strategic opportunity to recover the hydrological connectivity of the system.\n\nThe project plans to use this water body as a collection and distribution point to recover the connection with the chinampas and subsequently channel the flow toward the existing biofilter network.',
    },
    media: RESCATE_MEDIA.satellite,
    mediaCaption: { es: 'Mapa satelital del sitio — distancia medida: 180.21 m entre HumedalSanGregorio2 y HumedalSanGregorio3', en: 'Satellite map of the site — measured distance: 180.21 m between HumedalSanGregorio2 and HumedalSanGregorio3' },
  },
  {
    num: 5,
    title: { es: 'Recuperación de las Chinampas', en: 'Chinampa Recovery' },
    body: {
      es: 'Uno de los componentes centrales es la recuperación de siete chinampas y sus canales circundantes. Estas estructuras agrícolas forman parte del sistema tradicional de producción de Xochimilco y representan también importantes unidades ecológicas.\n\nEl proyecto documenta particularmente la recuperación de chinampas asociadas a Agustín Galicia y Roy Galicia, así como la recuperación del trazo histórico de las siete chinampas.',
      en: 'One of the central components is the recovery of seven chinampas and their surrounding canals. These agricultural structures are part of Xochimilco\'s traditional production system and also represent important ecological units.\nThe project specifically documents the recovery of chinampas associated with Agustín Galicia and Roy Galicia, as well as the recovery of the historical layout of the seven chinampas.',
    },
    list: {
      es: ['Recuperación del trazo de los canales', 'Limpieza y desazolve', 'Recuperación de superficies agrícolas', 'Poda y chaponeo', 'Reforestación con ahuejote', 'Recuperación de vegetación', 'Reincorporación de actividades agrícolas', 'Reconexión hidráulica', 'Integración con sistemas de biofiltración'],
      en: ['Recovery of canal layout', 'Cleaning and dredging', 'Recovery of agricultural surfaces', 'Pruning and clearing', 'Reforestation with ahuejote', 'Vegetation recovery', 'Reintegration of agricultural activities', 'Hydraulic reconnection', 'Integration with biofiltration systems'],
    },
    media: RESCATE_MEDIA.restored1,
    mediaCaption: { es: 'Chinampa restaurada con trazo de canales recuperado', en: 'Restored chinampa with recovered canal layout' },
  },
  {
    num: 6,
    title: { es: 'Recuperación de los Canales', en: 'Canal Recovery' },
    body: {
      es: 'Los canales son la infraestructura ecológica que permite que el sistema chinampero funcione. Por ello, la recuperación de las chinampas requiere necesariamente recuperar sus canales. El canal deja de ser una frontera entre chinampas. Vuelve a convertirse en una infraestructura ecológica.',
      en: 'Canals are the ecological infrastructure that allows the chinampa system to function. Therefore, chinampa recovery necessarily requires recovering their canals. The canal ceases to be a border between chinampas. It once again becomes ecological infrastructure.',
    },
    list: {
      es: ['Limpieza', 'Desazolve', 'Recuperación del trazo', 'Eliminación de vegetación invasiva cuando corresponda', 'Recuperación de conexiones hidráulicas', 'Recuperación de flujos', 'Mantenimiento periódico'],
      en: ['Cleaning', 'Dredging', 'Layout recovery', 'Removal of invasive vegetation where applicable', 'Recovery of hydraulic connections', 'Recovery of flows', 'Periodic maintenance'],
    },
    media: RESCATE_MEDIA.restored2,
    mediaCaption: { es: 'Trabajo comunitario en la recuperación de canales', en: 'Community work in canal recovery' },
  },
  {
    num: 7,
    title: { es: 'Red de Biofiltros', en: 'Biofilter Network' },
    body: {
      es: 'Uno de los componentes más importantes del proyecto es su integración con la red de biofiltros y humedales artificiales desarrollada previamente por Santuario Ajolote. El objetivo es aprovechar la restauración hidrológica para incorporar mayor cantidad de agua al sistema de tratamiento natural.\n\nLos biofiltros utilizan procesos biológicos asociados a plantas acuáticas, microorganismos y sustratos para contribuir a la reducción de contaminantes. El proyecto no parte de cero: se está ampliando y conectando una infraestructura de restauración que ya existe.',
      en: 'One of the most important components of the project is its integration with the network of biofilters and artificial wetlands previously developed by Santuario Ajolote. The goal is to leverage hydrological restoration to incorporate more water into the natural treatment system.\n\nBiofilters use biological processes associated with aquatic plants, microorganisms, and substrates to help reduce pollutants. The project does not start from scratch: it is expanding and connecting restoration infrastructure that already exists.',
    },
  },
  {
    num: 8,
    title: { es: 'Una Red Viva de Restauración', en: 'A Living Restoration Network' },
    body: {
      es: 'La propuesta puede entenderse como una secuencia interconectada. No estamos construyendo elementos aislados. Estamos reconstruyendo la conectividad de un ecosistema.',
      en: 'The proposal can be understood as an interconnected sequence. We are not building isolated elements. We are reconstructing the connectivity of an ecosystem.',
    },
    isFlow: true,
  },
  {
    num: 9,
    title: { es: 'Restauración Ecológica', en: 'Ecological Restoration' },
    body: {
      es: 'La restauración de las chinampas incluye la recuperación de vegetación nativa. Particularmente importante es el ahuejote, árbol tradicional del paisaje chinampero. La recuperación vegetal se complementa con la recuperación de los canales y del flujo de agua.',
      en: 'Chinampa restoration includes the recovery of native vegetation. Particularly important is the ahuejote, the traditional tree of the chinampa landscape. Vegetation recovery is complemented by the recovery of canals and water flow.',
    },
    list: {
      es: ['Estabilizar bordes', 'Generar sombra', 'Crear refugios para fauna', 'Recuperar paisaje', 'Favorecer biodiversidad', 'Recuperar elementos tradicionales del sistema chinampero'],
      en: ['Stabilize edges', 'Generate shade', 'Create wildlife refuges', 'Recover landscape', 'Favor biodiversity', 'Recover traditional elements of the chinampa system'],
    },
    media: RESCATE_MEDIA.restored3,
    mediaCaption: { es: 'Reforestación y siembra en chinampa restaurada', en: 'Reforestation and planting in restored chinampa' },
  },
  {
    num: 10,
    title: { es: 'Agricultura como Herramienta de Conservación', en: 'Agriculture as a Conservation Tool' },
    body: {
      es: 'La chinampa restaurada no debe convertirse simplemente en un espacio demostrativo. Debe recuperar su función productiva. La agricultura funciona aquí como una herramienta de conservación: una chinampa productiva es una chinampa viva. La recuperación de la producción también permite fortalecer a las familias chinamperas y conservar conocimientos tradicionales.',
      en: 'The restored chinampa should not simply become a demonstration space. It must recover its productive function. Agriculture works here as a conservation tool: a productive chinampa is a living chinampa. The recovery of production also strengthens chinampa families and preserves traditional knowledge.',
    },
    media: RESCATE_MEDIA.restored4,
    mediaCaption: { es: 'Chinampa restaurada — vista aérea con actividades agrícolas', en: 'Restored chinampa — aerial view with agricultural activities' },
  },
  {
    num: 11,
    title: { es: 'Recuperación del Hábitat del Ajolote', en: 'Axolotl Habitat Recovery' },
    body: {
      es: 'Todo el proyecto tiene como uno de sus objetivos ambientales fundamentales la recuperación del hábitat del ajolote mexicano (Ambystoma mexicanum). Pero la estrategia no consiste simplemente en introducir ajolotes. Primero debemos recuperar el ecosistema.\n\nRestaurar el humedal es restaurar el hábitat del ajolote.',
      en: 'The entire project has as one of its fundamental environmental goals the recovery of the habitat of the Mexican axolotl (Ambystoma mexicanum). But the strategy is not simply to introduce axolotls. First we must recover the ecosystem.\n\nRestoring the wetland is restoring the axolotl\'s habitat.',
    },
    list: {
      es: ['Agua con mejores condiciones', 'Refugios', 'Vegetación', 'Canales funcionales', 'Biodiversidad', 'Conectividad ecológica', 'Reducción de contaminantes', 'Disminución de perturbaciones'],
      en: ['Better quality water', 'Refuges', 'Vegetation', 'Functional canals', 'Biodiversity', 'Ecological connectivity', 'Pollutant reduction', 'Reduced disturbances'],
    },
    media: RESCATE_MEDIA.restored5,
    mediaCaption: { es: 'Suelo preparado — hábitat en recuperación', en: 'Prepared soil — habitat under recovery' },
  },
  {
    num: 12,
    title: { es: 'Un Proyecto que Ya Está en Ejecución', en: 'A Project Already Underway' },
    body: {
      es: 'Una característica fundamental de esta propuesta es que no se trata de un proyecto conceptual. Santuario Ajolote ya cuenta con experiencia previa en la zona y con infraestructura de restauración desarrollada mediante el programa Agua por Xochimilco. Los biofiltros instalados se encontraban operativos durante 2025 y el sistema había mostrado una mejora significativa en sus condiciones de funcionamiento.',
      en: 'A fundamental characteristic of this proposal is that it is not a conceptual project. Santuario Ajolote already has prior experience in the area and restoration infrastructure developed through the Agua por Xochimilco program. The installed biofilters were operational during 2025 and the system had shown significant improvement in its operating conditions.',
    },
    list: {
      es: ['Implementación de biofiltros', 'Mantenimiento de biofiltros', 'Ampliación de la red', 'Diagnóstico hidrológico', 'Recuperación de canales', 'Trabajos de limpieza', 'Recuperación del trazo de chinampas', 'Reforestación', 'Trabajo con productores', 'Integración de técnicas agrícolas', 'Documentación histórica del sistema', 'Participación comunitaria'],
      en: ['Biofilter implementation', 'Biofilter maintenance', 'Network expansion', 'Hydrological diagnosis', 'Canal recovery', 'Cleaning work', 'Chinampa layout recovery', 'Reforestation', 'Work with producers', 'Integration of agricultural techniques', 'Historical documentation of the system', 'Community participation'],
    },
  },
  {
    num: 13,
    title: { es: 'Conocimiento Histórico para Restaurar el Futuro', en: 'Historical Knowledge to Restore the Future' },
    body: {
      es: 'Una parte particularmente importante del proyecto es la recuperación de información histórica. Se han utilizado fotografías históricas, mapas y observaciones del territorio para identificar antiguos cuerpos de agua, canales y trazos de chinampas. Esto permite que la restauración no sea solamente una intervención contemporánea. Se busca recuperar parte de la estructura ecológica que existía anteriormente.',
      en: 'A particularly important part of the project is the recovery of historical information. Historical photographs, maps, and territorial observations have been used to identify former water bodies, canals, and chinampa layouts. This allows the restoration to be not only a contemporary intervention. It seeks to recover part of the ecological structure that previously existed.',
    },
  },
  {
    num: 14,
    title: { es: 'Componente Social', en: 'Social Component' },
    body: {
      es: 'La restauración ambiental no puede separarse de la comunidad. Por ello, el proyecto trabaja directamente con productores y familias chinamperas. El modelo desarrollado por Santuario Ajolote busca demostrar que la conservación ambiental y el desarrollo económico comunitario pueden ser complementarios.',
      en: 'Environmental restoration cannot be separated from the community. Therefore, the project works directly with producers and chinampa families. The model developed by Santuario Ajolote seeks to demonstrate that environmental conservation and community economic development can be complementary.',
    },
    socialList: {
      es: ['Producción', 'Conocimiento', 'Paisaje', 'Empleo', 'Biodiversidad', 'Identidad'],
      en: ['Production', 'Knowledge', 'Landscape', 'Employment', 'Biodiversity', 'Identity'],
    },
  },
  {
    num: 15,
    title: { es: 'Modelo de Restauración Replicable', en: 'Replicable Restoration Model' },
    body: {
      es: 'Uno de los objetivos más importantes del proyecto es desarrollar un modelo que pueda reproducirse en otras zonas de Xochimilco. Si el modelo funciona en San Gregorio Atlapulco, puede adaptarse a otros sistemas de canales y chinampas.',
      en: 'One of the most important objectives of the project is to develop a model that can be replicated in other areas of Xochimilco. If the model works in San Gregorio Atlapulco, it can be adapted to other canal and chinampa systems.',
    },
    flowSteps: {
      es: ['Diagnosticar', 'Reconectar', 'Restaurar', 'Filtrar', 'Producir', 'Monitorear', 'Replicar'],
      en: ['Diagnose', 'Reconnect', 'Restore', 'Filter', 'Produce', 'Monitor', 'Replicate'],
    },
  },
  {
    num: 16,
    title: { es: 'Impacto Esperado', en: 'Expected Impact' },
    body: {
      es: 'La recuperación del sistema permitirá generar beneficios simultáneos en múltiples dimensiones.',
      en: 'The recovery of the system will generate simultaneous benefits across multiple dimensions.',
    },
    impact: {
      ambiental: {
        es: ['Recuperación de conectividad hídrica', 'Mejora de las condiciones del agua', 'Recuperación de hábitat', 'Incremento de biodiversidad', 'Recuperación de vegetación nativa'],
        en: ['Recovery of hydrological connectivity', 'Improved water conditions', 'Habitat recovery', 'Increased biodiversity', 'Recovery of native vegetation'],
      },
      agricola: {
        es: ['Recuperación de superficies productivas', 'Fortalecimiento de la agricultura chinampera', 'Conservación de técnicas tradicionales', 'Recuperación de semillas y cultivos locales'],
        en: ['Recovery of productive surfaces', 'Strengthening of chinampa agriculture', 'Conservation of traditional techniques', 'Recovery of local seeds and crops'],
      },
      social: {
        es: ['Fortalecimiento de productores', 'Participación comunitaria', 'Recuperación de conocimientos tradicionales', 'Generación de capacidades locales'],
        en: ['Strengthening of producers', 'Community participation', 'Recovery of traditional knowledge', 'Generation of local capacities'],
      },
      conservacion: {
        es: ['Recuperación del hábitat del ajolote', 'Fortalecimiento de la red de humedales', 'Generación de información científica', 'Construcción de un modelo replicable'],
        en: ['Recovery of axolotl habitat', 'Strengthening of the wetland network', 'Generation of scientific information', 'Construction of a replicable model'],
      },
    },
  },
  {
    num: 17,
    title: { es: 'Un Modelo de Restauración Socioecológica', en: 'A Socio-Ecological Restoration Model' },
    body: {
      es: 'Agua por Xochimilco no debe entenderse únicamente como una obra hidráulica. Es un proyecto de restauración socioecológica.\n\nRecuperar el agua sin recuperar las chinampas sería insuficiente. Recuperar las chinampas sin recuperar a los productores sería insuficiente. Recuperar productores sin recuperar el agua sería insuficiente. Y recuperar el agua y las chinampas sin recuperar el tejido comunitario tampoco sería suficiente.',
      en: 'Agua por Xochimilco should not be understood solely as a hydraulic work. It is a socio-ecological restoration project.\n\nRecovering water without recovering chinampas would be insufficient. Recovering chinampas without recovering producers would be insufficient. Recovering producers without recovering water would be insufficient. And recovering water and chinampas without recovering the community fabric would also not be enough.',
    },
    pillars: {
      es: ['Agua', 'Chinampas', 'Biodiversidad', 'Agricultura', 'Ciencia', 'Comunidad', 'Conservación del Ajolote'],
      en: ['Water', 'Chinampas', 'Biodiversity', 'Agriculture', 'Science', 'Community', 'Axolotl Conservation'],
    },
  },
  {
    num: 18,
    title: { es: 'Visión', en: 'Vision' },
    body: {
      es: 'La visión de Santuario Ajolote es recuperar progresivamente la funcionalidad ecológica del humedal de Xochimilco mediante una red conectada de chinampas restauradas, canales funcionales, biofiltros, humedales artificiales, agricultura sostenible y comunidades organizadas.\n\nEl objetivo final es que la restauración ambiental deje de ser una serie de acciones aisladas y se convierta en un sistema permanente de recuperación del humedal.',
      en: 'Santuario Ajolote\'s vision is to progressively recover the ecological functionality of the Xochimilco wetland through a connected network of restored chinampas, functional canals, biofilters, artificial wetlands, sustainable agriculture, and organized communities.\n\nThe ultimate goal is for environmental restoration to cease being a series of isolated actions and become a permanent system of wetland recovery.',
    },
  },
];