// ═══════════════════════════════════════════════════════════════
// ANEXO DE TOXICOLOGÍA AMBIENTAL Y SALUD PÚBLICA
// ANEXO CIENTÍFICO: ECOLOGÍA, ECOTOXICOLOGÍA Y CONSERVACIÓN DE A. mexicanum
// Observatorio Cempasúchil — Octubre 2026
// Santuario Ajolote · CIMA A.C.
// ═══════════════════════════════════════════════════════════════

// ═══ CONCLUSIÓN PRINCIPAL DE TOXICOLOGÍA ═══
export const TOXICOLOGIA_CONCLUSION = {
  titulo: '¿Puede el cempasúchil comercial representar un riesgo para la salud humana?',
  subtitulo: 'Anexo de Toxicología Ambiental y Salud Pública · Xochimilco · Octubre 2026',
  parrafoPrincipal: 'El cempasúchil (Tagetes erecta) no representa por sí mismo un peligro toxicológico generalizado para las personas que lo utilizan como ornamento. Sin embargo, las flores cultivadas con determinados plaguicidas pueden conservar residuos químicos transferibles al cuerpo humano, especialmente mediante el contacto repetido con pétalos, hojas y tallos.',
  parrafoSecundario: 'Este riesgo no es exclusivamente teórico. Existen estudios que demuestran transferencia de plaguicidas desde flores ornamentales hacia la piel y biomarcadores de exposición en trabajadores floristas. Lo que todavía no se ha demostrado es la magnitud de este fenómeno específicamente en las flores comercializadas durante la temporada 2026 en Xochimilco.',
};

// ═══ TIPOS DE CONTACTO ═══
export const TIPOS_CONTACTO = [
  { contacto: 'Oler una flor brevemente', evaluacion: 'No hay evidencia de que cause intoxicación por plaguicidas en condiciones habituales.', riesgo: 'bajo' },
  { contacto: 'Acercar la nariz repetidamente a flores tratadas', evaluacion: 'La exposición por inhalación es posible si existen residuos volatilizados o partículas; su magnitud es desconocida.', riesgo: 'moderado' },
  { contacto: 'Manipular numerosas flores sin guantes', evaluacion: 'Vía comprobada de transferencia de residuos de plaguicidas en estudios de floricultura.', riesgo: 'alto' },
  { contacto: 'Trabajar con flores recién fumigadas', evaluacion: 'Riesgo potencialmente mayor, dependiendo del producto, dosis y tiempo desde la aplicación.', riesgo: 'alto' },
  { contacto: 'Mantener muchas flores en una habitación', evaluacion: 'No equivale a intoxicación. Requiere evaluar residuos, ventilación y emisiones si se sospecha exposición.', riesgo: 'bajo' },
  { contacto: 'Utilizar pétalos en alimentos o bebidas', evaluacion: 'No debe considerarse seguro cuando las flores proceden de cultivos ornamentales sin control específico para consumo.', riesgo: 'alto' },
];

// ═══ ESTUDIOS INTERNACIONALES ═══
export const ESTUDIOS_INTERNACIONALES = [
  {
    id: 'chwoyka-2024',
    titulo: 'Chwoyka, Linhard, Durstberger y Zaller (2024) — Austria y Alemania',
    tipo: 'Estudio internacional',
    descripcion: 'Los investigadores analizaron 1,000 plantas en maceta y 237 muestras de flores de corte, adquiridas entre 2011 y 2021. Encontraron principalmente fungicidas e insecticidas.',
    estadisticas: [
      { valor: '94%', etiqueta: 'Plantas ornamentales en maceta con residuos detectables' },
      { valor: '97%', etiqueta: 'Flores de corte con residuos detectables' },
    ],
    advertencia: 'Los porcentajes describen esas muestras europeas, no la producción de cempasúchil de Xochimilco. Detectar un residuo o clasificar una sustancia como peligrosa no significa automáticamente que la dosis absorbida por una persona sea suficiente para producir daño.',
    fuente: 'Springer Nature Link',
  },
  {
    id: 'toumi-2017',
    titulo: 'Toumi y colaboradores (2017) — Bélgica',
    tipo: 'Estudio experimental',
    descripcion: 'Los investigadores demostraron transferencia de residuos desde flores ornamentales hasta los guantes de floristas durante la elaboración de ramos. Detectaron 111 sustancias activas en las muestras de guantes y calcularon escenarios en los que determinados compuestos podían exceder niveles de referencia de exposición ocupacional.',
    estadisticas: [
      { valor: '111', etiqueta: 'Sustancias activas detectadas en guantes de floristas' },
    ],
    advertencia: 'El estudio prueba la existencia de una vía de exposición cutánea. Las estimaciones de riesgo dependían de supuestos sobre absorción y frecuencia de contacto; no representan casos clínicamente confirmados de intoxicación.',
    fuente: 'PubMed',
  },
  {
    id: 'godinez-2024',
    titulo: 'Godínez-Pérez y colaboradores (2024) — Instituto Nacional de Salud Pública',
    tipo: 'Evidencia en México',
    descripcion: 'Un estudio transversal de 108 trabajadores florícolas del Estado de México y Morelos identificó asociaciones entre patrones de uso de insecticidas y fungicidas y concentraciones de marcadores inflamatorios, especialmente IL-6 e IFN-γ.',
    estadisticas: [
      { valor: '108', etiqueta: 'Trabajadores florícolas estudiados' },
    ],
    advertencia: 'Los autores consideraron posible la existencia de efectos inmunotóxicos, pero señalaron que se requieren estudios adicionales para establecer causalidad. No estudiaron específicamente cempasúchil de Xochimilco.',
    fuente: 'PubMed',
  },
];

