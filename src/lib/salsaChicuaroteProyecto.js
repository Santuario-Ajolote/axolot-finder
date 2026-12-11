// Proyecto de Rescate del Chile Chicuarote 2027 — contenido completo
const BASE = 'https://media.base44.com/images/public/6a0001949163ade945a0c48b';

export const SALSA_IMAGES = {
  principal: `${BASE}/da77305ca_4bd38334-1698-4c42-aeb2-ff4afbc2da3d.png`,
  grupo: `${BASE}/89be4b1a6_826d376f-bc7e-4cd4-b177-eaa41a7a7cb1.png`,
  cajas: `${BASE}/9ef512f81_a5063b33-4e07-4d08-a80b-2830fc59f82e.png`,
  cajaBotella: `${BASE}/b39e356d9_b7ff16eb-41b3-461b-8c6b-ce22517e9519.png`,
};

export const SALSA_PRODUCTO = {
  nombre: 'Salsa Botanera de Chile Chicuarote',
  volumen: '150 ml',
  piezasCaja: 24,
  precioCajaPieza: 85,
  totalCaja: 2040,
  precioPieza: 150,
  whatsapp: '5215555031691',
};

export const SALSA_PUNTOS_VENTA = [
  {
    nombre: 'DALIA Mercado Cultural',
    zona: 'Xochimilco',
    direccion: 'Jardín Morelos 5, Barrio El Rosario, Centro de Xochimilco, CDMX.',
    instagram: 'https://www.instagram.com/daliaxochimilco/',
    instagramLabel: '@daliaxochimilco',
    maps: 'https://www.google.com/maps/place/?q=place_id:ChIJ9xsO4EcBzoURB-A0hfdS6Zs',
    embed:
      'https://maps.google.com/maps?q=Jard%C3%ADn%20Morelos%205%2C%20Barrio%20El%20Rosario%2C%20Xochimilco%2C%20CDMX&z=16&output=embed',
  },
  {
    nombre: 'La Caja de Luz — Laboratorio de Ideas',
    zona: 'Coyoacán',
    direccion: 'Aurora 81, Barrio de Santa Catarina, Coyoacán, CDMX.',
    instagram: 'https://www.instagram.com/la_caja_de_luz/',
    instagramLabel: '@la_caja_de_luz',
    maps: 'https://www.google.com/maps/search/?api=1&query=La+Caja+de+Luz+Aurora+81+Coyoacan',
    embed:
      'https://maps.google.com/maps?q=Aurora%2081%2C%20Barrio%20de%20Santa%20Catarina%2C%20Coyoac%C3%A1n%2C%20CDMX&z=16&output=embed',
  },
];

export const SALSA_HERO = {
  badge: 'Proyecto de Rescate del Chile Chicuarote 2027',
  title: 'Compra una botella. Salva al ajolote.',
  subtitle: 'Salsa artesanal de chile chicuarote de San Gregorio Atlapulco: 800 botellas para seguir sembrando las chinampas y mantener limpia el agua del humedal.',
  credit: 'Santuario Ajolote · CIMA A.C. · Tradición Chinampa · Tres años de trabajo con el maestro chinampero Agustín Galicia y su familia.',
};

export const SALSA_INTRO = [
  'No estamos vendiendo una salsa. Estamos construyendo una economía circular para salvar el humedal.',
  'En San Gregorio Atlapulco, Xochimilco, llevamos tres años trabajando para rescatar uno de los cultivos más representativos de nuestro patrimonio agrícola: el chile chicuarote.',
  'Durante este tiempo hemos aprendido algo fundamental: para salvar una semilla no basta con conservarla. Tenemos que lograr que vuelva a sembrarse, que produzca alimentos, que represente un ingreso digno para los agricultores y que su cultivo contribuya a recuperar el ecosistema del que forma parte.',
  'Así nació nuestro Proyecto de Rescate del Chile Chicuarote, una iniciativa impulsada por Santuario Ajolote y CIMA A.C., en colaboración con el maestro chinampero Agustín Galicia, agricultor de quinta generación, y su familia.',
  'Hoy presentamos el resultado de tres años de trabajo, aprendizaje e inversión social: una edición limitada de 800 botellas de salsa artesanal de chile chicuarote, elaborada con la cosecha de 2026, cuya venta contribuirá a financiar la temporada agrícola de 2027 y el mantenimiento de la red de biofiltros que abastece de agua de mejor calidad a las chinampas.',
  'No buscamos construir un negocio lucrativo. Queremos demostrar que la sociedad civil puede impulsar una economía social capaz de conservar semillas, generar trabajo, recuperar agua y proteger el hábitat del ajolote mexicano.',
];

