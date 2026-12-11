// ═══════════════════════════════════════════════════════════════
// CEMPASÚCHIL: BIOPIRATERÍA Y SOBERANÍA GENÉTICA
// Investigación de temporada — Día de Muertos 2026
// Santuario Ajolote · CIMA A.C.
// Corte documental: 22 de octubre de 2026
// ═══════════════════════════════════════════════════════════════

export const META = {
  titulo: 'Cempasúchil: Biopiratería y Soberanía Genética',
  subtitulo: 'De las semillas originarias a las patentes, los híbridos comerciales y la presión química sobre el humedal de Xochimilco',
  corte: '22 de octubre de 2026',
  ambito: 'Área Natural Protegida Ejidos de Xochimilco y San Gregorio Atlapulco; sistemas chinamperos asociados de Xochimilco y Tláhuac.',
  notaEditorial: 'Esta es una investigación de fuentes abiertas. No incorpora análisis propios de agua, facturas originales, inventarios oficiales de agroquímicos por parcela ni entrevistas efectuadas directamente para este documento. Todas las hipótesis de daño estacional quedan pendientes de comprobación empírica.',
};

// ═══ SEMÁFORO DE EVIDENCIA ═══
export const SEMAFORO = [
  { conclusion: 'Origen biológico mesoamericano del cempasúchil', estado: 'Sólido', detalle: 'Historia botánica documentada por UNAM, SNICS e INECOL.', color: 'emerald' },
  { conclusion: 'Mejoramiento extranjero de variedades comerciales', estado: 'Sólido', detalle: 'Catálogos de empresas y revisión científica de hibridación.', color: 'emerald' },
  { conclusion: 'Importación exacta de Marvel a Xochimilco, por año', estado: 'No resuelto', detalle: 'Faltan documentos de introducción e importación.', color: 'amber' },
  { conclusion: 'Uso de insumos fitosanitarios en episodios de inundación', estado: 'Documentado', detalle: 'Kits de rescate en octubre de 2024, sin formulación exhaustiva.', color: 'blue' },
  { conclusion: 'Contaminación por plaguicidas en la red de canales', estado: 'Antecedentes comprobados', detalle: 'Estudios del territorio, fechas y analitos diversos.', color: 'orange' },
  { conclusion: 'Aumento de contaminación por cempasúchil en oct.-nov. 2026', estado: 'Hipótesis', detalle: 'Faltan muestras y controles espaciales y temporales.', color: 'red' },
];

// ═══ HISTORIA: de la planta sagrada a la industria ═══
export const HISTORIA_PRECONQUISTA = {
  titulo: 'La flor antes de la Conquista',
  parrafos: [
    'El nombre cempoalxóchitl deriva de cempohualli ("veinte") y xóchitl ("flor"). En las fuentes del siglo XVI no designaba forzosamente un único taxón botánico: se utilizaba para diversas flores del género Tagetes. Cualquier intento de declarar que los mexicas cultivaban exactamente la variedad comercial actual sería anacrónico.',
    'El Códice Florentino, las obras de Bernardino de Sahagún y el trabajo de Francisco Hernández constituyen fuentes históricas fundamentales. Sahagún menciona tipos de flor grande y pequeña, nacidos espontáneamente o sembrados en huertos.',
    'La planta se relacionó con la luz solar, el culto ceremonial y la honra de los muertos. El uso contemporáneo de pétalos y caminos hacia la ofrenda integra tradiciones de origen indígena con desarrollos religiosos posteriores a la Conquista.',
  ],
};

export const LEYENDA = {
  titulo: 'Xóchitl y Huitzilin: leyenda y límite documental',
  texto: 'Una de las narraciones más difundidas cuenta que Xóchitl pidió a Tonatiuh reunirse con su amado Huitzilin, muerto en la guerra; el dios la convirtió en flor, y el regreso del joven en forma de colibrí abrió sus pétalos. Esta leyenda está recogida por materiales divulgativos del INAH y de la Secretaría de Agricultura. Debe presentarse como relato legendario popular: no se identificó un manuscrito prehispánico que establezca esa versión palabra por palabra.',
};

export const NARRATIVA_CIRCULACION = {
  antetitulo: 'Reportaje',
  titulo: 'El viaje inverso de las semillas: cómo el cempasúchil mexicano conquistó el mundo y regresó transformado',
  bajada: 'Una planta domesticada en Mesoamérica mucho antes de la Conquista terminó convertida en negocio global de semillas ornamentales. La historia de su circulación internacional no es la de un robo puntual, sino la de cinco siglos de extracción, mejora genética y retorno bajo formas que ya no pertenecen del todo a quienes la conservaron.',
  parrafos: [
    {
      tipo: 'lead',
      texto: 'No existe un acta de partida. Ningún notario colonial certificó el día en que las primeras semillas de Tagetes erecta cruzaron el océano hacia Europa. Lo que sí se documenta, a partir de registros botánicos del siglo XVI, es que el cempasúchil ya estaba aquí, domesticado, seleccionado y cargado de significado ritual por pueblos mesoamericanos, mucho antes de que los europeos llegaran a verlo.',
    },
    {
      tipo: 'subhead',
      texto: 'El equívoco de los nombres',
    },
    {
      tipo: 'normal',
      texto: 'Los apelativos "African marigold" y "French marigold" que aún circulan en la horticultura internacional son etiquetas históricas, no certificados de origen. La especie no nació en África ni se perfeccionó en Francia: esos nombres son el rastro de una circulación que durante siglos disimuló el origen americano de la planta bajo geografías más cómodas para el mercado europeo.',
    },
    {
      tipo: 'subhead',
      texto: 'Cinco siglos de ida y vuelta',
    },
    {
      tipo: 'normal',
      texto: 'Desde el siglo XVI, coleccionistas, comerciantes y botánicos europeos transportaron especies del género Tagetes hacia jardines del Viejo Mundo. La UNAM confirma que los europeos colectaron T. erecta desde su llegada al continente; la Universidad de Oxford documenta la circulación europea del género con referencias botánicas desde 1542. Desde ahí, las rutas comerciales extendieron la planta hacia África y Asia, donde generó variedades locales y programas modernos de investigación, como los del IARI y el IIHR en India.',
    },
    {
      tipo: 'subhead',
      texto: 'La industrialización del jardín',
    },
    {
      tipo: 'normal',
      texto: 'El salto de planta ceremonial a negocio de semillas se consolidó entre fines del siglo XIX y mediados del XX. La casa estadounidense Burpee, fundada en 1876, convirtió al marigold en producto de catálogo de jardín. A lo largo del siglo XX, programas de cruzamiento produjeron flores dobles, colores nuevos, líneas macho-estériles, híbridos F1 y variedades blancas. Después llegó la especialización: semilleras como Ball, PanAmerican Seed y Sakata desarrollaron series compactas para maceta industrial, con producción uniforme y comportamiento predecible.',
    },
    {
      tipo: 'subhead',
      texto: 'El regreso bajo otra forma',
    },
    {
      tipo: 'normal',
      texto: 'La fecha precisa en que semillas híbridas Marvel, COCO u otras líneas introducidas regresaron a San Gregorio Atlapulco sigue sin comprobarse. Lo que sí se observa en 2026 es la convivencia de tres capas: la flor tradicional de corte que los chinamperos conservan, las variedades compactas de maceta que dominan el mercado ornamental, y las redes internacionales de semillas y patentes que operan sobre el mismo germoplasma domesticado en México.',
    },
    {
      tipo: 'subhead',
      texto: 'Lo que la historia sí prueba y lo que no',
    },
    {
      tipo: 'normal',
      texto: 'La tesis rigurosa no es que alguien robó una semilla determinada, lo cual exigiría identificar fecha, recolector, comunidad, autorización y cadena de transferencia. La tesis que la historia botánica sí sostiene es la de una extracción colonial de germoplasma: pueblos mesoamericanos conservaron y domesticaron la especie, y después una red internacional de comerciantes, semilleras y laboratorios la convirtió en producto global sin mecanismo documentado de consentimiento o reparto de beneficios.',
    },
  ],
  caja: {
    titulo: 'Términos que importan',
    items: [
      { termino: 'African/French marigold', definicion: 'Nombres horticulturales históricos; no demuestran el centro de origen de la especie.' },
      { termino: 'Extracción colonial de germoplasma', definicion: 'Afirmación sostenida por historia botánica: pueblos mesoamericanos domesticaron la planta y una red internacional la circuló después.' },
      { termino: 'Robo de una semilla determinada', definicion: 'Afirmación no probada: requeriría fecha, recolector, comunidad y cadena de transferencia verificables.' },
    ],
  },
};