// ═══ DICTAMEN BfR ═══
export const DICTAMEN_BFR = {
  titulo: 'Instituto Federal Alemán de Evaluación de Riesgos (BfR), 2021',
  texto: 'El BfR, en su dictamen de abril de 2021, concluyó que no se esperan riesgos relevantes para compradores de flores de corte comercializadas en Alemania y tampoco para floristas que cumplen las normas de higiene laboral. Su evaluación cuestiona algunas estimaciones conservadoras de absorción utilizadas en estudios anteriores.',
  conclusion: 'Esta diferencia entre estudios es importante: encontrar residuos químicos, demostrar que pasan a la piel y demostrar que producen una enfermedad son tres resultados científicos distintos. No es válido afirmar que las flores que se venden actualmente en Xochimilco son tóxicas para sus compradores. Tampoco es válido garantizar que todas están libres de residuos sin analizarlas.',
};

// ═══ KITS Y RIESGOS ═══
export const KITS_RIESGOS = {
  titulo: '¿Qué riesgos pueden existir específicamente con los kits utilizados en Xochimilco?',
  grupos: [
    {
      grupo: 'Fertilizantes',
      descripcion: 'Incluye nitrato de potasio, nitrato de calcio, fosfatos, sulfato de magnesio y el producto Raizal 400. Son insumos de nutrición o desarrollo vegetal, no necesariamente plaguicidas. Su presencia en el cultivo no demuestra que las flores desprendan sustancias tóxicas al ser olidas.',
    },
    {
      grupo: 'Kit extraordinario de 2024',
      descripcion: 'Distribuido después de las inundaciones de octubre de 2024, descrito mediante cinco componentes: tres fungicidas, un acidificante y un adherente. El problema científico es que no se ha comprobado cuáles fueron los ingredientes activos, sus concentraciones, dosis y fechas efectivas de aplicación.',
    },
  ],
  notaTagetes: 'Un estudio publicado en Contact Dermatitis en 1995 identificó compuestos naturales de Tagetes, entre ellos la alfa-tertienila y otros derivados, con propiedades sensibilizantes en experimentos con animales. Esto indica que algunas personas pueden experimentar dermatitis por contacto incluso en ausencia de plaguicidas, pero no demuestra que oler la flor produzca intoxicación.',
};

// ═══ CORRECCIONES AL OBSERVATORIO ═══
export const CORRECCIONES_OBSERVATORIO = {
  titulo: 'Lo que debe corregirse o comprobarse en el Observatorio',
  texto: 'Al revisar el apartado estadístico del reportaje aparece una tabla titulada «Residuos de plaguicidas detectados en canales de Xochimilco», con concentraciones numéricas específicas. Sin embargo, el propio reportaje advierte que no incorpora análisis originales de agua ni inventarios completos de agroquímicos por parcela.',
  recomendacion: 'Recomendamos reclasificar esas cifras como datos pendientes de verificación, hasta identificar para cada sustancia la publicación original, el sitio de muestreo, la fecha, el método analítico y el límite de cuantificación. Esto es especialmente importante antes de relacionar la contaminación del agua con riesgos para las personas, los agricultores o los ajolotes.',
};

// ═══ METODOLOGÍA DE INVESTIGACIÓN ═══
export const METODOLOGIA_INVESTIGACION = {
  titulo: '¿Qué investigación demostraría si una flor puede transferir contaminantes a una persona?',
  pasos: [
    'Seleccionar lotes de cempasúchil de corte y maceta procedentes de viveros y mercados de Xochimilco, identificando cuáles recibieron tratamientos convencionales y cuáles cuentan con manejo agroecológico verificable.',
    'En laboratorio, analizar las flores completas y, por separado, los residuos desprendibles de su superficie mediante métodos multirresiduo como LC-MS/MS y GC-MS/MS.',
    'Para evaluar la hipótesis de inhalación, medir compuestos volátiles y partículas en el aire, especialmente en viveros cerrados y áreas recientemente tratadas.',
    'Para investigar a trabajadores, incorporar mediciones de exposición personal y biomonitoreo, mediante un protocolo ético, consentimiento informado y asesoría especializada en salud ocupacional.',
  ],
  resultado: 'Esta metodología permitiría contestar con datos tres preguntas: qué sustancias permanecen en las flores cuando se venden, cuántas pueden transferirse a la piel y qué exposición respiratoria se produce realmente durante su manipulación.',
};

