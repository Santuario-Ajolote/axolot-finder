// Investigación Económica Internacional — Cempasúchil
// Propiedad Corporativa, Capital e Inversión · 25 de octubre de 2026

export const INVESTIGACION_HEADER = {
  titulo: '¿Quién financia a las empresas que comercializan la genética del cempasúchil mexicano?',
  subtitulo: 'Investigación Económica Internacional',
  categoria: 'Propiedad Corporativa, Capital e Inversión',
  fecha: '25 de octubre de 2026',
  intro:
    'El rastro del dinero detrás del cempasúchil que florece cada noviembre en Xochimilco conduce a despachos corporativos en Yokohama, Shanghái, Herzliya y Des Moines. Esta investigación sigue ese rastro: de dónde viene el capital, a dónde va y quién controla realmente la genética de una flor que México considera sagrada. Lo que encontramos no confirma una conspiración: confirma algo más interesante y más inquietante.',
};

export const PRIMER_HALLAZGO = {
  titulo: 'El primer hilo: un informe financiero japonés que cambia todo',
  parrafos: [
    'Cuando se comienza a seguir el dinero, aparece una distinción que la narrativa periodística suele omitir: no es lo mismo una empresa que recibe inversión israelí, una que invierte en Israel y otra que pertenece a un grupo con filiales israelíes. La diferencia importa. Y el documento que mejor ilustra por qué importa llegó desde Tokio, no desde Tel Aviv.',
    'El hallazgo documental más significativo de toda esta investigación corresponde a Sakata Seed Corporation, la semillera japonesa que comercializa la serie COCO Marigold de cempasúchil para flor de corte.',
  ],
  documentoFinanciero: {
    porcentaje: '46 %',
    titulo: 'La participación de Sakata en NewBreed Ltd., Israel',
    descripcion:
      'En su informe financiero japonés para el ejercicio 2026, Sakata declaró una participación del 46 % en los derechos de voto de NewBreed Ltd., con sede en Herzliya, Israel. El documento también señala vínculos de representación en la dirección de la empresa. No es una nota al pie: es una declaración oficial ante las autoridades financieras japonesas.',
    aclaracion:
      'Esto evidencia que una semillera japonesa invirtió directamente en una empresa israelí. No significa que Israel posea el 46 % de Sakata: la dirección de la propiedad es exactamente la inversa. Confundir este punto sería tergiversar el hallazgo.',
    fuente: 'EDINET DB',
  },
  oficinaIsrael: {
    descripcion:
      'El 4 de junio de 2023, Sakata confirmó oficialmente la apertura de una oficina en Rehovot, Israel. Su propósito declarado: investigar tecnologías de mejoramiento vegetal y establecer vínculos con el ecosistema de investigación agrícola del país. Rehovot es, desde hace décadas, uno de los nudos científicos más densos del Mediterráneo oriental en materia de biotecnología vegetal.',
    fecha: '4 de junio de 2023',
    ubicacion: 'Rehovot, Israel',
    fuente: "SAKATA Group's Global Brand Website",
  },
  conclusion:
    'Estos hechos son directamente pertinentes para una investigación sobre soberanía genética. Lo que aún no prueban es que NewBreed haya intervenido en el desarrollo de los híbridos de Tagetes erecta que se venden en Xochimilco. La diferencia entre inversión corporativa y desarrollo varietal es exactamente donde el reportaje debe detenerse con honestidad.',
};