// ═══ EXPEDIENTE BIOPIRATERÍA ═══
export const EXPEDIENTE_BIOPIRATERIA = {
  titulo: 'Expediente Central: Biopiratería y Apropiación del Patrimonio Genético',
  secciones: [
    {
      id: 'A',
      titulo: 'Del despojo colonial a la circulación global de las semillas',
      parrafos: [
        'La tesis del dossier comienza con una asimetría: sociedades indígenas de Mesoamérica domesticaron y conservaron el cempasúchil, mientras que después de la Conquista coleccionistas, comerciantes y botánicos europeos transportaron especies del género Tagetes hacia jardines y redes del Viejo Mundo.',
        'La UNAM confirma que los europeos colectaron T. erecta desde su llegada al continente; la Universidad de Oxford documenta la circulación europea del género en el siglo XVI, con referencias botánicas desde 1542. El origen americano se disimuló bajo denominaciones como "African marigold" y "French marigold".',
        'Conviene distinguir dos acusaciones: "extracción colonial de germoplasma", sustentada por historia botánica, y "robo de una semilla determinada", que requeriría identificar fecha, recolector, comunidad, autorización y cadena de transferencia.',
      ],
    },
    {
      id: 'B',
      titulo: 'La prueba industrial: una patente de cempasúchil con inventor identificado',
      parrafos: [
        'Se identificó una patente estadounidense concedida sobre un híbrido de Tagetes erecta, con inventor y solicitante específicos. También existe una solicitud mexicana publicada relacionada con composición de carotenoides mediante mutagénesis y cruzamientos.',
        'La mutagénesis inducida no es sinónimo de transgénesis. Para afirmar que una patente determinada afecta a un productor mexicano hay que verificar su familia jurídica, concesión, estado, reivindicaciones y territorio.',
      ],
    },
  ],
};

export const TABLA_PATENTES = [
  { expediente: 'US20020120965A1 / US6894208B2', solicitante: 'Ball Horticultural Co.', inventor: 'Blair Winner', rasgos: 'Alta producción de xantofilas, flor doble, esterilidad masculina en la línea descrita', vigencia: 'Concedida 17-may-2005; expirada feb-2022', demuestra: 'Una empresa obtuvo derechos en EE.UU. sobre un híbrido de T. erecta' },
  { expediente: 'Origen del híbrido 50011', solicitante: 'PanAmerican Seed', inventor: 'Cruces de líneas internas', rasgos: 'Ruta concreta de mejora y control de germoplasma', vigencia: 'Enero 1995, Santa Paula, California', demuestra: 'Objetivos industriales específicos; no demuestra que todas las variedades sean estériles' },
  { expediente: 'MXPA04011746A', solicitante: 'Ball Horticultural', inventor: 'Alan Blowers', rasgos: 'Carotenoides alterados mediante mutagénesis y cruzamientos', vigencia: 'Solicitud publicada en México', demuestra: 'Existió otra iniciativa de protección; la publicación no demuestra concesión vigente' },
  { expediente: 'US7575766B2', solicitante: 'Ball Horticultural', inventor: 'Randal Hauptmann, Blair Winner, Alan Blowers', rasgos: 'Composiciones y proporciones de carotenoides alterados', vigencia: 'Concedida 2009', demuestra: 'Protección industrial de un perfil pigmentario derivado de T. erecta' },
  { expediente: 'US9867341B2', solicitante: 'Kemin Industries', inventor: 'Línea endogámica KI4537', rasgos: 'Alto contenido de luteína', vigencia: 'Concedida 2018', demuestra: 'El aprovechamiento internacional rebasa el mercado ornamental: extracción industrial de pigmentos' },
];

export const MECANISMOS_PROTECCION = [
  { mecanismo: 'Patente específica', significa: 'Protege determinadas reivindicaciones técnicas en territorio y vigencia definidos', noDemuestra: 'No concede dominio universal sobre toda una especie nativa' },
  { mecanismo: 'Título de obtentor', significa: 'Reconoce temporalmente derechos comerciales sobre una variedad definida', noDemuestra: 'No necesariamente prohíbe todo uso propio de semilla en México' },
  { mecanismo: 'Híbrido F1', significa: 'Primera generación de un cruce controlado de parentales', noDemuestra: 'No es necesariamente transgénico ni automáticamente estéril' },
  { mecanismo: 'Control de líneas parentales', significa: 'Permite mantener uniformidad y ventaja comercial en venta de semilla', noDemuestra: 'No equivale por sí mismo a patente vigente' },
  { mecanismo: 'Acceso y beneficios', significa: 'Exige analizar origen, consentimiento y convenios aplicables', noDemuestra: 'No puede deducirse sólo por el nombre de un país en el catálogo' },
];

// ═══ FITOMEJORAMIENTO ═══
export const FITOMEJORADORES = [
  { agente: 'David Burpee / W. Atlee Burpee Co., EE.UU.', contribucion: 'Experimentos de cruzamiento ornamental y mejoramiento del marigold durante el siglo XX.', implicacion: 'Precedente industrial, no autor probado de la variedad usada hoy en cada parcela.' },
  { agente: 'John Mondry / Bodger, EE.UU.', contribucion: 'Producción F1 con líneas de esterilidad masculina; series comerciales históricas.', implicacion: 'Uniformidad y escalamiento de semillas de flores.' },
  { agente: 'PanAmerican Seed / Ball, EE.UU.', contribucion: 'Serie Marvel II de T. erecta; ficha oficial de colores y comportamiento horticultural.', implicacion: 'Vínculo comercial directo con líneas Marvel reportadas en México; verificar lote exacto.' },
  { agente: 'Sakata Seed, Japón', contribucion: 'Serie COCO, seleccionada para flores dobles con tallo largo para corte.', implicacion: 'Ejemplo comparativo, no evidencia de que abastezca la totalidad de Xochimilco.' },
  { agente: 'IARI / IIHR, India', contribucion: 'Variedades Pusa y Arka por selección, hibridación y otras técnicas.', implicacion: 'Confirma centros internacionales de innovación basados en material genético americano.' },
  { agente: 'Kemin Industries, EE.UU.', contribucion: 'Líneas de T. erecta productoras de luteína y otros carotenoides para extracción industrial.', implicacion: 'El aprovechamiento internacional rebasa el mercado ornamental.' },
];