// ═══ RECOMENDACIONES PREVENTIVAS ═══
export const RECOMENDACIONES_PREVENTIVAS = {
  titulo: 'Recomendaciones preventivas para esta temporada',
  medidas: [
    'Lavarse las manos después de manipular flores.',
    'Utilizar guantes durante jornadas prolongadas de armado de arreglos.',
    'Evitar tocarse la boca o comer mientras se trabaja con ellas.',
    'No acercar la cara a plantas recién fumigadas.',
    'En viveros, respetar estrictamente los periodos de reingreso, las instrucciones de etiqueta y el equipo de protección correspondiente.',
    'Las flores ornamentales de procedencia desconocida no deben utilizarse para infusiones ni alimentos.',
  ],
  nota: 'Estas medidas reducen exposición potencial sin generar alarma innecesaria entre quienes compran cempasúchil para sus ofrendas.',
};

// ═══ CONCLUSIÓN TOXICOLÓGICA FINAL ═══
export const CONCLUSION_TOXICOLOGICA = {
  titulo: 'Conclusión científica: toxicología y salud pública',
  parrafos: [
    'La revisión de la evidencia científica disponible permite concluir que la flor de cempasúchil (Tagetes erecta) no constituye, por su naturaleza botánica ni por su aroma característico, un riesgo toxicológico generalizado para la población durante las celebraciones de Día de Muertos.',
    'No obstante, la producción florícola intensiva puede introducir sustancias químicas exógenas que permanecen como residuos en tejidos y superficies vegetales después de su aplicación. Estudios internacionales han demostrado la presencia de insecticidas y fungicidas en flores ornamentales comercializadas, así como su transferencia por contacto cutáneo y la exposición biológica de trabajadores que las manipulan de manera frecuente.',
    'Investigaciones epidemiológicas realizadas en México también han identificado asociaciones entre exposición ocupacional a plaguicidas y alteraciones de marcadores de respuesta inmunológica.',
    'La evidencia actual respalda la existencia de un riesgo potencial principalmente ocupacional, cuya magnitud depende de la identidad y concentración de los compuestos, la duración del contacto, las vías de absorción y las medidas de protección utilizadas.',
    'No existen datos analíticos suficientes para demostrar que la inhalación habitual del aroma del cempasúchil comercializado en Xochimilco durante octubre y noviembre de 2026 provoque absorción significativa de plaguicidas o efectos adversos sistémicos. Tampoco se dispone de información suficiente para descartar residuos transferibles en flores procedentes de cultivos tratados.',
    'La conclusión científicamente defendible no es que el cempasúchil sea tóxico, sino que determinadas prácticas de producción pueden generar exposiciones químicas evitables y que su seguridad debe evaluarse mediante mediciones, no mediante la apariencia, el aroma o la procedencia comercial de la flor.',
  ],
  preguntaAbierta: '¿Qué residuos llegan al consumidor final en las flores de cempasúchil vendidas en Xochimilco y en qué concentraciones? Esa sería la investigación experimental necesaria para transformar la hipótesis del Observatorio en resultados verificables.',
};

// ═══════════════════════════════════════════════════════════════
// ECOTOXICOLOGÍA Y CONSERVACIÓN DEL AJOLOTE
// ═══════════════════════════════════════════════════════════════

export const ECOTOXICOLOGIA_META = {
  titulo: 'El cempasúchil y la contaminación del humedal de Xochimilco: posibles efectos sobre el ajolote mexicano',
  subtitulo: 'Anexo científico · Ecología, Ecotoxicología y Conservación de Ambystoma mexicanum · Octubre 2026',
};

// ═══ HIPÓTESIS CENTRAL ECOTOXICOLOGÍA ═══
export const ECOTOXICOLOGIA_HIPTESIS = {
  titulo: 'Hipótesis central de la investigación',
  texto: 'Existe fundamento científico para plantear que determinadas prácticas de floricultura intensiva pueden introducir contaminantes al suelo y a los canales de Xochimilco, con consecuencias potencialmente graves para los anfibios y, especialmente, para las etapas embrionarias y larvarias del ajolote.',
  aclaracion: 'Esta hipótesis no significa que el cempasúchil sea una planta contaminante. La preocupación está relacionada con los insumos agrícolas que pueden utilizarse para producirlo: fertilizantes nitrogenados, fosfatos, fungicidas, insecticidas, reguladores del crecimiento y coadyuvantes de aplicación.',
  advertencia: 'Existen evidencias de contaminación agrícola previa en Xochimilco y experimentos que demuestran toxicidad para el ajolote, pero todavía no contamos con mediciones que permitan atribuir un incremento específico de contaminación a la floricultura de cempasúchil durante la temporada 2026.',
};