export const TABLA_EMPRESAS = {
  titulo: 'Quién controla realmente las seis empresas investigadas',
  intro:
    'Seis empresas. Seis historias. Un mismo recurso biológico mesoamericano. La tabla siguiente resume los orígenes, los propietarios actuales y los vínculos israelíes identificados en registros corporativos, informes financieros y documentos históricos. Lo que aparece en rojo no es acusación: es vínculo documentado.',
  nota:
    'La ausencia de accionistas israelíes identificados no descarta inversiones pequeñas, indirectas o mantenidas mediante fondos y custodios internacionales. En empresas privadas, la distribución completa del capital sencillamente no es pública. Lo que no se ve no necesariamente no existe: simplemente no se puede ver.',
  empresas: [
    {
      empresa: 'PanAmerican Seed',
      origen: 'Estados Unidos, 1946. Pertenece al grupo familiar Ball Horticultural.',
      vinculo: 'No se documentó inversión israelí directa en su estructura de propiedad.',
      vinculoColor: 'gris',
    },
    {
      empresa: 'Ball Horticultural Company',
      origen: 'Estados Unidos, 1905. Empresa privada de la familia Ball.',
      vinculo: 'Sin accionistas israelíes identificados en información pública verificable.',
      vinculoColor: 'gris',
    },
    {
      empresa: 'Sakata Seed Corporation',
      origen: 'Japón, 1913. Cotizada en la Bolsa de Tokio.',
      vinculo: 'Invierte en Israel: 46 % de NewBreed Ltd. y oficina propia en Rehovot.',
      vinculoColor: 'rojo',
    },
    {
      empresa: 'W. Atlee Burpee Company',
      origen: 'Estados Unidos, 1876. Desde septiembre de 2026 pertenece a Central Garden & Pet.',
      vinculo: 'No se acreditó control israelí en su nueva matriz.',
      vinculoColor: 'gris',
    },
    {
      empresa: 'Goldsmith Seeds / Syngenta Flowers',
      origen: 'Goldsmith, fundada en EE. UU., fue adquirida por Syngenta en 2008. El grupo responde a una estructura controlada desde China.',
      vinculo: 'Vínculo corporativo documentado: Syngenta comparte grupo con ADAMA, de origen israelí.',
      vinculoColor: 'rojo',
    },
    {
      empresa: 'Kemin Industries',
      origen: 'Estados Unidos, 1961. Empresa privada de la familia Nelson.',
      vinculo: 'No se identificó inversión accionaria israelí confirmada.',
      vinculoColor: 'gris',
    },
  ],
  fuente: 'Ball Horticultural, Sakata Seed, Central Garden & Pet, Syngenta, Kemin y documentación financiera de las respectivas compañías.',
};