export const CALENDARIO_AGRONOMICO = [
  { etapa: 'Germinación / charola', operaciones: 'Sustrato; riego; higiene; semilla tratada según etiqueta.', presionAmbiental: 'Escurrimiento de lavados, plásticos, agua residual.' },
  { etapa: 'Crecimiento vegetativo', operaciones: 'Trasplante, nutrición, riego y deshierbe.', presionAmbiental: 'Nitratos, fosfatos, sustrato removido, agua de retorno.' },
  { etapa: 'Inducción / botón floral', operaciones: 'Calendario, luz/temperatura, desbotonado según cultivar.', presionAmbiental: 'No requiere por definición un agroquímico exclusivo.' },
  { etapa: 'Manejo de plagas', operaciones: 'Monitoreo de pulgón, trips, ácaros, enfermedades de humedad.', presionAmbiental: 'Pesticidas sólo si se aplican: ingrediente, frecuencia y arrastre.' },
  { etapa: 'Venta / retirada', operaciones: 'Transporte, plástico, sustrato y restos vegetales.', presionAmbiental: 'Residuos sólidos y descargas de limpieza.' },
];

// ═══ INSUMOS UAM — CASO DOCUMENTAL ═══
export const INSUMOS_UAM = {
  titulo: 'Una secuencia real con insumos identificados por la UAM',
  nota: 'Los productos citados proceden de un informe agronómico de la UAM-Xochimilco (2022). No se presentan como "kit oficial de todos los productores" ni como receta de aplicación. No se extrapolan dosis a parcelas distintas.',
  etapas: [
    {
      etapa: 'Germinación y primeras hojas verdaderas',
      sustancia: 'Raizal 400 (enraizador comercial N-P-K 9-45-11, magnesio, azufre y complejo auxínico)',
      aplicacion: 'Agregado al agua de riego en etapa de plántula; informe UAM 2022 consigna 1 g/L por riego; NO es una recomendación general.',
    },
    {
      etapa: 'Trasplante, alrededor de semana 6',
      sustancia: 'Sustrato con tezontle y materia orgánica',
      aplicacion: 'Traslado de charola a maceta; mantenimiento de humedad, nutrición y deshierbe.',
    },
    {
      etapa: 'Crecimiento vegetativo',
      sustancia: 'Solución nutritiva Steiner con sulfato de potasio, sulfato de magnesio, fosfato monopotásico, nitrato de calcio, nitrato de potasio y micronutrientes',
      aplicacion: 'Fertirriego; reporte UAM menciona dos a cuatro fertilizaciones semanales tras establecimiento.',
    },
    {
      etapa: 'Inducción y desarrollo de botones',
      sustancia: 'Fosfato monopotásico, nitrato de potasio, fosfato monoamónico, fosfonitrato de amonio, Multiquel, ácido fosfórico y sulfato de magnesio',
      aplicacion: 'Cambio a formulación de floración rica en nutrientes minerales; desbotonado manual de flores tempranas.',
    },
    {
      etapa: 'Sanidad vegetal durante el ciclo',
      sustancia: 'Monitoreo fitosanitario; el reporte no describe un paquete universal de pesticidas por aplicación',
      aplicacion: 'Si hay enfermedad, establecer diagnóstico y verificar etiqueta; no inferir fumigación sistemática.',
    },
  ],
};

export const TABLA_VEGETATIVA_UAM = [
  { ingrediente: 'Sulfato de potasio', masa: '71.775 g' },
  { ingrediente: 'Sulfato de magnesio', masa: '135.575 g' },
  { ingrediente: 'Fosfato monopotásico', masa: '37.4 g' },
  { ingrediente: 'Nitrato de calcio', masa: '292.05 g' },
  { ingrediente: 'Nitrato de potasio', masa: '83.325 g' },
  { ingrediente: 'Micronutrientes (Micros)', masa: '5.5 g' },
];

export const TABLA_FLORACION_UAM = [
  { ingrediente: 'Fosfato monopotásico', masa: '700 g' },
  { ingrediente: 'Nitrato de potasio', masa: '400 g' },
  { ingrediente: 'Fosfato monoamónico', masa: '300 g' },
  { ingrediente: 'Fosfonitrato de amonio', masa: '250 g' },
  { ingrediente: 'Multiquel (formulación comercial)', masa: '150 g' },
  { ingrediente: 'Ácido fosfórico', masa: '100 g' },
  { ingrediente: 'Sulfato de magnesio', masa: '100 g' },
];

// ═══ KIT GUBERNAMENTAL 2024 ═══
export const KIT_GUBERNAMENTAL = {
  titulo: 'El kit gubernamental de 2024: contenido funcional confirmado',
  intro: 'Tras las inundaciones de octubre de 2024, el Gobierno de CDMX anunció la entrega de paquetes de rescate fitosanitario en zonas productoras de Xochimilco. La información pública disponible identifica CINCO COMPONENTES POR TIPO. Otra cobertura informó entrega de 211 kits descritos como agroecológicos. Las fuentes no aportan marcas, ingredientes activos, concentraciones, volúmenes ni factura por paquete.',
  advertencia: 'No hay base para asegurar que los cinco productos se aplicaban juntos. En mezclas fitosanitarias las instrucciones, compatibilidades y condiciones de uso dependen de cada etiqueta; una mezcla puede cambiar la toxicidad respecto de ingredientes aislados.',
  componentes: [
    { componente: 'Fungicida de control A', funcion: 'Tratamiento de patógenos ya presentes, según formulación.', datoFaltante: 'Nombre, ingrediente activo, mecanismo, dosis aplicada y registro.' },
    { componente: 'Fungicida de control B', funcion: 'Segunda herramienta curativa o de control según diagnóstico.', datoFaltante: 'Nombre, compatibilidad, intervalo y evidencia de aplicación.' },
    { componente: 'Fungicida preventivo', funcion: 'Reducir aparición de enfermedades bajo alta humedad.', datoFaltante: 'Ingrediente, toxicidad para biota acuática, persistencia.' },
    { componente: 'Acidificante', funcion: 'Ajustar pH del caldo y estabilidad de mezcla, si la etiqueta lo prevé.', datoFaltante: 'Composición, acidez y volumen de producto usado.' },
    { componente: 'Adherente / coadyuvante', funcion: 'Mejorar retención de aspersión sobre superficie vegetal.', datoFaltante: 'Tensioactivos, formulación y efectos de mezcla en agua.' },
  ],
};

// ═══ PRECIOS COMERCIALES ═══
export const PRECIOS_COMERCIALES = [
  { categoria: 'Nutrición NPK 20-20-20: Speedfol Balance', unidad: '1 kg: $109.20 MXN', lectura: 'Fertilizante: no es insecticida ni prueba de uso local.' },
  { categoria: 'Fungicida captan: Captan Ultra 50 WP', unidad: '1 kg: $250 MXN; listado "agotado"', lectura: 'Precio de ejemplo; verificar registro, etiqueta y exposición acuática.' },
  { categoria: 'Biocontrol: Trichoderma (varias formulaciones)', unidad: 'Presentaciones heterogéneas; precios no comparables', lectura: 'La categoría biológica tampoco equivale a riesgo ecológico cero.' },
  { categoria: 'Jabón potásico: múltiples formulaciones', unidad: 'Presentaciones y concentración variables', lectura: 'Sin dosis/etiqueta no es posible calcular gasto por temporada.' },
];