// ═══ TRES INVESTIGACIONES CLAVE ═══
export const INVESTIGACIONES_CLAVE = [
  {
    id: 'robles-2009',
    autores: 'Robles-Mendoza y colaboradores, 2009',
    titulo: 'Efectos directos en el ajolote',
    descripcion: 'Investigaron clorpirifos y malatión en embriones y larvas de Ambystoma mexicanum. Observaron efectos sobre mortalidad, eclosión, desarrollo, malformaciones y comportamiento. Las larvas resultaron más sensibles que los embriones en determinados ensayos.',
    fuente: 'PubMed / Chemosphere',
  },
  {
    id: 'castan-2020',
    autores: 'Castán-Aquino y colaboradores, 2020',
    titulo: 'Daños embrionarios',
    descripcion: 'Investigadores de la UNAM expusieron huevos fecundados a formulaciones comerciales de malatión y diclorvós. Reportaron eclosión prematura, mayor mortalidad, disminución de tamaño y anomalías morfológicas, incluso después de retirar anticipadamente los plaguicidas del medio experimental.',
    fuente: 'Revista Internacional de Contaminación Ambiental',
  },
  {
    id: 'guadarrama-2024',
    autores: 'Guadarrama-Guzmán y colaboradores, 2024',
    titulo: 'Contaminantes en los canales',
    descripcion: 'Investigadores de la UNAM y la Universidad Politécnica de Valencia documentaron residuos de plaguicidas organoclorados en los canales de Apatlaco y Ampampilco, además de estudiar su comportamiento mediante modelos ambientales.',
    fuente: 'SciELO México / Ingeniería, Investigación y Tecnología',
  },
];

// ═══ MODELO DE TRANSPORTE ═══
export const MODELO_TRANSPORTE = {
  titulo: '¿Cómo puede la contaminación de una chinampa llegar al agua?',
  intro: 'La característica fundamental del sistema chinampero es su relación directa con los canales. El agua que sostiene la producción también puede transportar materiales disueltos y partículas entre parcelas y cuerpos de agua. En un vivero de cempasúchil, los contaminantes podrían entrar al ecosistema mediante cuatro procesos:',
  procesos: [
    { proceso: 'Escurrimiento superficial', descripcion: 'Arrastre de sustancias por el agua que fluye sobre la superficie del suelo.' },
    { proceso: 'Drenaje del riego', descripcion: 'Transporte de residuos disueltos a través del sustrato hacia el canal.' },
    { proceso: 'Movimiento a través del suelo húmedo', descripcion: 'Lixiviación de compuestos a través de capas de suelo hacia cuerpos de agua.' },
    { proceso: 'Dispersión de gotas durante la aspersión', descripcion: 'Arrastre por viento de partículas durante la aplicación fitosanitaria.' },
  ],
  flujo: [
    'Producción de cempasúchil — fertilización, riego y tratamientos fitosanitarios',
    'Lixiviación, escorrentía y aspersión',
    'Suelo y sedimentos — retención y transformación de residuos',
    'Agua de canales — nutrientes y sustancias disueltas',
    'Exposición del ecosistema acuático — microorganismos, invertebrados, plantas, huevos, larvas y ajolotes adultos',
  ],
  nota: 'Esquema de mecanismos científicamente conocidos. No representa una descarga específica comprobada en una chinampa de Xochimilco.',
};

// ═══ SUELO COMO RESERVORIO ═══
export const SUELO_RESERVORIO = {
  titulo: 'El suelo puede convertirse en un reservorio de contaminantes',
  texto: 'Una sustancia agrícola no necesariamente desaparece cuando deja de aplicarse. Algunas se degradan en horas o días; otras pueden persistir durante meses o años, especialmente si se adsorben a partículas del suelo y sedimento. Esto importa en Xochimilco porque los residuos almacenados pueden movilizarse nuevamente durante inundaciones, erosión o remoción del lodo.',
  estudioBautista: 'Una investigación de Irma Xanath Bautista Villalobos, presentada en la UNAM en 2015, estudió contaminantes en suelos agrícolas urbanos de Xochimilco, comparando una chinampa de manejo orgánico con otra que empleaba agroquímicos.',
  estudioEcologia: 'Investigadores del Instituto de Ecología de la UNAM estudiaron la respuesta de las comunidades bacterianas de suelos chinamperos al insecticida metil paratión, incluyendo organismos relacionados con los ciclos del nitrógeno. Esto demuestra que el suelo debe estudiarse como un ecosistema biológico, no solamente como una superficie de cultivo.',
};