export const EXPEDIENTES = [
  {
    id: 'A',
    empresa: 'Sakata Seed',
    titulo: 'Sakata Seed: el hilo financiero más directo hacia Israel',
    subtitulo: 'Sakata Seed Corporation · Japón',
    descripcion:
      'Takeo Sakata fundó el negocio en Yokohama en 1913. Más de un siglo después, la compañía opera programas de selección vegetal, estaciones de investigación y una red internacional de producción y comercialización de semillas. Llegó a Estados Unidos en 1977 y constituyó su filial mexicana en 1993. Hoy comercializa la serie COCO Marigold de cempasúchil, orientada a flor de corte. Es, posiblemente, la empresa más documentada de esta investigación.',
    hechos: [
      {
        titulo: 'La participación en NewBreed Ltd.',
        detalle:
          'En su informe de 2023, Sakata declaró una participación del 19 % en NewBreed, empresa israelí. Los informes de 2024 y 2026 muestran un 46 %. Entre los dos ejercicios, la participación aumentó 27 puntos porcentuales. Es un salto considerable en muy poco tiempo. Las condiciones económicas exactas de la operación no están disponibles en los documentos públicos consultados.',
        fuente: 'FinancialFilings',
      },
      {
        titulo: 'La oficina de Rehovot',
        detalle:
          'En junio de 2023, Sakata abrió una oficina en Rehovot. El propósito declarado fue acceder a información tecnológica y construir relaciones con empresas, universidades y centros de investigación agrícola. Rehovot alberga al Instituto Volcani, uno de los referentes mundiales en investigación agrícola. La presencia allí no es anecdótica: es estratégica.',
        fuente: "SAKATA Group's Global Brand Website",
      },
      {
        titulo: 'Quién posee a Sakata',
        detalle:
          'La relación oficial de principales accionistas al 31 de mayo de 2026 sitúa a TM Kosan Co., Ltd. en primer lugar con el 15.60 %, seguida por fondos fiduciarios y bancos japoneses. Ninguna entidad israelí figura entre los diez mayores accionistas declarados. La dirección del dinero, en este caso, va de Japón hacia Israel, no al revés.',
        fuente: 'SAKATA SEED CORPORATION Corporate Website',
      },
    ],
    conclusion:
      'Sakata invierte directamente en Israel y mantiene presencia investigativa allí. No hay evidencia de que Sakata esté controlada por inversionistas israelíes. Es la empresa con el vínculo financiero más directo y, al mismo tiempo, la que mejor ilustra por qué ese vínculo no se debe simplificar.',
  },
  {
    id: 'B',
    empresa: 'Goldsmith Seeds / Syngenta',
    titulo: 'Goldsmith Seeds y Syngenta: una cadena que enlaza Estados Unidos, China e Israel',
    subtitulo: 'Goldsmith Seeds → Syngenta Flowers → Syngenta Group',
    descripcion:
      'Glenn Goldsmith construyó en Estados Unidos una empresa de mejoramiento ornamental que dejó huella en variedades compactas como las series Inca y Aztec de marigold. La historia de Goldsmith, sin embargo, cambió de rumbo en 2008.',
    adquisicion: {
      detalle:
        'En octubre de 2008, Syngenta anunció la adquisición de Goldsmith por 74 millones de dólares sobre una base libre de deuda y efectivo. La operación se completó en noviembre de ese año. Goldsmith dejó de ser Goldsmith: pasó a ser Syngenta Flowers.',
      fuente: 'Greenhouse Product News',
    },
    estructura: 'Entre 2017 y 2020 se consolidó la actual estructura de Syngenta Group, controlada por compañías estatales chinas a través de Sinochem Holdings.',
    adama: {
      detalle:
        'Dentro del mismo conglomerado opera ADAMA, fabricante de productos de protección agrícola con raíces en dos compañías fundadas en Israel: Agan, en 1945, y Makhteshim, en 1952. ADAMA pasó a formar parte del grupo Syngenta en 2020. Así, en un mismo grupo conviven la genética ornamental que alguna vez fue Goldsmith y los agroquímicos que alguna vez fueron israelíes.',
      fuente: 'adama.com',
    },
    informeAdama:
      'El informe financiero semestral de ADAMA de 2026 identifica a Syngenta Group como titular del 78.47 % de sus acciones y a Sinochem Holdings como controlador último. La cadena corporativa, por tanto, es verificable y documentada.',
    cadenaCorporativa: [
      { nombre: 'Sinochem Holdings', pais: 'China', rol: 'Control corporativo último' },
      { nombre: 'Syngenta Group', pais: 'Multinacional', rol: 'Grupo de semillas y agroquímicos' },
      { nombre: 'Syngenta Flowers', pais: 'Adquirió Goldsmith Seeds', rol: 'Genética ornamental' },
      { nombre: 'ADAMA', pais: 'Origen israelí', rol: 'Protección de cultivos' },
    ],
    conclusion:
      'Es una relación dentro de un mismo grupo económico, no una demostración de propiedad israelí sobre las semillas de Goldsmith. Lo que sí documenta es cómo un conglomerado internacional integra en una sola estructura negocios de genética ornamental y agroquímicos. Que los productos de ADAMA hayan formado parte de los kits entregados en Xochimilco, o que ADAMA intervenga en los híbridos de cempasúchil producidos por Goldsmith, son preguntas que esta investigación no puede responder con los datos disponibles.',
  },
  {
    id: 'C',
    empresa: 'PanAmerican Seed / Ball',
    titulo: 'PanAmerican Seed y Ball Horticultural: el capital familiar que no se ve',
    subtitulo: 'PanAmerican Seed · Ball Horticultural',
    descripcion:
      'PanAmerican Seed nació en Colorado en 1946. Tras años de colaboración, se integró al negocio de Ball en 1962. Desde entonces, su historia y la de Ball Horticultural son difíciles de separar.',
    ballInfo:
      'Ball Horticultural fue fundada por George J. Ball en 1905 y sigue siendo una empresa privada controlada por la familia Ball. Su actual presidenta y directora ejecutiva es Anna Caroline Ball. Empresa privada significa, en la práctica, que la distribución de su capital no está disponible para el público.',
    relevancia:
      'La importancia para Xochimilco es concreta: PanAmerican Seed comercializa variedades de Tagetes erecta como Marvel II Orange, utilizadas para producir flores ornamentales uniformes. La maceta que un consumidor compra en Día de Muertos puede llevar, sin saberlo, genética desarrollada bajo el techo de esta familia.',
    conclusion:
      'La documentación corporativa disponible identifica a PanAmerican como empresa del grupo Ball. No se encontraron inversionistas israelíes con participación accionaria directa verificable. Por tratarse de un negocio privado, sus estados financieros completos y su libro de accionistas no son públicos. La transparencia aquí tiene un límite estructural, no editorial.',
    advertencia:
      'Hay que evitar una confusión frecuente: Ball Horticultural no es Ball Corporation, la empresa cotizada relacionada con envases y tecnologías industriales. Los accionistas de esta última no deben atribuirse a la compañía semillera. Confundirlas es un error que circula en redes y debe corregirse.',
  },
  {
    id: 'D',
    empresa: 'Burpee / Central Garden & Pet',
    titulo: 'Burpee: la adquisición de 2026 que cambia el rumbo',
    subtitulo: 'W. Atlee Burpee Company · Central Garden & Pet',
    descripcion:
      'Fundada en Filadelfia en 1876, Burpee tuvo un papel protagónico en la selección y comercialización de flores ornamentales durante el siglo XX, incluido el marigold. Su historia de propiedad es la más movediza de las seis empresas investigadas.',
    historia:
      'El Smithsonian documenta que Burpee fue vendida a General Foods en 1970 y adquirida por George Ball en 1991. En septiembre de 2026, su propiedad volvió a cambiar de manos.',
    adquisicion: {
      detalle:
        'Central Garden & Pet adquirió Burpee el 30 de septiembre de 2026, hecho anunciado oficialmente el 19 de octubre. El precio de adquisición no fue divulgado en el comunicado. En el universo de las semillas ornamentales, una adquisición de esta magnitud es un terremoto silencioso.',
      fecha: '30 de septiembre de 2026',
      fuente: 'Central Garden & Pet Company',
    },
    matriz:
      'Central Garden & Pet cotiza en Nasdaq bajo los símbolos CENT y CENTA. Es una empresa pública, lo que significa que sus accionistas son conocidos.',
    accionariado:
      'Los documentos presentados ante la SEC indican que, al 15 de diciembre de 2025, el fundador William E. Brown poseía aproximadamente el 56.3 % del poder de voto, pese a representar una proporción menor de las acciones económicas. Esta diferencia se debe a la estructura de distintas clases de acciones. Es un mecanismo legal, pero concentra el control en una sola persona.',
    cadenaCorporativa: [
      { nombre: 'Central Garden & Pet', pais: 'Estados Unidos', rol: 'Empresa pública; control de voto en William E. Brown' },
      { nombre: 'W. Atlee Burpee Company', pais: 'Adquirida el 30 de septiembre de 2026', rol: 'Subsidiaria' },
    ],
    conclusion:
      'No se identificó evidencia de control israelí en esta adquisición. La información accionaria corresponde a la declaración de 2025 y podría variar posteriormente. Lo que sí es evidente es que la propiedad de Burpee acaba de cambiar y que el nuevo dueño tiene un perfil muy distinto al anterior.',
  },
  {
    id: 'E',
    empresa: 'Kemin Industries',
    titulo: 'Kemin Industries: cuando el cempasúchil deja de ser flor y se vuelve molécula',
    subtitulo: 'Kemin Industries · Estados Unidos',
    descripcion:
      'Kemin fue fundada en Iowa en 1961 por R. W. Nelson y Mary Nelson. Según su propia historia corporativa, sigue siendo una empresa privada familiar dirigida por generaciones posteriores de los Nelson. Pero su interés en el cempasúchil es radicalmente distinto al del resto de las empresas de esta investigación.',
    interes:
      'Kemin no vende cempasúchil para Día de Muertos. Su negocio utiliza Tagetes erecta como materia prima para la extracción de carotenoides, especialmente luteína y zeaxantina. La flor sagrada se convierte, dentro de sus laboratorios, en un ingrediente para la industria de suplementos y piensos. Es la misma planta vista desde un ángulo completamente diferente.',
    patente: {
      numero: 'US9867341B2',
      titulo: 'Marigold inbred line KI4537',
      concesion: '16 de enero de 2018',
      titular: 'Kemin Industries, Inc.',
      objeto: 'Línea vegetal de Tagetes erecta con alto contenido de luteína',
      detalle:
        'La patente describe una línea de cempasúchil con niveles elevados de luteína obtenida mediante un programa de mutagénesis química y selección. Registra cinco inventores: Brindha Narasimhamoorthy, Justin Cox, Liuqing Zhao, Xin Liu y John A. Greaves. No es una patente sobre la flor de Muertos: es una patente sobre una molécula extraída de ella.',
      fuente: 'Justia Patents Search',
    },
    cesion:
      'El historial de cesiones registra en 2021 una garantía sobre derechos de patente a favor de Bank of America como agente administrativo. Una garantía financiera no equivale a propiedad de la variedad, pero muestra cómo la propiedad intelectual vegetal puede utilizarse como activo en operaciones financieras. La genética del cempasúchil, en este sentido, es también un instrumento financiero.',
    conclusion:
      'No se encontraron registros suficientes para atribuir propiedad accionaria de Kemin a capital israelí. Las relaciones entre Kemin, sus acreedores y sus titulares de derechos deben investigarse por separado de las inversiones de Israel. Lo que sí queda claro es que el cempasúchil mexicano tiene usos industriales que trascienden la tradición y la festividad.',
  },
];