// ═══ ECONOMÍA DE UNA MACETA ═══
export const ECONOMIA_MACETA = {
  titulo: '¿Cuánto invierte el agricultor? Economía de una maceta',
  intro: 'Una entrevista periodística de 2024 a Eduardo Orozco, productor de Xochimilco, reportó costo de aproximadamente nueve pesos por maceta que se elevó a trece por inundaciones y mayor uso de fungicidas; el precio de venta rondaba diecisiete pesos ese año. No se trata del costo medio oficial de la región, pero sí de una evidencia concreta de volatilidad de márgenes.',
  escenarios: [
    { escenario: '10,000 macetas · precio $13', ingresos: '$130,000', costoEstimado: '$130,000', resultadoBruto: '$0', ingresos85: '$110,500', resultado85: '-$19,500' },
    { escenario: '10,000 macetas · precio $15', ingresos: '$150,000', costoEstimado: '$130,000', resultadoBruto: '$20,000', ingresos85: '$127,500', resultado85: '-$2,500' },
  ],
  nota: 'Los importes son ESCENARIOS aritméticos de sensibilidad, no estados de resultados de un productor ni una estimación anual del ANP. Se toma un costo documentado en un episodio de 2024 como caso ilustrativo; para 2026 se requieren facturas, jornales, costo de semillas, arrendamiento, mantenimiento, financiamiento, apoyo público recibido, merma y precios efectivos de liquidación.',
};

// ═══ PRODUCCIÓN 2026 ═══
export const PRODUCCION_2026 = [
  { indicador: 'CDMX, temporada 2026', dato: '9,924,300–10,000,000 plantas', cautela: 'Producción anunciada, no volumen vendido y cobrado.' },
  { indicador: 'Participantes en registros públicos', dato: '596–597 productores', cautela: 'Pequeña diferencia entre anuncios y cortes.' },
  { indicador: 'Apoyo total reportado', dato: 'Más de $8,000,000 MXN', cautela: 'No es una transferencia idéntica a cada productor.' },
  { indicador: 'Estimación federal citada en prensa', dato: '2,600,000 macetas + 27,000 gruesas de corte', cautela: 'Serie diferente, aparentemente no comparable directamente.' },
  { indicador: 'Derrama atribuida a estimación federal', dato: '$49,000,000 MXN', cautela: 'No multiplicar además por diez millones.' },
  { indicador: 'Maceta en chinampa, 22-oct-2026', dato: '$13–15 MXN', cautela: 'Dato comunicado por el informante, sin muestreo de mercado.' },
  { indicador: 'Precio directo al público reportado', dato: '$15–30 MXN', cautela: 'Otro eslabón de venta; no es precio de primera mano.' },
];

// ═══ ANP ═══
export const ANP_DATA = {
  titulo: '¿Cuánto produce específicamente el ANP?',
  parrafos: [
    'El Área Natural Protegida "Ejidos de Xochimilco y San Gregorio Atlapulco" tiene un polígono vigente informado por SEDEMA de 2,522.43 hectáreas, diferente de los aproximadamente 2,657 hectáreas mencionados en el decreto original de 1992 y en algunas comunicaciones de humedales.',
    'No se localizó una base pública de 2026 con número de macetas por unidad productiva georreferenciada dentro del polígono actual. No es responsable presentar los diez millones como producción comprobada exclusivamente del ANP.',
    'Esta ausencia de desglose es un hallazgo de transparencia, no un dato cero.',
  ],
};

// ═══ PROGRAMAS ═══
export const PROGRAMAS = {
  titulo: 'Programas y condiciones agroecológicas',
  texto: 'El programa Altépetl Bienestar 2026 (DGCORENADR/SEDEMA) contempla apoyo a la producción sustentable mediante asistencia técnica, semillas, macetas, composta y acondicionamiento de parcelas y caminos. Se reportaron más de ocho millones de pesos de apoyos directos al cempasúchil y participación de productores del suelo de conservación. El distintivo Sello Verde tiene requisitos de evaluación bajo una norma ambiental; no debe presumirse que toda maceta vendida en Xochimilco cuenta con certificación individual.',
};

// ═══ EXPEDIENTE QUÍMICO ═══
export const EXPEDIENTE_QUIMICO = {
  titulo: 'Expediente Químico: del enraizador al botón floral',
  separacion: 'Las soluciones de nutrición documentadas por la UAM-Xochimilco en 2022 NO son el kit de rescate repartido por el Gobierno en 2024. El primer expediente refleja un caso experimental-académico de producción; el segundo, una distribución oficial extraordinaria tras inundaciones. Son dos cadenas diferentes que no deben fusionarse ni extrapolarse a todo productor.',
  grupos: [
    { grupo: 'Nitratos, amonio, fosfatos y sulfatos', via: 'Lixiviación de macetas y escorrentía; cambios en nutrientes y oxígeno.', evidencia: 'Concentraciones en efluente + caudal + controles de entrada.' },
    { grupo: 'Fungicidas sintéticos específicos', via: 'Dispersión de aspersión y retorno de riego hacia apantle.', evidencia: 'Producto efectivamente utilizado, metabolitos, LC-MS/MS o GC-MS/MS.' },
    { grupo: 'Fungicidas biológicos / extractos', via: 'Destino de formulaciones, coadyuvantes y vehículos.', evidencia: 'Marca, organismos/activos, datos de seguridad del preparado completo.' },
    { grupo: 'Acidificantes y adherentes', via: 'pH local, tensioactivos, toxicidad combinada.', evidencia: 'Identificación de formulación, pH, bioensayos si procede.' },
    { grupo: 'Envases y residuos', via: 'Acumulación de plásticos, vertimiento de caldo sobrante.', evidencia: 'Registro de disposición, inspección y caracterización de residuos.' },
  ],
};

// ═══ ANTECEDENTES CONTAMINACIÓN ═══
export const ANTECEDENTES_CONTAMINACION = [
  { estudio: 'Tesis UNAM (2005) — Guadarrama-Guzmán et al.', hallazgo: 'Evaluó organoclorados en agua de canales de Xochimilco.', relevancia: 'Antecedente regional de plaguicidas en cuerpos de agua.' },
  { estudio: 'Tesis doctoral UNAM (2014)', hallazgo: 'Diagnóstico de plaguicidas en el lago de Xochimilco.', relevancia: 'Confirma presencia histórica de residuos en el sistema lacustre.' },
  { estudio: 'Ingeniería Investigación y Tecnología (2024)', hallazgo: 'Estudió residuos organoclorados y modelación PWC en Ampampilco y Apatlaco.', relevancia: 'Alertas bajo ciertos referentes internacionales; diferencia concentraciones medidas vs. simuladas.' },
  { estudio: 'Tesis UNAM (2015) — suelos agrícolas urbanos', hallazgo: 'Comparó parcelas con distintos manejos y detectó 13 organoclorados.', relevancia: 'Encontrar residuos en una chinampa de manejo orgánico no prueba aplicación por quien la opera. La contaminación es también herencia del agua y del sedimento.' },
];

