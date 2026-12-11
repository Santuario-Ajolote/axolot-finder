// Contenido Día de Muertos — Caja de Luz × Santuario Ajolote · Xochimilco

export const DD_IMAGES = {
  catrinaCanal: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/43849a157_Xochimilco-20.jpg',
  catrinaTrajinera: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/464837ee9_Xochimilco-6.jpg',
  canalSabinos: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/165dbce81_canaldelossabinos.jpeg',
  cempasuchil: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/6b6a80e62_images6.jpg',
  catrinaInvita: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/ddcffa53e_Xochimilco-4.jpg',
  catrinaArco: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/7dce56e10_Xochimilco-2.jpg',
  catrinaTitulo: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/66a7da92f_generated_image.png',
  catrinaAlas: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/348d6bc31_imagen.jpeg',
  catrinaEnTrajinera: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/cc03ef8da_catrinaentrajinera.JPG',
  catrinaAlasMonarca: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/86b9e2f47_imagen.jpeg',
  cempasuchilCielo: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/ef17693a8_images6.jpg',
  logoGuardian: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/1a88ad708_lopngbalnco.png',
};

export const DD_WHATSAPP =
  'https://api.whatsapp.com/send/?phone=5215555031691&text=%C2%A1Hola%21+Quiero+reservar+un+tour+de+D%C3%ADa+de+Muertos+en+Xochimilco&type=phone_number&app_absent=0';

export const DD_TOURS = [
  {
    id: 'tour-leyendas',
    dia: 'SÁBADOS',
    icono: '💀',
    nombre: 'Tour de Leyendas: La Catrina en Xochimilco',
    tagline: 'Una tarde entre leyendas, tradición y misterio.',
    desc: 'La tradición del Día de Muertos se vive de una manera especial en Xochimilco. Acompáñanos en un recorrido en trajinera para escuchar historias y leyendas de la región de la mano de nuestra invitada especial: La Catrina.',
    incluye: ['Leyendas para toda la familia', 'Recorrido colectivo', 'Trajinera tradicional', 'Experiencia cultural y de tradición oral'],
    duracion: '3 horas',
    precio: '$380 MXN por persona',
    horarios: ['10:00 AM', '5:00 PM'],
    punto_encuentro: 'Embarcadero Fernando Celada, Xochimilco',
    privado_precio: '$6,000 MXN',
    privado_detalle: 'por grupo de hasta 18 personas',
    privado_extra: 'Pregunta por nuestros recorridos privados de tarde-noche, con opción de incorporar leyendas de terror para adultos.',
    fechas: ['Sábado 24 de octubre', 'Sábado 31 de octubre 💀', 'Domingo 1 de noviembre 🌼💀', 'Sábado 7 de noviembre', 'Sábado 14 de noviembre', 'Sábado 21 de noviembre'],
    image: DD_IMAGES.catrinaArco,
    color: 'from-purple-700 via-violet-700 to-indigo-800',
  },
  {
    id: 'leyendas-cempasuchil',
    dia: 'DOMINGOS',
    icono: '🌼',
    nombre: 'Leyendas + Campos de Cempasúchil',
    tagline: 'Una experiencia de Día de Muertos entre flores, chinampas y leyendas',
    desc: 'A partir del último fin de semana de octubre y durante los domingos de noviembre, vive una experiencia especial en una de las tradiciones más representativas de Xochimilco. Navegaremos por los canales y conoceremos las historias y leyendas de Día de Muertos, para después visitar los campos de cempasúchil de la chinampa Ejecatl.',
    incluye: ['Campos de cempasúchil', 'Tradición de Día de Muertos', 'Leyendas de Xochimilco', 'Recorrido en trajinera', 'Agricultura chinampera', 'Conservación del ajolote'],
    duracion: '4 horas',
    precio: '$650 MXN por persona',
    horarios: ['10:00 AM', '5:00 PM'],
    punto_encuentro: 'Cuemanco, Xochimilco',
    privado_precio: '$8,900 MXN',
    privado_detalle: 'tour privado',
    fechas: ['Domingo 25 de octubre', 'Sábado 31 de octubre 💀', 'Domingo 1 de noviembre 🌼💀', 'Domingo 8 de noviembre', 'Domingo 15 de noviembre', 'Domingo 22 de noviembre'],
    image: DD_IMAGES.cempasuchil,
    color: 'from-amber-400 via-orange-500 to-rose-600',
  },
];