export const DANZIGER = {
  titulo: 'El séptimo nombre: Danziger, desde Israel',
  intro:
    'No formaba parte de las seis empresas originales. Pero al seguir el rastro de la genética ornamental, apareció una compañía israelí que no se puede ignorar.',
  descripcion:
    'Danziger fue fundada en 1953 por Ernest y Zehava Danziger. Sigue siendo un negocio familiar dedicado a investigación, fitomejoramiento, propagación y comercialización de plantas ornamentales. Más de siete décadas de trabajo sobre flores.',
  alcance:
    'Según la empresa, maneja más de 600 variedades selectas y tiene instalaciones productivas en Israel, Guatemala, Kenia y Colombia. Trabaja con universidades y centros de investigación, entre ellos la Universidad Hebrea de Jerusalén y el Volcani Center. Su huella global es real.',
  propiedades:
    'La compañía declara cientos de variedades protegidas mediante derechos de obtentor y patentes en diferentes países. No es una empresa pequeña ni un actor marginal.',
  relacionSyngenta: {
    titulo: 'El vínculo con Syngenta',
    detalle:
      'En 2018, Danziger y Syngenta Flowers anunciaron la iniciativa comercial ThinkPlants, destinada a distribuir y promocionar conjuntamente variedades ornamentales perennes en Norteamérica. La colaboración continúa apareciendo en la información comercial de ThinkPlants, donde ambas compañías figuran como participantes. Una empresa israelí y un conglomerado controlado desde China, trabajando juntas en el mercado norteamericano.',
  },
  conclusion:
    'Esta relación documenta cooperación entre una empresa israelí y un grupo internacional que también es propietario del negocio adquirido a Goldsmith. No se encontró evidencia de que Danziger haya intervenido en la obtención de las variedades mexicanas de cempasúchil estudiadas en el Observatorio. Se incorpora como contexto de la industria genética, no como titular demostrado de esas variedades. La distinción es ética y también metodológica.',
};