// ═══ RIESGOS ECOLÓGICOS Y SALUD ═══
export const RIESGOS_ECOLOGICOS = {
  titulo: 'Anexo científico: riesgos ecológicos y salud humana',
  secciones: [
    {
      id: 'ajolote',
      titulo: 'El ajolote no es sólo símbolo: hay experimentos con la especie',
      texto: 'Robles-Mendoza y colaboradores (Chemosphere, 2009) analizaron la toxicidad del clorpirifos y malatión en embriones y larvas de Ambystoma mexicanum mediante exposición experimental, encontrando diferencias por estadio en mortalidad, eclosión, desarrollo, anomalías, comportamiento y actividad. Castán-Aquino y colaboradores (Revista Internacional de Contaminación Ambiental, 2020) estudiaron productos comerciales de malatión y diclorvós y reportaron adelanto de eclosión, mayor mortalidad, menor tamaño y alteraciones morfológicas. Son evidencias sólidas de peligrosidad bajo las condiciones ensayadas; no equivalen a mediciones de concentración ambiental ni demuestran que esos productos se apliquen actualmente al cempasúchil.',
    },
    {
      id: 'invertebrados',
      titulo: 'Invertebrados y red trófica',
      texto: 'La EPA de Estados Unidos publicó umbrales de evaluación para plaguicidas registrados. Para imidacloprid su tabla consigna 0.01 microgramos por litro como valor crónico de referencia para invertebrados dulceacuícolas; es un benchmark de cribado, no un límite legal mexicano para todos los canales ni prueba de exposición local. El riesgo ecológico puede existir para pequeños invertebrados acuáticos incluso cuando no se demuestra mortalidad directa de ajolotes.',
    },
    {
      id: 'fungicidas',
      titulo: 'Fungicidas y efectos indirectos',
      texto: 'Un estudio experimental publicado en 2017 examinó fungicidas como azoxistrobina, clorotalonil y mancozeb en relación con una infección por hongo quítrido de anfibios; identificó efectos indirectos adversos pese a actividad fungicida contra el patógeno en cultivo. Esta evidencia justifica incluir fungicidas en estudios ecotoxicológicos y no asumir inocuidad por su uso contra hongos.',
    },
    {
      id: 'personas',
      titulo: 'Personas: vías de exposición y grupos vulnerables',
      texto: 'Las personas con mayor exposición potencial son quienes mezclan, aplican y manipulan los productos; también quienes se encuentran cerca de zonas fumigadas o manejan agua y sustrato contaminados. Las vías relevantes son dérmica, inhalatoria, ocular y oral. La OMS recomienda reducir productos innecesarios, priorizar manejo no químico, respetar instrucciones del fabricante y usar protección adecuada cuando proceda.',
    },
  ],
};

// ═══ HIPÓTESIS CAUSAL ═══
export const HIPOTESIS_CAUSAL = {
  h1: 'En el pico de producción y acondicionamiento de cempasúchil (septiembre–noviembre), algunos puntos de salida de agua de parcelas con insumos químicos presentarían mayor carga de determinados ingredientes activos o nutrientes que puntos comparables de manejo agroecológico y controles alejados. La diferencia debería ser más notoria después de lluvia o riegos intensos.',
  h0: 'No hay incremento atribuible detectado al sistema productivo tras controlar aportes previos del canal, sedimentos, otras hortalizas, drenajes, lluvias y variación estacional.',
  ruta: 'Insumo aplicado → residuo en sustrato, suelo o superficie → agua de riego/lluvia e infiltración → escurrimiento o intercambio hídrico con canal → concentración ambiental → exposición de invertebrados, plantas y anfibios. Cada flecha debe demostrarse con datos.',
};

// ═══ PROTOCOLO 2026-2027 ═══
export const PROTOCOLO = {
  titulo: 'Protocolo verificable de investigación ambiental 2026–2027',
  diseno: 'Al menos 12 sitios distribuidos entre unidades con insumos convencionales declarados (n=4), unidades con gestión agroecológica verificada (n=4), y controles de canales aguas arriba o alejados de cultivos florícolas (n=4), con muestras pareadas de agua del apantle de entrada y descarga cuando exista. Repetir en cuatro ventanas: 22–25 oct, 29 oct–2 nov, 5–10 nov, y dic–ene.',
  matrices: [
    { matriz: 'Agua: canal y drenaje de macetas', parametros: 'Temperatura, pH, CE, OD, turbidez, nitrato, amonio, ortofosfato; caudal', permite: 'Cambios fisicoquímicos y carga de nutrientes.' },
    { matriz: 'Agua: residuos', parametros: 'LC-MS/MS y GC-MS/MS multirresiduo; analitos definidos según inventario local', permite: 'Presencia/ausencia y concentraciones comparables.' },
    { matriz: 'Sedimento y sustrato', parametros: 'Compuestos persistentes; granulometría y materia orgánica', permite: 'Distinguir contaminación heredada de aportes recientes.' },
    { matriz: 'Bioindicadores', parametros: 'Macroinvertebrados, estructura trófica y observación no invasiva', permite: 'Alteraciones ecológicas que no se limitan al ajolote.' },
    { matriz: 'Información agronómica', parametros: 'Bitácoras por fecha, ingrediente, masa/volumen, etiqueta, compra y riego', permite: 'Cuantificar presión de aplicación con consentimiento.' },
    { matriz: 'Control de calidad', parametros: 'Blancos de campo, duplicados, cadena de custodia, límites de cuantificación', permite: 'Respaldo técnico y jurídico de inferencias.' },
  ],
};

// ═══ PROTAGONISTAS ═══
export const PROTAGONISTAS = [
  { nombre: 'Bernardino de Sahagún', periodo: '1499–1590', rol: 'Fraile franciscano y cronista de la Nueva España', contribucion: 'Reunió testimonios nahuas en su Historia general de las cosas de Nueva España. Permite reconocer que el cempoalxóchitl ya tenía nombres y categorías culturales antes de la botánica moderna.' },
  { nombre: 'Francisco Hernández', periodo: 'ca. 1514–1587', rol: 'Médico y naturalista', contribucion: 'Enviado por la corona española a estudiar recursos naturales novohispanos. Abrió circuitos científicos europeos para plantas americanas.' },
  { nombre: 'Washington Atlee Burpee', periodo: '1858–1915', rol: 'Fundador de W. Atlee Burpee & Co.', contribucion: 'Fundó la empresa en 1876 en Filadelfia. Organizó ensayos, catálogos y distribución postal de semillas a gran escala.' },
  { nombre: 'David Burpee', periodo: '1893–1980', rol: 'Impulsor comercial del mejoramiento de marigold', contribucion: 'Asumió el negocio en 1915. Introdujo selecciones dobles, cultivares híbridos y campañas para popularizar las Tagetes. En 1954 ofreció $10,000 USD por una flor blanca.' },
  { nombre: 'Carter Holton', periodo: '1933–1934', rol: 'Misionero en China', contribucion: 'Ofreció a Burpee semillas de una planta de marigold casi sin olor, localizada en China. Una planta americana pudo viajar al otro lado del Pacífico y adquirir una utilidad nueva.' },
  { nombre: 'Alice Vonk', periodo: 'Siglo XX', rol: 'Jardinera de Iowa', contribucion: 'Durante años guardó semillas y seleccionó las flores más pálidas; obtuvo el premio de Burpee en 1975 por una línea de cempasúchil blanco.' },
  { nombre: 'John Mondry', periodo: 'Siglo XX', rol: 'Científico de los híbridos y la esterilidad masculina', contribucion: 'Mejorador vinculado a Burpee y Bodger Seeds. Aprovechó líneas masculinas estériles para realizar cruzamientos controlados a escala comercial.' },
  { nombre: 'Glenn Goldsmith', periodo: 'Siglo XX', rol: 'Empresario y fitomejorador', contribucion: 'Trabajó en Denholm Seeds, dirigió investigación en Pan American Seed y fundó Goldsmith Seeds en 1962. Series Aztec e Inca.' },
  { nombre: 'Mathilde Holtrop', periodo: 'Siglo XX', rol: 'Fitomejoradora de Inca e Inca II', contribucion: 'Genetista formada en UC Davis. Buscó reunir tallos cortos, cabezuelas grandes y flores dobles; produjo Inca II. Optimizó semilla para charolas de producción mecánica.' },
  { nombre: 'Blair Winner', periodo: 'Siglo XXI', rol: 'Obtentor nombrado en patente', contribucion: 'Inventor del híbrido Marigold 50011 (US6894208B2). Es prueba directa de protección industrial de un producto genético derivado de Tagetes.' },
  { nombre: 'Miguel Ángel Serrato Cruz', periodo: 'Contemporáneo', rol: 'Investigador de la Universidad Autónoma Chapingo', contribucion: 'Especializado en recursos genéticos de cempoalxóchitl, mejoramiento de Tagetes y bioinsecticidas. Participa en directrices de descripción varietal de la UPOV.' },
  { nombre: 'Leonardo Beltrán Rodríguez', periodo: 'Contemporáneo', rol: 'Investigador del Laboratorio de Etnobotánica Ecológica, UNAM', contribucion: 'Resalta la diversidad dentro del complejo cempasúchil, la selección campesina de aromas y colores y el riesgo de perder información genética.' },
  { nombre: 'Gregorio Godoy-Hernández y colaboradores', periodo: 'Contemporáneo', rol: 'Centro de Investigación Científica de Yucatán', contribucion: 'Publicaron metodología de transformación genética de Tagetes erecta var. Marvel Orange mediante Agrobacterium tumefaciens. Muestra capacidad biotecnológica mexicana.' },
];