export const SALSA_SECTIONS = [
  {
    num: 'I',
    title: 'Una salsa artesanal elaborada por una maestra de la cocina lacustre',
    blocks: [
      { t: 'maestra' },
      { t: 'p', text: 'La elaboración artesanal estuvo a cargo de la maestra cocinera lacustre Josefina Hernández, presidenta de la cooperativa Huerto Hurbano, quien aporta su experiencia gastronómica y su conocimiento de la cocina vinculada al territorio.' },
      { t: 'ficha' },
      { t: 'p', text: 'La salsa está diseñada para acompañar antojitos mexicanos, quesadillas, tacos, botanas, pescados y otros alimentos en los que se busque resaltar el sabor del chile. Su formulación utiliza únicamente cuatro ingredientes, sin necesidad de añadir conservadores artificiales.' },
      { t: 'p', text: 'El proyecto establece un periodo recomendado de consumo de nueve meses y reporta experiencias de conservación superiores a doce meses. La vida útil que se declare comercialmente debe respaldarse con los registros del proceso, controles microbiológicos y estudios de estabilidad correspondientes.' },
      { t: 'p', text: 'Esta es también una manera de mostrar que los productos agrícolas tradicionales pueden adquirir valor agregado mediante su transformación responsable, sin perder su identidad gastronómica.' },
    ],
  },
  {
    num: 'II',
    title: 'Tres años de trabajo que hoy comienzan a dar frutos',
    blocks: [
      { t: 'p', text: 'No empezó en una cocina ni con una etiqueta. Empezó en la tierra, entre los canales de San Gregorio Atlapulco, con las familias chinamperas que han conservado la semilla del chile chicuarote durante generaciones.' },
      { t: 'p', text: 'Un programa de rescate, producción agroecológica y multiplicación de semillas, construido durante tres años.' },
      { t: 'historia' },
      { t: 'quote', text: 'Tres años después entra una nueva etapa: sostener el proyecto con su propia cosecha.' },
    ],
  },
  {
    num: 'III',
    title: 'El agua limpia también es parte del rescate del chile chicuarote',
    blocks: [
      { t: 'p', text: 'Aquí se encuentra uno de los aspectos más importantes de nuestro modelo de economía circular.' },
      { t: 'p', text: 'El trabajo del maestro Agustín Galicia no representa solamente la conservación de una semilla. También representa la recuperación del agua en el sistema lacustre de San Gregorio Atlapulco.' },
      { t: 'agua' },
      { t: 'quote', text: 'La producción del chile y el mantenimiento de los biofiltros forman parte de una misma estrategia: mantener activas las chinampas mientras trabajamos para recuperar el agua del humedal.' },
      { t: 'ajolote' },
      { t: 'big', text: 'ESTA SALSA SALVA AL AJOLOTE' },
      { t: 'p', text: 'Porque una parte esencial de salvar al ajolote consiste en conservar el agua y las chinampas donde todavía puede existir.' },
    ],
  },
  {
    num: 'IV',
    title: 'La economía circular completa: de la semilla al agua, y del agua a la vida',
    blocks: [
      { t: 'p', text: 'Después de tres años, hemos conseguido integrar distintas etapas que funcionan como partes de un mismo proyecto.' },
      { t: 'ciclo' },
      { t: 'p', text: 'Este es el corazón de nuestra propuesta. No queremos que el dinero generado por el campo desaparezca del territorio. Queremos que regrese a él en forma de nuevas semillas, trabajo agrícola, mantenimiento de canales, biofiltros y mejores condiciones para el ecosistema.' },
      { t: 'p', text: 'Cuando hablamos de economía circular, hablamos de construir una relación permanente entre producción, comunidad y conservación.' },
    ],
  },
  {
    num: 'V',
    title: 'Nuestra campaña 2026–2027: 800 botellas para seguir sembrando',
    blocks: [
      { t: 'p', text: 'La cosecha de este año nos ha permitido desarrollar una producción limitada de 800 botellas de salsa artesanal. Tenemos una meta sencilla y transparente: vender las 800 botellas a un precio justo.' },
      { t: 'p', text: 'El 100 % de los ingresos por ventas se canaliza al Proyecto de Rescate del Chile Chicuarote y sus componentes productivos y ambientales, sin distribución de utilidades privadas, incluyendo los costos necesarios para su continuidad.' },
      { t: 'destino' },
      { t: 'p', text: 'La campaña busca que el proyecto alcance una mayor capacidad de autofinanciamiento, sin desconocer que la restauración del humedal y la continuidad de la producción agrícola requieren inversiones que pueden superar los ingresos de una sola cosecha.' },
      { t: 'p', text: 'Los ingresos de esta cosecha no representan la recuperación de los más de $450,000 pesos que CIMA A.C. ya ha invertido. Representan algo distinto: la posibilidad de que el propio trabajo de conservación comience a generar recursos para continuar.' },
    ],
  },
  {
    num: 'VI',
    title: 'Un precio justo para una causa colectiva',
    blocks: [
      { t: 'precio' },
      { t: 'p', text: 'No estamos buscando vender una salsa a un precio extraordinario utilizando la conservación como argumento publicitario. Queremos que las personas reciban un producto gastronómico auténtico y que sepan exactamente qué causa están apoyando con su compra.' },
      { t: 'p', text: 'La salsa no es una donación disfrazada. Es el resultado de una actividad productiva real: hubo semillas, tierra, trabajo agrícola, cosecha, transformación alimentaria, envasado y distribución. La diferencia está en el destino de los ingresos: en lugar de buscar la distribución de ganancias privadas, buscamos reinvertirlos en las actividades que hacen posible la producción y la conservación.' },
      { t: 'p', text: 'Es nuestra propuesta de comercio social y precio justo, construida desde las comunidades de Xochimilco.' },
    ],
  },
  {
    num: 'VII',
    title: 'Creemos que la solución está en la sociedad civil',
    blocks: [
      { t: 'p', text: 'Después de tres años de inversión, aprendizajes y resultados, hemos llegado a una conclusión: no podemos esperar que la conservación de nuestros recursos bioculturales dependa exclusivamente de los programas gubernamentales o de las donaciones ocasionales.' },
      { t: 'p', text: 'Necesitamos construir modelos de participación económica en los que las personas puedan involucrarse mediante decisiones sencillas y cotidianas. Por eso hacemos un llamado a la sociedad civil: necesitamos encontrar compradores para nuestras 800 botellas de salsa.' },
      { t: 'meta' },
      { t: 'p', text: 'Una botella puede ser un regalo, un ingrediente especial para la cocina o un pequeño gesto de apoyo a la biodiversidad mexicana. Pero, para nosotros, representa algo mucho más importante: semillas que podrán volver a sembrarse, trabajo para los productores, mantenimiento de la red de biofiltros y la posibilidad de continuar construyendo condiciones ambientales favorables para el ajolote mexicano.' },
      { t: 'quote', text: 'No necesitamos un solo gran comprador que financie todo el proyecto. Necesitamos una comunidad que comprenda que la conservación también puede sostenerse mediante una economía colectiva.' },
    ],
  },
];