export const CIRCUITOS_INVERSION = {
  titulo: 'Dos circuitos de capital, dos historias distintas',
  circuitos: [
    {
      id: 1,
      nombre: 'Japón – Israel',
      pasos: [
        { entidad: 'Sakata Seed Corporation', detalle: 'Empresa japonesa que desarrolla y comercializa semillas ornamentales' },
        { entidad: '46 % de derechos de voto', detalle: 'Participación declarada en informes financieros de Sakata' },
        { entidad: 'NewBreed Ltd. · Israel', detalle: 'Empresa israelí receptora de la inversión japonesa' },
      ],
    },
    {
      id: 2,
      nombre: 'Estados Unidos – China – Israel',
      pasos: [
        { entidad: 'Goldsmith Seeds · Estados Unidos', detalle: 'Adquirida por Syngenta en 2008 por US$74 millones' },
        { entidad: 'Syngenta Group · Control último chino', detalle: 'Integra negocios de semillas y protección agrícola' },
        { entidad: 'ADAMA · Origen israelí', detalle: 'Empresa del mismo grupo, dedicada a productos fitosanitarios' },
      ],
    },
  ],
  conclusion:
    'Dos circuitos. Dos mecanismos diferentes. En el primero, una empresa japonesa invierte en una compañía israelí. En el segundo, una empresa de origen israelí integra un conglomerado controlado desde China. No existe evidencia suficiente para afirmar que las seis compañías estén bajo un propietario israelí común, que exista un fondo israelí que las controle conjuntamente o que los ingresos procedentes de la venta del cempasúchil mexicano fluyan necesariamente hacia Israel. Quien sostenga lo contrario debe presentar la documentación.',
};