// ═══ EVIDENCIA CUANTITATIVA ORGANOCLORADOS ═══
export const EVIDENCIA_ORGANOCLORADOS = {
  titulo: 'Evidencia cuantitativa de contaminación histórica en canales',
  intro: 'El trabajo publicado en 2024 en Ingeniería, Investigación y Tecnología reportó las siguientes concentraciones medidas de organoclorados:',
  datos: [
    { sustancia: 'Aldrín', concentracion: '9.54 µg/L', sitio: 'APA1' },
    { sustancia: 'Dieldrín', concentracion: '48.42 µg/L', sitio: 'AMP2' },
    { sustancia: 'Endosulfán I', concentracion: '29.91 µg/L', sitio: 'APA1' },
    { sustancia: 'Endosulfán II', concentracion: '63.97 µg/L', sitio: 'APA1' },
  ],
  advertencia: 'El muestreo se efectuó en zonas relacionadas con cultivo de maíz, no fue diseñado para estudiar cempasúchil, y no demuestra el origen exacto de cada contaminante. Tampoco puede extrapolarse directamente a todos los canales ni a 2026. La persistencia de organoclorados históricos significa que detectar uno hoy no demuestra necesariamente una aplicación reciente.',
};

// ═══ EFECTOS POR GRUPO DE AGROQUÍMICICO ═══
export const EFECTOS_AGROQUIMICOS = [
  { grupo: 'Nitratos y compuestos amoniacales', efecto: 'Incremento del nitrógeno disponible; posible acumulación de nitrito y amoniaco', consecuencia: 'Alteraciones fisiológicas, toxicidad para larvas y cambios en la calidad del agua' },
  { grupo: 'Fosfatos', efecto: 'Enriquecimiento de nutrientes', consecuencia: 'Crecimiento excesivo de algas y reducción indirecta del oxígeno' },
  { grupo: 'Fungicidas', efecto: 'Residuos en suelo, agua o sedimento según sustancia', consecuencia: 'Toxicidad de organismos acuáticos y alteración de microorganismos' },
  { grupo: 'Insecticidas', efecto: 'Exposición directa o incorporación a la red alimentaria', consecuencia: 'Efectos neurológicos, mortalidad de invertebrados y toxicidad de anfibios' },
  { grupo: 'Enraizadores y reguladores de crecimiento', efecto: 'Movilidad y degradación dependientes del ingrediente', consecuencia: 'Efectos específicos por determinar; no puede suponerse toxicidad general' },
  { grupo: 'Acidificantes y adherentes', efecto: 'Modificaciones locales del pH o presencia de tensioactivos', consecuencia: 'Posibles efectos de las formulaciones y mezclas' },
  { grupo: 'Sales minerales acumuladas', efecto: 'Mayor conductividad y cambios de composición iónica', consecuencia: 'Estrés osmótico cuando se alcanzan concentraciones perjudiciales' },
];

// ═══ HIPÓTESIS DE EUTROFIZACIÓN ═══
export const HIPOTESIS_EUTROFIZACION = {
  titulo: 'Fertilizantes: la hipótesis de eutrofización',
  intro: 'Quizá uno de los mecanismos más importantes sea el enriquecimiento del agua con nitrógeno y fósforo.',
  secuencia: [
    'El agua de riego transporta nutrientes no absorbidos por las raíces hacia un canal.',
    'El exceso de nitrógeno y fósforo favorece el crecimiento de ciertas algas, cianobacterias y plantas acuáticas.',
    'La respiración y descomposición de esa biomasa consume oxígeno disuelto, especialmente durante la noche.',
    'Los animales acuáticos sufren estrés cuando disminuye la disponibilidad de oxígeno.',
    'Si la situación persiste, pueden cambiar las comunidades biológicas y deteriorarse los hábitats reproductivos.',
  ],
  evidenciaLirio: 'Un estudio publicado en 2008 encontró que la presencia de lirio acuático en canales secundarios de Xochimilco se asociaba con una disminución significativa del oxígeno disuelto y cambios en las concentraciones de nitrato y amonio.',
  advertencia: 'El crecimiento excesivo de plantas acuáticas no puede atribuirse automáticamente a fertilizantes de cempasúchil. En Xochimilco existen otras fuentes de nutrientes, entre ellas descargas de aguas residuales y aportes agrícolas de distintos cultivos.',
};

// ═══ AMONIO Y pH ═══
export const AMONIO_PH = {
  titulo: 'El amonio y el problema del pH',
  texto: 'El nitrógeno en el agua presenta formas químicas diferentes. Una de las más importantes para la toxicología acuática es el equilibrio entre amonio (NH₄⁺) y amoniaco no ionizado (NH₃). Cuando aumentan el pH y la temperatura, una proporción mayor del nitrógeno amoniacal se presenta como NH₃, que puede ser considerablemente tóxico para organismos acuáticos.',
  evidencia: 'Un estudio experimental en cinco especies de anfibios tropicales, publicado en 2020, encontró que el nitrito fue más tóxico que las sales amoniacales y estas, a su vez, más tóxicas que el nitrato en sus ensayos agudos. Esto no establece automáticamente los umbrales del ajolote, pero demuestra que el exceso de nutrientes puede tener efectos tóxicos directos.',
};