// ═══ EMPRESAS ═══
export const EMPRESAS = [
  { nombre: 'Burpee Seeds', pais: 'Estados Unidos', descripcion: 'Casa semillera fundada en 1876. Determinante en la expansión del mercado popular estadounidense del marigold por catálogos, ensayos y campañas publicitarias. Adquirida por George Ball en 1991.' },
  { nombre: 'Ball Horticultural / PanAmerican Seed', pais: 'Estados Unidos', descripcion: 'Ball fue titular original de la patente del híbrido 50011. PanAmerican Seed comercializa Marvel II, híbrido F1 de T. erecta: porte 41–46 cm, flores de 8–9 cm, uniformidad y producción de plántula en ~3 semanas.' },
  { nombre: 'Goldsmith Seeds, Bodger Seeds y Benary', pais: 'EE.UU. y Alemania', descripcion: 'Red histórica de mejoramiento ornamental de California. Goldsmith autora de programas como Inca; Bodger acumuló reconocimientos. Bodger fue adquirida por Ernst Benary en 2009.' },
  { nombre: 'Sakata Seed Corporation', pais: 'Japón', descripcion: 'Comercializa variedades de marigold destinadas a flor de corte. Su línea COCO presenta tallos adecuados y flores uniformes. Segmentación internacional del mismo recurso biológico.' },
  { nombre: 'Kemin Industries', pais: 'Estados Unidos', descripcion: 'Empresa de ingredientes especializados, con investigación de líneas de T. erecta productoras de luteína y carotenoides. La patente US9867341B2 reivindica la línea KI4537.' },
  { nombre: 'IARI e IIHR', pais: 'India', descripcion: 'Indian Agricultural Research Institute e Indian Institute of Horticultural Research. Variedades Pusa Bahar, Pusa Narangi Gainda, Arka Bangara y otras, mediante selección, hibridación y mutagénesis.' },
];