export const SALSA_PUNTOS_VENTA_INTRO_EN =
  'We also invite restaurants, cooks, food establishments, neighbourhood shops and cultural spaces to join as solidarity points of sale. We want to grow our distribution network without losing the spirit of the project or its commitment to the social economy.';

export const SALSA_PUNTOS_VENTA_INTRO =
  'También invitamos a restaurantes, cocineras, cocineros, establecimientos gastronómicos, comercios de barrio y espacios culturales a sumarse como puntos de venta solidarios. Queremos ampliar nuestra red de distribución sin perder el sentido del proyecto ni su compromiso con la economía social.';

export const SALSA_FIRMA = {
  proyecto: 'Proyecto de Rescate del Chile Chicuarote',
  org: 'Santuario Ajolote · CIMA A.C.',
  equipo: 'Maestro chinampero Agustín Galicia y familia',
  elaboracion: 'Elaboración artesanal: maestra cocinera lacustre Josefina Hernández, cooperativa Huerto Hurbano',
  lugar: 'San Gregorio Atlapulco, Xochimilco, Ciudad de México',
  links: [
    { label: 'Conoce el proyecto', url: '/proyectos/chile-chicuarote' },
    { label: 'Conoce la Red de Biofiltros', url: '/red-de-biofiltros' },
  ],
};

export const SALSA_CRONICA = [
  {
    id: 'cosecha',
    titulo: 'La cosecha en la chinampa',
    descripcion: 'El chile chicuarote se corta a mano en las chinampas de San Gregorio Atlapulco, entre canales y ahuejotes.',
    poster: SALSA_IMAGES.grupo,
    video: 'https://media.base44.com/videos/public/6a0001949163ade945a0c48b/1b36bbaab_Cosecha_Chicuarote.mp4',
  },
  {
    id: 'envasado',
    titulo: 'El envasado artesanal',
    descripcion: 'La salsa botanera se prepara y envasa en pequeños lotes, con cuatro ingredientes y sin conservadores añadidos.',
    poster: SALSA_IMAGES.principal,
    video: 'https://media.base44.com/videos/public/6a0001949163ade945a0c48b/60f3ea137_Envasado_Salsa.mp4',
  },
  {
    id: 'cajas',
    titulo: 'De la chinampa a tu mesa',
    descripcion: 'Cada caja de 24 piezas reúne la cosecha de 2026 y regresa como inversión a la siembra de 2027.',
    poster: SALSA_IMAGES.cajas,
    video: 'https://media.base44.com/videos/public/6a0001949163ade945a0c48b/be501ebf2_Botellas_y_Cajas.mp4',
  },
];