// ═══ FUNGICIDAS Y EFECTOS ═══
export const FUNGICIDAS_EFECTOS = {
  titulo: 'Fungicidas: no solamente afectan a los hongos',
  intro: 'Un estudio publicado en 2023 evaluó la toxicidad aguda de dos fungicidas, clorotalonil y piraclostrobina, en larvas de seis especies de anfibios norteamericanos, incluidas salamandras.',
  datos: [
    { sustancia: 'Piraclostrobina', valor: '5–18 µg/L', etiqueta: 'Intervalo de LC50 aguda a 96 horas' },
    { sustancia: 'Clorotalonil', valor: '15–50 µg/L', etiqueta: 'Intervalo de LC50 aguda a 96 horas' },
  ],
  nota: 'LC50 significa la concentración que ocasiona la muerte del 50% de los organismos experimentales durante el periodo de exposición definido.',
  relevancia: 'Las salamandras estudiadas fueron aproximadamente tres veces más sensibles a la piraclostrobina que los anuros (ranas y sapos). El ajolote pertenece al grupo de las salamandras, por lo que este resultado justifica estudiar fungicidas en especies de Ambystoma.',
  estudioAdicional: 'Otro estudio, publicado en 2017, encontró que la exposición temprana a ciertos fungicidas aumentó posteriormente la susceptibilidad de algunas ranas a infecciones por el hongo quítrido Batrachochytrium dendrobatidis, demostrando que un fungicida puede modificar las interacciones entre huésped, patógeno y ambiente.',
};

// ═══ CUATRO HIPÓTESIS BIOLÓGICAS PARA EL AJOLOTE ═══
export const HIPOTESIS_AJOLOTE = [
  {
    id: 'h1',
    titulo: 'Alteraciones del desarrollo embrionario',
    descripcion: 'Los huevos permanecen en contacto prolongado con el medio acuático. Sus envolturas gelatinosas proporcionan protección física, pero no constituyen una barrera universal contra sustancias disueltas. Experimentos directos con ajolotes demostraron que ciertos organofosforados pueden modificar la eclosión, el desarrollo y la supervivencia.',
  },
  {
    id: 'h2',
    titulo: 'Mayor vulnerabilidad de las larvas',
    descripcion: 'Durante esta fase continúan desarrollándose órganos y sistemas fisiológicos. La exposición puede interferir con crecimiento, actividad motora, alimentación y supervivencia. Robles-Mendoza y colaboradores encontraron que las larvas fueron más sensibles que los embriones en determinadas exposiciones agudas a organofosforados.',
  },
  {
    id: 'h3',
    titulo: 'Estrés fisiológico en juveniles y adultos',
    descripcion: 'El ajolote intercambia gases y sustancias con su ambiente a través de branquias, piel y otras superficies corporales. Sustancias disueltas pueden afectar la función respiratoria, nerviosa u osmorreguladora, según su mecanismo toxicológico. La magnitud real depende de concentración, duración de exposición y etapa vital.',
  },
  {
    id: 'h4',
    titulo: 'Reducción de alimento disponible',
    descripcion: 'La contaminación no necesita matar directamente al ajolote para perjudicar su población. Algunos insecticidas afectan pequeños invertebrados acuáticos que forman parte de las redes alimentarias. Un experimento de 2023 con mezclas de neonicotinoides mostró cambios en las interacciones entre insectos depredadores, zooplancton y fitoplancton.',
  },
];

// ═══ KITS Y MEZCLAS ═══
export const KITS_MEZCLAS = {
  titulo: 'Los kits agrícolas y el problema de las mezclas',
  texto: 'El Observatorio Cempasúchil distingue correctamente entre la fertilización estudiada por la UAM-Xochimilco y los kits extraordinarios distribuidos después de las inundaciones de 2024. Los kits fueron descritos funcionalmente como tres fungicidas, un acidificante y un adherente, pero no se dispone de la composición química completa y verificable de esos paquetes.',
  advertencia: 'En un sistema agrícola pueden coexistir nutrientes, plaguicidas, productos de degradación y coadyuvantes. Sin embargo, sus efectos combinados no son necesariamente aditivos: pueden ser mayores, menores o diferentes de los observados con cada sustancia por separado. No sería científicamente correcto calcular la toxicidad de un kit simplemente sumando las toxicidades publicadas de sus componentes.',
  evidencia: 'Una revisión metaanalítica de 2013 encontró efectos negativos de diversas clases de plaguicidas y fertilizantes sobre la supervivencia de anfibios, con diferencias importantes según la especie y el grupo químico.',
  nota: 'Que una variedad de cempasúchil sea híbrida F1 no demuestra que sea transgénica ni que necesariamente requiera más fungicidas que una variedad tradicional. El manejo fitosanitario depende de las condiciones de cultivo, susceptibilidad a enfermedades y decisiones agronómicas.',
};