// ═══ BIBLIOGRAFÍA ═══
export const BIBLIOGRAFIA = [
  { id: 'R1', ref: 'Ciencia UNAM (2024), Cempasúchitl: la olorosa y colorida flor que México heredó al mundo.', url: 'https://ciencia.unam.mx/leer/1541/cempasuchitl-la-olorosa-y-colorida-flor-que-mexico-heredo-al-mundo-' },
  { id: 'R2', ref: 'INPI (2020), Cempoalxóchitl, una flor mística y ancestral.', url: 'https://www.gob.mx/inpi/articulos/cempoalxochitl-una-flor-mistica-y-ancestral' },
  { id: 'R3', ref: 'Secretaría de Agricultura (2019), La flor de Cempoalxochitli.', url: 'https://www.gob.mx/agricultura/cdmx/articulos/la-flor-de-cempoalxochitli-223036' },
  { id: 'R4', ref: 'Secretaría de Agricultura (2020), El Día de Muertos y la leyenda de la flor de cempasúchil.', url: 'https://www.gob.mx/agricultura%7Cdgsiap/es/articulos/el-dia-de-muertos-y-la-leyenda-de-la-flor-de-cempasuchil' },
  { id: 'R5', ref: 'SNICS (2017), Conocida como flor de veinte pétalos.', url: 'https://www.gob.mx/snics/articulos/conocida-como-flor-de-veinte-petalos-o-flor-de-muertos-el-cempoalxochitl' },
  { id: 'R6', ref: 'INECOL, ¿Existe realmente el cempasúchil chino?.', url: 'https://www.inecol.mx/index.php/divulgacion/ciencia-hoy/existe-realmente-el-cempasuchil-chino' },
  { id: 'R7', ref: 'Pacific Horticulture, The Marigold in California (historia de Burpee, Mondry y Bodger).', url: 'https://pacifichorticulture.org/articles/the-marigold-of-california/' },
  { id: 'R8', ref: 'PanAmerican Seed, African Marigold Marvel II Orange, ficha de cultivar.', url: 'https://www.panamseed.com/Products/040708762003789/african-marigold-marvel-ii-orange/' },
  { id: 'R9', ref: 'Venkatesan y Ramesh Kumar (2025), Marigold breeding in India, Frontiers in Plant Science.', url: 'https://www.frontiersin.org/journals/plant-science/articles/10.3389/fpls.2025.1619375/full' },
  { id: 'R10', ref: 'Sakata Ornamentals, COCO Marigold, ficha comercial.', url: 'https://sakataornamentals.com/plantname/coco-marigold/' },
  { id: 'R11', ref: 'Juárez Leyte (2024), Temporada de Cempasúchil Marvel Orange en Las Ánimas, UAM-Xochimilco.', url: 'https://repositorio.xoc.uam.mx/jspui/handle/123456789/43537' },
  { id: 'R12', ref: 'Capital 21 (12-10-2026), casi 10 millones de plantas.', url: 'https://noticiasc21.cdmx.gob.mx/noticia/la-capital-florece-con-la-llegada-del-cempasuchil-producen-casi-10-millones-de-plantas-para-el-dia-de-muertos' },
  { id: 'R13', ref: 'Contralínea (20-10-2026), reporte de 9,924,300 plantas.', url: 'https://contralinea.com.mx/interno/semana/cdmx-produce-casi-10-millones-de-plantas-de-cempasuchil-brugada/' },
  { id: 'R14', ref: 'El Economista (20-10-2026), apoyos superiores a 8 millones MXN.', url: 'https://www.eleconomista.com.mx/estados/cdmx-alcanza-produccion-record-10-millones-plantas-cempasuchil-20261020-839658.html' },
  { id: 'R15', ref: 'La Jornada (15-10-2026), 2.6 millones de macetas y 27 mil gruesas.', url: 'https://www.jornada.com.mx/2026/10/15/capital/032n2cap' },
  { id: 'R16', ref: 'Secretaría de Agricultura (2025), cultivo y variedades de cempasúchil en CDMX.', url: 'https://www.gob.mx/agricultura/cdmx/articulos/cempasuchil-cultivo-tradicion-y-amor-en-la-ciudad-de-mexico-411280' },
  { id: 'R17', ref: 'SEDEMA, ANP Ejidos de Xochimilco y San Gregorio Atlapulco.', url: 'https://proyectos.sedema.cdmx.gob.mx/datos/naturaleza-detalle/Ejidos%20de%20Xochimilco%20y%20San%20Gregorio%20Atlapulco' },
  { id: 'R18', ref: 'SEDEMA, Altépetl Bienestar y reglas de operación 2026.', url: 'https://sedema.cdmx.gob.mx/programas/programa/altepetl' },
  { id: 'R19', ref: 'SEDEMA, programa Sello Verde.', url: 'https://sedema.cdmx.gob.mx/programas/programa/sello-verde' },
  { id: 'R20', ref: 'Imagen Agropecuaria (30-10-2024), 211 kits con insumos fitosanitarios agroecológicos.', url: 'https://imagenagropecuaria.com/2024/contra-lluvia-y-mercado-productores-de-cempasuchil-soportan-cultivo-en-xochimilco/' },
  { id: 'R21', ref: 'Imagen Agropecuaria (30-10-2024), testimonio de Eduardo Orozco y costos $9 a $13.', url: 'https://imagenagropecuaria.com/2024/contra-lluvia-y-mercado-productores-de-cempasuchil-soportan-cultivo-en-xochimilco/' },
  { id: 'R22', ref: 'Guadarrama-Guzmán et al. (2024), modelación de organoclorados en Ampampilco y Apatlaco.', url: 'https://www.scielo.org.mx/scielo.php?pid=S1405-77432024000400108&script=sci_arttext' },
  { id: 'R23', ref: 'Robles-Mendoza et al. (2009), Organophosphorus pesticides effect on early stages of the axolotl, Chemosphere.', url: 'https://produccion.siia.unam.mx/Publicaciones/ProdCientif/PublicacionFrw.aspx?id=275789' },
  { id: 'R24', ref: 'Hernández Ibinarriaga (2005), Pesticidas organoclorados en el agua de los canales de Xochimilco, UNAM.', url: 'https://repositorio.unam.mx/contenidos/ficha/pesticidas-organoclorados-en-el-agua-de-los-canales-de-xochimilco-3473659' },
  { id: 'R25', ref: 'UNAM, tesis (2015), Caracterización de contaminantes en suelos agrícolas urbanos en Xochimilco.', url: 'https://tesiunamdocumentos.dgb.unam.mx/ptd2015/octubre/0737429/0737429.pdf' },
  { id: 'R26', ref: 'Castán-Aquino et al. (2020), efectos de malatión y diclorvós en el ajolote.', url: 'https://www.revistascca.unam.mx/rica/index.php/rica/article/view/RICA.53674' },
  { id: 'R27', ref: 'Biopredatox, catálogo Speedfol Balance 20-20-20.', url: 'https://biopredatox.com/products/speedfol-balance-20-20-20' },
  { id: 'R28', ref: 'CRONOSAGRO, Captan Ultra 50 WP 1 kg.', url: 'https://www.cronosagro.com/products/captan-ultra%C2%AE-50-wp-1-kg-fungicida-protector-de-amplio-espectro' },
  { id: 'R29', ref: 'COFEPRIS, Registros de plaguicidas y nutrientes vegetales.', url: 'https://www.gob.mx/cofepris/acciones-y-programas/plaguicidas-nutrientes-vegetales-y-organismos-geneticamente-modificados' },
  { id: 'R30', ref: 'Diario Oficial de la Federación (04-09-2025), listado de plaguicidas prohibidos.', url: 'https://sidof.segob.gob.mx/notas/5767337' },
  { id: 'R31', ref: 'EPA, Aquatic Life Benchmarks for Registered Pesticides (2025).', url: 'https://www.epa.gov/pesticide-science-and-assessing-pesticide-risks/aquatic-life-benchmarks-and-ecological-risk' },
  { id: 'R32', ref: 'USGS / Miller et al. (2025), imidacloprid in U.S. rivers.', url: 'https://pubs.usgs.gov/publication/70272754' },
  { id: 'R33', ref: 'Rohr et al. (2017), A pesticide paradox: fungicides indirectly increase fungal infections.', url: 'https://pubmed.ncbi.nlm.nih.gov/28763165/' },
  { id: 'R34', ref: 'OMS / WHO, Chemical safety: pesticides, preguntas y respuestas.', url: 'https://www.who.int/news-room/questions-and-answers/item/chemical-safety-pesticides' },
  { id: 'R37', ref: 'Universidad de Oxford, Plants 400: Tagetes species.', url: 'https://herbaria.plants.ox.ac.uk/bol/plants400/Profiles/ST/Tagetes' },
  { id: 'R38', ref: 'Patente US6894208B2 / US20020120965A1. Inventor Blair Winner, Ball Horticultural; concedida 2005, expirada 2022.', url: 'https://patents.google.com/patent/US6894208B2/en' },
  { id: 'R39', ref: 'Solicitud mexicana MXPA04011746A. Inventor Alan Blowers; Ball Horticultural Co.', url: 'https://patents.google.com/patent/MXPA04011746A/es' },
  { id: 'R40', ref: 'University of Missouri Extension, Plant propagation: semillas F1 y segregación F2.', url: 'https://extension.missouri.edu/publications/mg3' },
  { id: 'R41', ref: 'SNICS, ¿Cómo saber si una variedad vegetal está protegida?.', url: 'https://www.gob.mx/snics/articulos/como-saber-si-una-variedad-vegetal-esta-protegida' },
  { id: 'R42', ref: 'PanAmerican Seed, catálogo Marvel II F1 2021.', url: 'https://www.panamseed.com/documents/catalogs/PAS_2021_NewVarietyCatalog_21NV_2075528.pdf' },
  { id: 'R43', ref: 'Plant Biotechnology (2017), Agrobacterium-mediated transformation de T. erecta.', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6543758/' },
  { id: 'R44', ref: 'Naciones Unidas: Protocolo de Nagoya, entrada en vigor en 2014.', url: 'https://treaties.un.org/pages/ViewDetails.aspx?chapter=27&mtdsg_no=XXVII-8-b&src=TREATY' },
  { id: 'R45', ref: 'Frontiers in Plant Science (2024), transformación genética de T. erecta.', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11669503/' },
  { id: 'R46', ref: 'Revista jurídica UNAM/Scielo (2017), alcance temporal del Protocolo de Nagoya.', url: 'https://www.scielo.org.mx/scielo.php?pid=S1870-46542017000100697&script=sci_arttext_plus' },
  { id: 'R47', ref: 'Cortés Ramírez, Álvaro (2022), Producción de cempasúchil en Las Ánimas, UAM-Xochimilco.', url: 'https://repositorio.xoc.uam.mx/jspui/bitstream/123456789/39357/1/250733.pdf' },
  { id: 'R48', ref: 'Sociedad Noticias (9-10-2024), entrega oficial de kits fitosanitarios.', url: 'https://sociedad-noticias.com/2024/10/09/visita-brugada-a-productores-de-xochimilco-afectados-por-inundaciones/' },
  { id: 'R49', ref: 'UPL / Raizal 400, ficha comercial mexicana.', url: 'https://mx.uplcorp.com/download_links/4NyZs68jcEVLX2YLWn9WJCFDwdrSwY5JW0cwugv5.pdf' },
  { id: 'R51', ref: 'ADAMA, Maxidor 500 WG, ficha técnica.', url: 'https://www.adama.com/mexico/sites/adama_mexico/files/product-documents/2021-12/Ficha%20tecnica%20Maxidor%20500%20WG%2008-12.pdf' },
  { id: 'R53', ref: 'EPA, evaluación ecológica de azoxistrobina.', url: 'https://downloads.regulations.gov/EPA-HQ-OPP-2009-0835-0024/content.pdf' },
  { id: 'R55', ref: 'Secretaría Agricultura y Universidad Autónima Chapingo (2023), Recetario de cempasúchil.', url: 'https://www.gob.mx/agricultura/documentos/recetario-de-cempasuchil' },
  { id: 'R56', ref: 'Toxicidad aguda de fungicidas en larvas de anfibios (2023) — Investigación comparativa en seis especies.', url: 'https://pubmed.ncbi.nlm.nih.gov/36542988/' },
  { id: 'R57', ref: 'Metaanálisis sobre plaguicidas, fertilizantes y supervivencia de anfibios (2013) — Science of the Total Environment.', url: 'https://pubmed.ncbi.nlm.nih.gov/23380331/' },
  { id: 'R58', ref: 'Chwoyka et al. (2024), residuos de plaguicidas en plantas ornamentales — Springer Nature.', url: 'https://link.springer.com/article/10.1007/s11356-024-32279-2' },
  { id: 'R59', ref: 'Toumi et al. (2017), transferencia de residuos desde flores a guantes de floristas — PubMed.', url: 'https://pubmed.ncbi.nlm.nih.gov/28641942/' },
  { id: 'R60', ref: 'Godínez-Pérez et al. (2024), marcadores inflamatorios en trabajadores florícolas — PubMed.', url: 'https://pubmed.ncbi.nlm.nih.gov/38822395/' },
  { id: 'R61', ref: 'BfR (2021), dictamen sobre residuos en flores de corte — Bundesinstitut für Risikobewertung.', url: 'https://www.bfr.bund.de/en/press_information/2021/13/' },
  { id: 'R62', ref: 'Toxicidad de nitrito, amonio y nitrato en anfibios tropicales (2020) — PubMed.', url: 'https://pubmed.ncbi.nlm.nih.gov/32022135/' },
  { id: 'R63', ref: 'Lirio acuático y oxígeno disuelto en canales de Xochimilco (2008) — SciELO México.', url: 'https://www.scielo.org.mx/' },
  { id: 'R64', ref: 'Fungicidas y susceptibilidad a hongo quítrido en anfibios (2017) — PubMed Central (PMC).', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5547895/' },
  { id: 'R65', ref: 'Neonicotinoides y redes alimentarias acuáticas (2023) — PubMed.', url: 'https://pubmed.ncbi.nlm.nih.gov/37061311/' },
  { id: 'R66', ref: 'Diario Oficial de la Federación (09-06-2023), Declaratoria de protección fitosanitaria XANTHO50011.', url: 'https://dof.gob.mx/' },
  { id: 'R67', ref: 'Patente US9867341B2 — Kemin Industries, línea KI4537 de Tagetes erecta.', url: 'https://patents.google.com/patent/US9867341B2/en' },
  { id: 'R68', ref: 'UNAM (2024), Cempasúchil de alto valor para la industria.', url: 'https://ciencia.unam.mx/' },
  { id: 'R69', ref: 'SEMARNAT, entrada en vigor del Protocolo de Nagoya sobre acceso y participación justa en beneficios.', url: 'https://www.gob.mx/semarnat' },
  { id: 'R70', ref: 'Syngenta Group, resultados financieros 2025.', url: 'https://www.syngentagroup.com/en/investor-relations' },
  { id: 'R71', ref: 'Sakata Seed Corporation, perfil corporativo y resultados consolidados.', url: 'https://www.sakata.com/global/about/' },
  { id: 'R72', ref: 'Central Garden & Pet, resultados financieros 2025.', url: 'https://www.central.com/investors' },
  { id: 'R73', ref: 'Central Garden & Pet, adquisición de Burpee, octubre de 2026.', url: 'https://www.central.com/' },
  { id: 'R74', ref: 'AVT Natural Products, informes anuales corporativos.', url: 'https://www.avtnatural.com/' },
  { id: 'R75', ref: 'Kemin Industries, información de ventas corporativas.', url: 'https://www.kemin.com/in/en-us/about' },
  { id: 'R76', ref: 'SNICS, recursos genéticos y red mexicana de cempoalxóchitl.', url: 'https://www.gob.mx/snics' },
  ];

// ═══ IMPACTOS (4 dimensiones) ═══
export const IMPACTOS = [
  {
    dimension: 'Ambiental',
    icon: 'Leaf',
    color: 'emerald',
    resumen: 'La intensificación de cualquier actividad agrícola junto al agua puede movilizar nutrientes y residuos de productos fitosanitarios. Estudios de la UNAM han confirmado antecedentes regionales de plaguicidas, y experimentos con Ambystoma mexicanum demostraron alteraciones bajo exposiciones controladas a organofosforados.',
    puntos: [
      'Riesgo de eutrofización por nitratos, fosfatos y sulfatos lixiviados de macetas.',
      'Antecedentes de organoclorados y organofosforados en canales de Xochimilco.',
      'Toxicidad experimental probada en embriones y larvas de ajolote (clorpirifos, malatión, diclorvós).',
      'Efectos indirectos de fungicidas (azoxistrobina) sobre anfibios documentados en literatura científica.',
      'Residuos de plásticos, envases y caldos sobrantes como fuentes de contaminación.',
    ],
  },
  {
    dimension: 'Social y Cultural',
    icon: 'Users',
    color: 'amber',
    resumen: 'El cempasúchil es patrimonio biocultural mexicano. Su uso ceremonial en el Día de Muertos integra tradiciones indígenas con desarrollos posteriores a la Conquista. La chinampa es el lugar donde el vínculo social entre tierra, agua, trabajo familiar y festividad se vuelve visible.',
    puntos: [
      'Continuidad cultural desde el siglo XVI documentada en códices y crónicas.',
      'Economía familiar campesina dependiente de la temporada de Día de Muertos.',
      'Riesgo de erosión genética por sustitución de semillas locales por híbridos comerciales.',
      'Importancia de bancos comunitarios de germoplasma y mejoramiento participativo.',
      'La floricultura constituye ingreso, identidad y empleo en la zona chinampera.',
    ],
  },
  {
    dimension: 'Económico',
    icon: 'DollarSign',
    color: 'blue',
    resumen: 'Para 2026, fuentes gubernamentales reportan ~9.9 millones de plantas, 596–597 productores y más de $8 millones MXN en apoyos. El precio mayorista en chinampa es de $13–15 MXN por maceta. La dependencia de semilla F1 puede reducir la autonomía del productor.',
    puntos: [
      'Volatilidad de márgenes: costos de $9 a $13 por maceta según condiciones climáticas.',
      'Derrama federal atribuida de $49 millones MXN (serie no directamente comparable).',
      'Dependencia de recompra anual de semilla F1 por pérdida de uniformidad en F2.',
      'Costos ocultos: jornales, merma, transporte, financiamiento y apoyo público.',
      'El precio bajo para consumidores no necesariamente equivale a rentabilidad para productores.',
    ],
  },
  {
    dimension: 'Ecológico',
    icon: 'Sprout',
    color: 'teal',
    resumen: 'El ANP "Ejidos de Xochimilco y San Gregorio Atlapulco" tiene un polígono vigente de 2,522.43 hectáreas. Xochimilco es Patrimonio Mundial UNESCO desde 1987. La producción dentro del polígono no está desglosada públicamente, lo que constituye un hallazgo de transparencia.',
    puntos: [
      'El humedal recibe presiones de orígenes múltiples: aguas residuales, urbanización, agricultura.',
      'No se puede atribuir automáticamente la contaminación al cempasúchil sin controles.',
      'La hipótesis de pulso estacional requiere muestreo antes, durante y después de la temporada.',
      'Los canales reciben transferencias bidireccionales: el agua del canal entra al vivero y regresa.',
      'Protocolo recomendado: 12 sitios, 4 ventanas, laboratorio acreditado, métodos validados.',
    ],
  },
];