export const BENEFICIO_ECONOMICO = {
  titulo: '¿Quién se queda con el dinero del cempasúchil mexicano?',
  intro:
    'Esta pregunta es más amplia que la nacionalidad de los inversionistas. Y es, posiblemente, la más importante de toda la investigación.',
  parrafos: [
    'En la cadena internacional se generan ingresos en cada eslabón: investigación genética, comercialización de semillas, distribución, producción agrícola y venta final de flores. El valor que se crea no se distribuye necesariamente en proporción al trabajo o al patrimonio biológico que intervienen en cada etapa. Quien desarrolla la variedad y conserva las líneas parentales suele capturar más valor que quien la siembra.',
    'La dependencia de híbridos F1 puede crear ventajas competitivas estructurales para las compañías que conservan las líneas parentales: aun cuando una semilla pueda reproducirse biológicamente, su descendencia puede no mantener la uniformidad comercial que exige el mercado. El agricultor puede sembrar, pero el sistema lo empuja a recomprar.',
    'Pero de ello no se desprende automáticamente que el productor carezca de derechos legales, que toda semilla esté patentada o que los ingresos de la empresa constituyan beneficios derivados de apropiación ilícita. La sospecha no es prueba. La estructura del mercado sí lo es.',
  ],
  xochimilco:
    'En Xochimilco, la reconstrucción pendiente es clara: seguir una maceta Marvel y una variedad de flor de corte COCO desde la semilla hasta el consumidor final. Identificar el precio de compra de la semilla, la empresa proveedora, el intermediario mexicano, las regalías de obtentor cuando existan y el precio final recibido por el agricultor. Esa cadena, trazada con documentos, es la que faltaba.',
  limitacion:
    'Con los datos actuales no es posible calcular cuánto dinero del precio de $13-15 por maceta regresa al extranjero. Hacerlo exige facturas de semillas, costos agrícolas y contratos comerciales. Es una limitación honesta, no una excusa.',
};