// ═══ EVIDENCIA SAN GREGORIO ═══
export const EVIDENCIA_SAN_GREGORIO = {
  titulo: 'La evidencia que ya tiene Santuario Ajolote en San Gregorio Atlapulco',
  texto: 'El Informe Técnico-Científico de Tamizaje de San Gregorio Atlapulco 2024–2026 presenta nueve eventos de observación pareada de agua exterior e interior de un sistema de biofiltración.',
  estadisticas: [
    { valor: '8 de 9', etiqueta: 'Eventos con categoría colorimétrica de nitratos mayor en el exterior' },
    { valor: '9 de 9', etiqueta: 'Eventos con conductividad superior en el exterior' },
  ],
  advertencia: 'El informe indica que se trata de tamizaje, no de cuantificación confirmatoria mediante laboratorio. Es una observación preliminar que permite identificar patrones y seleccionar puntos para un muestreo de mayor precisión. No se deben atribuir esas diferencias a los cultivos de cempasúchil, ya que las muestras no fueron diseñadas para aislar esa fuente y existen otras entradas posibles de contaminantes.',
};

// ═══ PROPUESTA CIENTÍFICA ECOTOXICOLOGÍA ═══
export const PROPUESTA_ECOTOXICOLOGIA = {
  titulo: 'Propuesta científica: demostrar o descartar contaminación por la floricultura',
  intro: 'La investigación podría organizarse inicialmente con doce puntos de muestreo distribuidos entre zonas productoras de cempasúchil, canales receptores, sitios de entrada de agua y sectores de comparación con menor actividad florícola.',
  momentos: [
    { momento: 'Antes del cultivo (junio–julio)', investigar: 'Concentraciones basales de nutrientes y plaguicidas' },
    { momento: 'Crecimiento (agosto–septiembre)', investigar: 'Fertilización, riego y movilidad desde sustratos' },
    { momento: 'Floración (octubre)', investigar: 'Residuos durante máxima actividad productiva' },
    { momento: 'Después de la temporada (noviembre–diciembre)', investigar: 'Persistencia, lavado de suelos y recuperación' },
    { momento: 'Muestreo extraordinario tras lluvia intensa', investigar: 'Posibles pulsos de escorrentía y transporte' },
  ],
  analisis: [
    'El laboratorio debería analizar nitrato, nitrito, amonio, nitrógeno total, fósforo total y ortofosfato.',
    'Medir oxígeno disuelto, temperatura, pH, conductividad y turbidez.',
    'Utilizar métodos multirresiduo para identificar los plaguicidas seleccionados tras revisar las bitácoras agrícolas.',
    'Las muestras de sedimento deben evaluarse separadamente de las de agua, particularmente para compuestos persistentes.',
    'Caracterizar macroinvertebrados acuáticos como indicadores de cambios en la red alimentaria.',
  ],
  comparacion: 'La comparación científica ideal no sería solamente «canal limpio contra canal sucio». Debe analizar agua de entrada frente a agua de salida, periodos antes y después de aplicación, parcelas con distinto manejo y sitios de control, considerando lluvia, descargas urbanas y otras actividades agrícolas.',
  etica: 'No recomendamos exponer deliberadamente ajolotes silvestres a agua contaminada como prueba. Primero debe estudiarse la química ambiental y utilizar ensayos ecotoxicológicos validados con organismos modelo, previa evaluación ética y autorizaciones correspondientes.',
};

// ═══ CONCLUSIÓN ECOTOXICOLÓGICA ═══
export const CONCLUSION_ECOTOXICOLOGICA = {
  titulo: 'Conclusión científica: ecotoxicología y conservación del ajolote',
  parrafos: [
    'La producción florícola de cempasúchil en Xochimilco constituye una actividad agrícola, económica y cultural de gran importancia. Sin embargo, su desarrollo dentro de un sistema de humedales obliga a considerar las posibles consecuencias ecológicas del empleo intensivo de fertilizantes, plaguicidas y otros insumos fitosanitarios.',
    'La literatura científica demuestra que diversas sustancias utilizadas en la agricultura pueden alcanzar ambientes acuáticos por escorrentía, drenaje, lixiviación y dispersión de aspersiones. Una vez incorporadas al sistema, algunas permanecen disueltas, mientras que otras se adsorben a sedimentos, se transforman químicamente o pueden incorporarse a organismos vivos.',
    'En Xochimilco existen antecedentes comprobados de contaminación por plaguicidas en suelo y agua. Paralelamente, investigaciones experimentales realizadas directamente con Ambystoma mexicanum han documentado que determinados insecticidas organofosforados producen alteraciones del desarrollo embrionario, eclosión anormal, reducción del crecimiento, cambios morfológicos y mortalidad.',
    'La evidencia internacional también demuestra que ciertos fungicidas y fertilizantes pueden afectar a los anfibios de manera directa e indirecta, modificando las condiciones fisicoquímicas del agua, las comunidades microbianas y las redes alimentarias.',
    'En consecuencia, resulta científicamente plausible que prácticas inadecuadas de manejo agrícola en chinampas próximas a los canales incrementen la presión ambiental sobre el ajolote mexicano, especialmente durante etapas tempranas de su desarrollo.',
    'No obstante, hasta disponer de datos de campo específicos, no es posible cuantificar la contribución de la producción de cempasúchil a la contaminación total del humedal ni afirmar que los kits gubernamentales de 2024 hayan causado daños demostrados a poblaciones silvestres de ajolote.',
    'La principal recomendación científica es establecer un programa de vigilancia ambiental que identifique los productos efectivamente utilizados, mida residuos en suelo, agua y sedimentos, evalúe variaciones estacionales y contraste los resultados con criterios ecotoxicológicos aplicables a organismos acuáticos.',
    'La conservación del ajolote requiere proteger no solamente a los individuos, sino también la calidad química, física y biológica del agua que sostiene su ciclo reproductivo.',
  ],
};

