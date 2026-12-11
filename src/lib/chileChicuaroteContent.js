// Medios del Proyecto Rescate del Chile Chicuarote
const BASE = 'https://media.base44.com/images/public/6a0001949163ade945a0c48b';

export const CHILE_MEDIA = {
  hero: `${BASE}/a189ca15b_accioncomunitariadecolectadechilechicuaroteen5chinampas.jpeg`,
  product: `${BASE}/02d27d735_chilechicuaroteencurtido.jpeg`,
  dried: `${BASE}/431c62b9f_chilechicuaroteseco.jpeg`,
  fresh: `${BASE}/86a8c0df8_chileverdechicuaroteamarillo.jpeg`,
  tunnel: `${BASE}/eb48e7822_tuneldesecadodechile.jpeg`,
  rows: `${BASE}/9034671f3_chilerasenbunasaludensuelochinampero.jpeg`,
  harvest: `${BASE}/246b704ea_recolectaamano.jpeg`,
  donAgustin: `${BASE}/edc2bf1b1_Donagutinysuchilera.jpeg`,
  volunteers: `${BASE}/93ed6d729_cosechaconvoluntariadocomunitario.jpeg`,
  packaged: `${BASE}/375352c2c_productochileseco.jpeg`,
};

export const CHILE_GALLERY = [
  { url: CHILE_MEDIA.fresh, caption: { es: 'Cosecha de chile fresco', en: 'Fresh chili harvest' } },
  { url: CHILE_MEDIA.donAgustin, caption: { es: 'Don Agustín, chinampero de San Gregorio Atlapulco', en: 'Don Agustín, chinampa farmer of San Gregorio Atlapulco' } },
  { url: CHILE_MEDIA.tunnel, caption: { es: 'Túnel de secado tradicional', en: 'Traditional drying tunnel' } },
  { url: CHILE_MEDIA.rows, caption: { es: 'Cultivo en suelo chinampero', en: 'Cultivation in chinampa soil' } },
  { url: CHILE_MEDIA.harvest, caption: { es: 'Recolecta a mano', en: 'Hand harvesting' } },
  { url: CHILE_MEDIA.volunteers, caption: { es: 'Cosecha comunitaria con voluntariado', en: 'Community harvest with volunteers' } },
  { url: CHILE_MEDIA.product, caption: { es: 'Producto encurtido — valor agregado', en: 'Pickled product — value added' } },
  { url: CHILE_MEDIA.packaged, caption: { es: 'Chile seco listo para comercialización', en: 'Dried chili ready for market' } },
];

// Ciclo de economía circular (compacto)
export const CHILE_CYCLE = [
  { es: 'Semilla', en: 'Seed', icon: '🌱' },
  { es: 'Rescate', en: 'Rescue', icon: '🔍' },
  { es: 'Producción', en: 'Production', icon: '🌿' },
  { es: 'Chinampa', en: 'Chinampa', icon: '🌾' },
  { es: 'Cosecha', en: 'Harvest', icon: '🫑' },
  { es: 'Transformación', en: 'Processing', icon: '♻️' },
  { es: 'Mercado', en: 'Market', icon: '📦' },
  { es: 'Reinversión', en: 'Reinvestment', icon: '🔄' },
  { es: 'Conservación', en: 'Conservation', icon: '🦎' },
];