export const QUEDA_INVESTIGAR = {
  titulo: 'Lo que falta: del capital a la genética',
  parrafos: [
    'Los registros accionarios responden quién controla las empresas. Para determinar la procedencia del patrimonio genético del cempasúchil hace falta otro conjunto de pruebas, centrado en las variedades, no en los balances.',
    'Los expedientes decisivos serían los registros de obtentor y patentes de Tagetes erecta, los materiales parentales declarados, los países y fechas de recolección del germoplasma, los acuerdos de transferencia de material genético y, cuando procedan legalmente, los acuerdos de acceso y participación en beneficios. Es decir: no basta con saber quién es dueño de la empresa; hay que saber de dónde salió la planta.',
    'También es necesario identificar cuáles de esas variedades se venden realmente en Xochimilco. Una empresa puede desarrollar cientos de plantas sin tener necesariamente derechos sobre el cempasúchil que utiliza un productor determinado. El catálogo corporativo y el catálogo real del chinampero no son el mismo documento.',
  ],
  financiero:
    'Para completar el análisis financiero habría que solicitar a Sakata información adicional sobre NewBreed y sus proyectos específicos, consultar el registro israelí de sociedades y revisar los documentos mercantiles y accionarios de las compañías privadas estadounidenses. En el caso de Burpee, la información relevante debe actualizarse tras la adquisición de septiembre de 2026. El reportaje no termina aquí: sepa dónde puede continuar.',
};

export const CONCLUSION_INVESTIGACION = {
  titulo: 'Lo que esta investigación documenta y lo que no',
  parrafos: [
    'La estructura económica de las compañías relacionadas con el mejoramiento y comercialización del cempasúchil describe una red de empresas estadounidenses, japonesas, chinas e israelíes vinculadas mediante adquisiciones, inversiones accionarias, investigación tecnológica y acuerdos de comercialización. No es un secreto: es la cartografía del capital sobre un recurso biológico mesoamericano.',
    'Entre los hallazgos verificables destaca la participación del 46 % de Sakata Seed Corporation en la empresa israelí NewBreed Ltd., así como el establecimiento de una oficina de investigación de Sakata en Israel desde 2023. Ambos hechos están documentados en fuentes corporativas oficiales.',
    'También se documenta que Goldsmith Seeds pasó a formar parte de Syngenta en 2008 y que este conglomerado integra a ADAMA, empresa de agroquímicos de origen israelí cuyo control corporativo último corresponde a Sinochem Holdings, de China. La cadena es real y verificable.',
    'No se identificó evidencia pública suficiente para demostrar que la totalidad de las compañías investigadas esté controlada por inversionistas israelíes ni que exista una relación financiera común entre todas ellas. Quien afirme lo contrario debe presentar los documentos.',
    'Estos vínculos empresariales permiten estudiar la internacionalización del conocimiento genético y la concentración de derechos comerciales sobre variedades vegetales. No constituyen, por sí mismos, evidencia de biopiratería. La diferencia entre vínculo y delito es donde el rigor editorial importa.',
    'Para la soberanía genética mexicana, el problema central es esclarecer de dónde procede el germoplasma utilizado, qué derechos industriales se han concedido, quién obtiene los beneficios del mejoramiento y qué oportunidades mantienen las comunidades agrícolas para conservar, reproducir y desarrollar sus propias variedades. Esas son las preguntas que importan.',
  ],
  hallazgoClave:
    'El hallazgo que merece más atención es la participación financiera de Sakata en NewBreed y la cooperación de Syngenta Flowers con Danziger. Ambos abren líneas de investigación concretas en la industria semillera y ornamental. No son conclusiones: son pistas.',
};