// ═══ REFERENCIAS CIENTÍFICAS PRIORITARIAS ═══
export const REFERENCIAS_ECOTOXICOLOGIA = [
  { id: 'E1', ref: 'Robles-Mendoza et al. (2009), toxicidad de clorpirifos y malatión en ajolotes — Chemosphere. Experimentos directos en embriones y larvas.', url: 'https://produccion.siia.unam.mx/Publicaciones/ProdCientif/PublicacionFrw.aspx?id=275789' },
  { id: 'E2', ref: 'Castán-Aquino et al. (2020), malatión y diclorvós en el desarrollo del ajolote — Revista Internacional de Contaminación Ambiental.', url: 'https://www.revistascca.unam.mx/rica/index.php/rica/article/view/RICA.53674' },
  { id: 'E3', ref: 'Guadarrama-Guzmán et al. (2024), plaguicidas organoclorados en Xochimilco — Ingeniería, Investigación y Tecnología, UNAM.', url: 'https://www.scielo.org.mx/scielo.php?pid=S1405-77432024000400108&script=sci_arttext' },
  { id: 'E4', ref: 'Toxicidad aguda de fungicidas en larvas de anfibios (2023) — Investigación comparativa en seis especies.', url: 'https://pubmed.ncbi.nlm.nih.gov/36542988/' },
  { id: 'E5', ref: 'Metaanálisis sobre plaguicidas, fertilizantes y supervivencia de anfibios (2013) — Science of the Total Environment.', url: 'https://pubmed.ncbi.nlm.nih.gov/23380331/' },
  { id: 'E6', ref: 'Bautista Villalobos (2015), contaminantes en suelos agrícolas de Xochimilco — Tesis de la UNAM.', url: 'https://tesiunamdocumentos.dgb.unam.mx/ptd2015/octubre/0737429/0737429.pdf' },
  { id: 'E7', ref: 'Chwoyka et al. (2024), residuos de plaguicidas en plantas ornamentales — Springer Nature.', url: 'https://link.springer.com/article/10.1007/s11356-024-32279-2' },
  { id: 'E8', ref: 'Toumi et al. (2017), transferencia de residuos desde flores a guantes de floristas — PubMed.', url: 'https://pubmed.ncbi.nlm.nih.gov/28641942/' },
  { id: 'E9', ref: 'Godínez-Pérez et al. (2024), marcadores inflamatorios en trabajadores florícolas — PubMed.', url: 'https://pubmed.ncbi.nlm.nih.gov/38822395/' },
  { id: 'E10', ref: 'BfR (2021), dictamen sobre residuos en flores de corte — Bundesinstitut für Risikobewertung.', url: 'https://www.bfr.bund.de/en/press_information/2021/13/' },
  { id: 'E11', ref: 'EPA, destino ambiental de plaguicidas en suelos y agua — US Environmental Protection Agency.', url: 'https://www.epa.gov/pesticide-science-and-assessing-pesticide-risks' },
  { id: 'E12', ref: 'Toxicidad de nitrito, amonio y nitrato en anfibios tropicales (2020) — PubMed.', url: 'https://pubmed.ncbi.nlm.nih.gov/32022135/' },
  { id: 'E13', ref: 'Lirio acuático y oxígeno disuelto en canales de Xochimilco (2008) — SciELO México.', url: 'https://www.scielo.org.mx/' },
  { id: 'E14', ref: 'Fungicidas y susceptibilidad a hongo quítrido en anfibios (2017) — PubMed Central (PMC).', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5547895/' },
  { id: 'E15', ref: 'Neonicotinoides y redes alimentarias acuáticas (2023) — PubMed.', url: 'https://pubmed.ncbi.nlm.nih.gov/37061311/' },
];