export const CHILE_SECTIONS = [
  {
    num: 1,
    title: { es: 'Resumen Ejecutivo', en: 'Executive Summary' },
    body: {
      es: 'El Rescate del Chile Chicuarote es un proyecto de conservación biocultural y economía circular desarrollado por Santuario Ajolote en Xochimilco.\n\nConservar al ajolote implica conservar el territorio que lo sostiene, y conservar ese territorio requiere que las comunidades puedan vivir dignamente de él. El chile Chicuarote es parte del patrimonio biocultural de Xochimilco — sus semillas, su diversidad genética y el conocimiento chinampero transmitido por generaciones.\n\nEl proyecto busca evitar la pérdida de esta variedad mediante el rescate de semillas, cultivo agroecológico, transformación y comercialización, generando un ciclo económico que devuelva valor al producto y al territorio.',
      en: 'The Chicuarote Chili Rescue is a biocultural conservation and circular economy project developed by Santuario Ajolote in Xochimilco.\n\nConserving the axolotl means conserving the territory that sustains it, and conserving that territory requires communities to live from it with dignity. The Chicuarote chili is part of Xochimilco\'s biocultural heritage — its seeds, genetic diversity, and the chinampa knowledge passed down through generations.\n\nThe project seeks to prevent the loss of this variety through seed rescue, agroecological cultivation, processing, and commercialization, generating an economic cycle that returns value to the product and the territory.',
    },
  },
  {
    num: 2,
    title: { es: 'El Problema', en: 'The Problem' },
    body: {
      es: 'Xochimilco enfrenta una problemática compleja: pérdida de chinampas, deterioro del agua, abandono de prácticas agrícolas y reducción de biodiversidad.\n\nCuando una familia deja de cultivar: se pierde agricultura → se pierde conocimiento → se pierde diversidad genética → se pierde paisaje → se debilita el ecosistema que sostiene al ajolote.\n\nLas variedades tradicionales como el Chicuarote están amenazadas porque su conservación depende de que sigan siendo cultivadas. La mejor manera de conservar una semilla es lograr que vuelva a tener un lugar en la vida económica y cultural de la comunidad.',
      en: 'Xochimilco faces a complex problem: loss of chinampas, water deterioration, abandonment of agricultural practices, and loss of biodiversity.\n\nWhen a family stops farming: agriculture is lost → knowledge is lost → genetic diversity is lost → landscape is lost → the ecosystem that sustains the axolotl is weakened.\n\nTraditional varieties like Chicuarote are threatened because their conservation depends on continued cultivation. The best way to conserve a seed is to make it relevant again in the economic and cultural life of the community.',
    },
    media: CHILE_MEDIA.rows,
    mediaCaption: { es: 'Cultivo de chile en suelo chinampero', en: 'Chili cultivation in chinampa soil' },
  },
  {
    num: 3,
    title: { es: '¿Por qué rescatar el Chile Chicuarote?', en: 'Why Rescue the Chicuarote Chili?' },
    body: {
      es: 'Tres razones fundamentales:',
      en: 'Three fundamental reasons:',
    },
    list: {
      es: [
        'Conservación de diversidad genética — mantiene materiales adaptados a enfermedades y cambios ambientales',
        'Conservación del conocimiento chinampero — técnicas tradicionales: extracción de lodo, almácigos, enchapinado manual',
        'Conservación de la biodiversidad — modelo agroecológico sin pesticidas, favorable a polinizadores',
      ],
      en: [
        'Genetic diversity conservation — maintains materials adapted to diseases and environmental changes',
        'Chinampa knowledge conservation — traditional techniques: mud extraction, seedbeds, manual soil preparation',
        'Biodiversity conservation — agroecological model without pesticides, favorable to pollinators',
      ],
    },
    media: CHILE_MEDIA.donAgustin,
    mediaCaption: { es: 'Don Agustín — chinampero de San Gregorio Atlapulco', en: 'Don Agustín — chinampa farmer of San Gregorio Atlapulco' },
  },
  {
    num: 4,
    title: { es: '¿Cómo ayuda el Chile Chicuarote a salvar al ajolote?', en: 'How Does Chicuarote Help Save the Axolotl?' },
    body: {
      es: 'El ajolote no puede conservarse exclusivamente en un laboratorio. Su supervivencia depende de conservar y restaurar el ecosistema de Xochimilco.\n\nLa producción de Chicuarote contribuye a esta estrategia: mantiene la agricultura chinampera activa, genera incentivo económico para conservar la chinampa, reduce la presión sobre el ecosistema mediante prácticas agroecológicas, y protege el paisaje biocultural.\n\nChile Chicuarote → Chinampa → Productor → Economía local → Conservación del territorio → Hábitat del ajolote.',
      en: 'The axolotl cannot be conserved exclusively in a laboratory. Its survival depends on conserving and restoring Xochimilco\'s ecosystem.\n\nChicuarote production contributes to this strategy: it keeps chinampa agriculture active, generates economic incentive to conserve the chinampa, reduces pressure on the ecosystem through agroecological practices, and protects the biocultural landscape.\n\nChicuarote Chili → Chinampa → Producer → Local economy → Territory conservation → Axolotl habitat.',
    },
    media: CHILE_MEDIA.harvest,
    mediaCaption: { es: 'Recolecta a mano del chile Chicuarote', en: 'Hand harvesting of Chicuarote chili' },
  },
  {
    num: 5,
    title: { es: 'La Semilla como Patrimonio Vivo', en: 'The Seed as Living Heritage' },
    body: {
      es: 'El proyecto no parte de una semilla comercial. Parte de material conservado por las propias familias de Xochimilco.\n\nSantuario Ajolote reunió ocho bancos de semillas provenientes de familias chinamperas tradicionales — la base genética del proyecto. Pero el objetivo no es simplemente guardarlos, sino mantenerlos vivos mediante un ciclo productivo completo.\n\nLa semilla produce alimento. El alimento produce un producto. El producto genera ingresos. Los ingresos permiten continuar cultivando. Y el cultivo conserva la semilla.',
      en: 'The project does not start from commercial seeds. It starts from material conserved by Xochimilco\'s own families.\n\nSantuario Ajolote gathered eight seed banks from traditional chinampa families — the project\'s genetic base. But the goal is not simply to store them, but to keep them alive through a complete productive cycle.\n\nThe seed produces food. Food produces a product. The product generates income. Income allows continued cultivation. And cultivation conserves the seed.',
    },
    media: CHILE_MEDIA.fresh,
    mediaCaption: { es: 'Chile fresco recién cosechado', en: 'Freshly harvested chili' },
  },
  {
    num: 6,
    title: { es: 'Evolución del Proyecto', en: 'Project Evolution' },
    body: {
      es: 'De la recuperación de semillas a la comercialización internacional.',
      en: 'From seed recovery to international commercialization.',
    },
    timeline: {
      es: [
        { year: 'Inicio', text: 'Rescate y recuperación de semillas — 8 bancos de semillas de familias chinamperas' },
        { year: '2024', text: 'Estructuración como iniciativa de economía circular — cultivo agroecológico como estrategia de conservación' },
        { year: '2025', text: 'Desarrollo del cultivo — más de 30,000 plantas en 4 chinampas' },
        { year: '2026', text: 'Escalamiento — 300,000 semillas seleccionadas, 10,000 plántulas dispersadas entre 5 productores' },
        { year: '2026+', text: 'Producción y mercado — 50+ kg de chile seco, apertura hacia mercados internacionales (EE.UU.)' },
      ],
      en: [
        { year: 'Start', text: 'Seed rescue and recovery — 8 seed banks from chinampa families' },
        { year: '2024', text: 'Structured as circular economy initiative — agroecological cultivation as conservation strategy' },
        { year: '2025', text: 'Crop development — over 30,000 plants across 4 chinampas' },
        { year: '2026', text: 'Scaling — 300,000 selected seeds, 10,000 seedlings distributed among 5 producers' },
        { year: '2026+', text: 'Production and market — 50+ kg dried chili, opening to international markets (USA)' },
      ],
    },
  },
  {
    num: 7,
    title: { es: 'El Modelo de Economía Circular', en: 'The Circular Economy Model' },
    body: {
      es: 'El proyecto puede representarse como un ciclo interconectado donde la conservación deja de depender exclusivamente de donaciones.',
      en: 'The project can be represented as an interconnected cycle where conservation stops depending exclusively on donations.',
    },
    isCycle: true,
  },
  {
    num: 8,
    title: { es: 'Impacto en Cuatro Dimensiones', en: 'Impact Across Four Dimensions' },
    body: {
      es: 'El proyecto genera beneficios simultáneos en múltiples dimensiones.',
      en: 'The project generates simultaneous benefits across multiple dimensions.',
    },
    impact: {
      ecologico: {
        es: ['Conservación de diversidad genética', 'Protección de polinizadores', 'Reducción de agroquímicos', 'Chinampas activas', 'Fortalecimiento del hábitat del ajolote'],
        en: ['Genetic diversity conservation', 'Pollinator protection', 'Agrochemical reduction', 'Active chinampas', 'Axolotl habitat strengthening'],
      },
      social: {
        es: ['Familias chinamperas involucradas', 'Fortalecimiento del conocimiento local', 'Capacitación y seguimiento', 'Identidad cultural de Xochimilco'],
        en: ['Chinampa families involved', 'Local knowledge strengthening', 'Training and follow-up', 'Cultural identity of Xochimilco'],
      },
      economico: {
        es: ['Venta de chile fresco y seco', 'Productos transformados y encurtidos', 'Colaboraciones con chefs', 'Comercialización nacional e internacional', 'Reinversión productiva'],
        en: ['Fresh and dried chili sales', 'Processed and pickled products', 'Chef collaborations', 'National and international markets', 'Productive reinvestment'],
      },
      cultural: {
        es: ['Conservación de semillas', 'Técnicas agrícolas tradicionales', 'Gastronomía y memoria', 'Relación con el territorio'],
        en: ['Seed conservation', 'Traditional agricultural techniques', 'Gastronomy and memory', 'Relationship with territory'],
      },
    },
  },
];