export const INGRESOS_EMPRESAS = {
  titulo: 'Los millones detrás de la flor',
  intro:
    'Las cifras siguientes corresponden a ingresos o ventas anuales globales de empresas y grupos que participan en la industria semillera, ornamental o de ingredientes vegetales. No equivalen a ganancias netas ni representan exclusivamente ventas de cempasúchil. El cempasúchil es una fracción, a veces minúscula, de un negocio mucho mayor.',
  empresas: [
    { nombre: 'Syngenta Group', ingresos: 'US$28,400 millones', periodo: '2025; todos sus negocios consolidados' },
    { nombre: 'Syngenta Seeds', ingresos: 'US$4,800 millones', periodo: '2025; división de semillas, incluida dentro de Syngenta Group' },
    { nombre: 'ADAMA', ingresos: 'US$4,100 millones', periodo: '2025; agroquímicos, incluida dentro de Syngenta Group' },
    { nombre: 'Central Garden & Pet, matriz de Burpee', ingresos: 'US$3,100 millones', periodo: 'Ejercicio fiscal 2025; antes de adquirir Burpee' },
    { nombre: 'Kemin Industries', ingresos: 'Más de US$1,000 millones', periodo: 'Cifra corporativa declarada en 2024; no es un resultado auditado de 2026' },
    { nombre: 'Sakata Seed Corporation', ingresos: 'Aprox. US$665 millones', periodo: 'Ejercicio terminado en mayo de 2026; conversión de ¥104,280 millones' },
    { nombre: 'AVT Natural Products', ingresos: 'Aprox. US$72 millones', periodo: 'Ejercicio terminado en marzo de 2026; conversión de ₹683.77 crores' },
    { nombre: 'Ball Horticultural / PanAmerican Seed', ingresos: 'No disponible públicamente', periodo: 'Empresa privada estadounidense' },
    { nombre: 'Goldsmith Seeds / Syngenta Flowers', ingresos: 'No desglosado', periodo: 'Su actividad forma parte del negocio de Syngenta' },
    { nombre: 'Burpee, individualmente', ingresos: 'No desglosado', periodo: 'Adquirida por Central Garden & Pet en septiembre de 2026' },
    { nombre: 'Danziger, Israel', ingresos: 'No disponible públicamente', periodo: 'Empresa privada de mejoramiento ornamental' },
  ],
};

export const RENTABILIDAD = {
  titulo: '¿Cuánto ganan realmente?',
  intro:
    'Ingresos no es lo mismo que ganancia. Para evitar la confusión más común, estos son los resultados de rentabilidad que sí se encuentran disponibles:',
  datos: [
    { empresa: 'Syngenta Group', resultado: 'EBITDA de US$4,400 millones', nota: '2025. El EBITDA no es ganancia neta.' },
    { empresa: 'Central Garden & Pet', resultado: 'Utilidad neta de aprox. US$163 millones', nota: 'Ejercicio fiscal 2025.' },
    { empresa: 'Sakata Seed', resultado: 'Utilidad neta de aprox. US$78 millones', nota: 'Ejercicio terminado en mayo de 2026.' },
    { empresa: 'AVT Natural Products', resultado: 'Utilidad después de impuestos aprox. US$5.7 millones', nota: 'Ejercicio 2025-2026.' },
  ],
  notaConversion:
    'Las conversiones de yenes y rupias a dólares son aproximadas, con tipos de cambio de referencia del 23 de octubre de 2026: ¥156.855 y ₹94.9455 por dólar. No son las tasas contables históricas utilizadas por las empresas. La precisión aquí es honesta, no contable.',
};

export const NOTA_FINAL =
  'Reportaje documental elaborado en octubre de 2026. Distingue hechos históricos y jurídicos verificables, datos financieros empresariales e interrogantes de investigación. No atribuye delitos de biopiratería a personas o empresas sin documentación que permita demostrar sus elementos legales. La ética editorial exige lo mismo que la justicia: presunción de inocencia y carga de la prueba.';