import ES from '@/lib/entrevistaBastidaEs.json';
import TRAD from '@/lib/entrevistaBastidaI18n.json';

export const SLUG = 'luis-abel-bastida-xochimilco';
export const CANONICAL = `https://axolotfinder.org/entrevistas/${SLUG}`;
export const PUBLISHED = '2026-11-15';

const B = 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/';

export const MEDIA = {
  portrait: {
    url: 'https://base44.app/api/apps/6a0001949163ade945a0c48b/files/mp/public/6a0001949163ade945a0c48b/8c7d4e4c4_luis-abel-bastida-xochimilco.jpg',
    alt: 'Retrato de Luis Abel Bastida frente a un mural de estampa',
    credit: 'Cortesía del entrevistado',
  },
  backdrop: B + '2c11bd2d5_generated_image.png',
  secundaria: {
    url: B + '165dbce81_canaldelossabinos.jpeg',
    alt: 'Canal de los Sabinos, en la zona chinampera de Xochimilco',
    credit: 'Santuario Ajolote · CIMA A.C.',
  },
  galeria: [
    { url: B + '165dbce81_canaldelossabinos.jpeg', alt: 'Canal entre chinampas con ahuejotes', credit: 'Santuario Ajolote · CIMA A.C.' },
    { url: B + 'f488d6416_chinampaychinamperoconsuobramaestrafotoprincipal.jpg', alt: 'Chinampero con su cosecha en la chinampa', credit: 'Santuario Ajolote · CIMA A.C.' },
    { url: B + '14074f73c_chinamparestaurada.jpg', alt: 'Chinampa restaurada con vegetación ribereña', credit: 'Santuario Ajolote · CIMA A.C.' },
    { url: B + '6d18c1b14_Donagutinysuchilera.jpeg', alt: 'Doña Guti en su chinampa de flores', credit: 'Santuario Ajolote · CIMA A.C.' },
    { url: B + '22ab8542f_Xochimilco-1.jpg', alt: 'Paisaje lacustre de Xochimilco visto desde el agua', credit: 'Santuario Ajolote · CIMA A.C.' },
    { url: B + '2c2aa8239_chilerasenbunasaludensuelochinampero.jpeg', alt: 'Chileras en producción sobre suelo chinampero', credit: 'Santuario Ajolote · CIMA A.C.' },
  ],
};

// Figuras entregadas por el entrevistado; las pendientes no se muestran sin archivos.
export const ART_FIGURES = [
  {
    "n": 1,
    "after": 1,
    "caption": "Figura 1. Adrián Frausto, *Disidencias ancestrales*, 2026. Cortesía del artista",
    "images": [
      {
        "url": "https://media.base44.com/images/public/6a0001949163ade945a0c48b/e73ec7a97_foto_10.jpeg",
        "alt": "Montaje de fotografías enmarcadas de Disidencias ancestrales, primera vista"
      },
      {
        "url": "https://media.base44.com/images/public/6a0001949163ade945a0c48b/3745de522_foto11.jpeg",
        "alt": "Montaje de fotografías enmarcadas de Disidencias ancestrales, segunda vista"
      }
    ]
  },
  {
    "n": 2,
    "after": 2,
    "caption": "Figura 2. Laboratorio Lacustre, *Proceso de montaje del Laboratorio Lacustre*, madera de pino y tule, 2023. Cortesía: Rodrigo Ocaña.",
    "images": [
      {
        "url": "https://base44.app/api/apps/6a0001949163ade945a0c48b/files/mp/public/6a0001949163ade945a0c48b/3eb2ecc51_figura3.jpeg",
        "alt": "Proceso de montaje de Laboratorio Lacustre: estructura de madera de pino y paneles de tule, primera vista."
      },
      {
        "url": "https://base44.app/api/apps/6a0001949163ade945a0c48b/files/mp/public/6a0001949163ade945a0c48b/c36b76c38_figura4.jpeg",
        "alt": "Proceso de montaje de Laboratorio Lacustre: estructura de madera de pino y tule, segunda vista."
      }
    ]
  }
];

export const LANGS = [
  { code: 'es', short: 'ES', label: 'Español' },
  { code: 'en', short: 'EN', label: 'English' },
  { code: 'fr', short: 'FR', label: 'Français' },
  { code: 'ru', short: 'RU', label: 'Русский' },
];

export const FECHAS = {
  es: '15 de noviembre de 2026',
  en: 'November 15, 2026',
  fr: '15 novembre 2026',
  ru: '15 ноября 2026',
};

export const UI = {
  es: {
    masthead: 'La Voz del Humedal',
    section: 'Entrevistas',
    kicker: 'Entrevista · Cultura · Territorio',
    docsTitle: 'Documentos y expedientes',
    byline: 'Entrevista: Gerard Ikbal · Jefe de redacción',
    read: 'Leer la entrevista',
    answer: 'Respuesta',
    notaEditorial:
      'Las respuestas se publican íntegras, en el orden en que fueron enviadas y sin correcciones de estilo. Las preguntas se incorporarán a esta página una vez validadas por el entrevistado.',
    toc: 'En este especial',
    share: 'Compartir',
    copy: 'Copiar enlace',
    copied: 'Enlace copiado',
    reading: 'Modo lectura',
    readingOff: 'Salir del modo lectura',
    textSize: 'Tamaño de letra',
    smaller: 'Reducir',
    larger: 'Ampliar',
    photo: 'Fotografía',
    enlarge: 'Ampliar imagen',
    close: 'Cerrar',
    minutes: 'min de lectura',
    back: 'Volver a La Voz del Humedal',
    credits: 'Crédito',
    langLabel: 'Idioma',
    published: 'Publicado',
    secondaryCaption: 'El canal de los Sabinos, en la zona chinampera de Xochimilco. El paisaje que la entrevista discute no es una postal: es infraestructura agrícola viva.',
    originalNote: 'Versión original en español. Las demás lenguas son versiones editoriales.',
    sections: { intro: 'Introducción', entrevista: 'La conversación', contexto: 'Contexto documental', galeria: 'Memoria visual', relacionados: 'Otras investigaciones' },
  },
  en: {
    masthead: 'La Voz del Humedal',
    section: 'Interviews',
    kicker: 'Interview · Culture · Territory',
    docsTitle: 'Documents and case files',
    byline: 'Interview: Gerard Ikbal · Editor-in-chief',
    read: 'Read the interview',
    answer: 'Answer',
    notaEditorial:
      'The answers are published in full, in the order in which they were sent and without stylistic corrections. The questions will be added to this page once validated by the interviewee.',
    toc: 'In this feature',
    share: 'Share',
    copy: 'Copy link',
    copied: 'Link copied',
    reading: 'Reading mode',
    readingOff: 'Exit reading mode',
    textSize: 'Text size',
    smaller: 'Smaller',
    larger: 'Larger',
    photo: 'Photograph',
    enlarge: 'Enlarge image',
    close: 'Close',
    minutes: 'min read',
    back: 'Back to La Voz del Humedal',
    credits: 'Credit',
    langLabel: 'Language',
    published: 'Published',
    secondaryCaption: 'The Canal de los Sabinos, in the chinampa zone of Xochimilco. The landscape this interview discusses is not a postcard: it is living agricultural infrastructure.',
    originalNote: 'Original Spanish version. Other languages are editorial versions.',
    sections: { intro: 'Introduction', entrevista: 'The conversation', contexto: 'Documentary context', galeria: 'Visual memory', relacionados: 'Further reporting' },
  },
  fr: {
    masthead: 'La Voz del Humedal',
    section: 'Entretiens',
    kicker: 'Entretien · Culture · Territoire',
    docsTitle: 'Documents et dossiers',
    byline: 'Entretien : Gerard Ikbal · Rédacteur en chef',
    read: "Lire l'entretien",
    answer: 'Réponse',
    notaEditorial:
      "Les réponses sont publiées dans leur intégralité, dans l'ordre où elles ont été envoyées et sans corrections de style. Les questions seront ajoutées à cette page après validation par la personne interviewée.",
    toc: 'Dans ce dossier',
    share: 'Partager',
    copy: 'Copier le lien',
    copied: 'Lien copié',
    reading: 'Mode lecture',
    readingOff: 'Quitter le mode lecture',
    textSize: 'Taille du texte',
    smaller: 'Réduire',
    larger: 'Agrandir',
    photo: 'Photographie',
    enlarge: "Agrandir l'image",
    close: 'Fermer',
    minutes: 'min de lecture',
    back: 'Retour à La Voz del Humedal',
    credits: 'Crédit',
    langLabel: 'Langue',
    published: 'Publié le',
    secondaryCaption: "Le canal de los Sabinos, dans la zone des chinampas de Xochimilco. Le paysage dont parle cet entretien n'est pas une carte postale : c'est une infrastructure agricole vivante.",
    originalNote: "Version originale en espagnol. Les autres langues sont des versions éditoriales.",
    sections: { intro: 'Introduction', entrevista: "L'entretien", contexto: 'Contexte documentaire', galeria: 'Mémoire visuelle', relacionados: "Autres enquêtes" },
  },
  ru: {
    masthead: 'La Voz del Humedal',
    section: 'Интервью',
    kicker: 'Интервью · Культура · Территория',
    docsTitle: 'Документы и материалы дела',
    byline: 'Интервью: Херард Икбаль · главный редактор',
    read: 'Читать интервью',
    answer: 'Ответ',
    notaEditorial:
      'Ответы публикуются полностью, в том порядке, в котором они были присланы, без стилистической правки. Вопросы будут добавлены на эту страницу после подтверждения interviewee.',
    toc: 'В этом материале',
    share: 'Поделиться',
    copy: 'Скопировать ссылку',
    copied: 'Ссылка скопирована',
    reading: 'Режим чтения',
    readingOff: 'Выйти из режима чтения',
    textSize: 'Размер текста',
    smaller: 'Меньше',
    larger: 'Больше',
    photo: 'Фотография',
    enlarge: 'Увеличить изображение',
    close: 'Закрыть',
    minutes: 'мин чтения',
    back: 'Вернуться в La Voz del Humedal',
    credits: 'Автор снимка',
    langLabel: 'Язык',
    published: 'Опубликовано',
    secondaryCaption: 'Канал-де-лос-Сабинос в чинaмповой зоне Сочимилько. Пейзаж, о котором идёт речь в интервью, не открытка, а живая сельскохозяйственная инфраструктура.',
    originalNote: 'Оригинальная версия на испанском. Остальные языки — редакционные версии.',
    sections: { intro: 'Введение', entrevista: 'Разговор', contexto: 'Документальный контекст', galeria: 'Визуальная память', relacionados: 'Другие расследования' },
  },
};

const revisedAnswerNotes = {
  "en": "The updated interview answers are shown in the original Spanish while the revised translation is pending.",
  "fr": "Les réponses actualisées sont présentées dans leur version originale espagnole en attendant la traduction révisée.",
  "ru": "Обновлённые ответы приведены в оригинале на испанском языке до подготовки новой версии перевода."
};

function fixRu(str) {
  return typeof str === 'string' ? str.replace('interviewee', 'собеседником').replace('чинaмповой', 'чинамповой') : str;
}

export function getArticulo(lang = 'es') {
  const ui = UI[lang] || UI.es;
  const t = lang === 'es' ? null : TRAD[lang];

  if (!t) {
    return {
      ...ES,
      lang,
      ui,
      kicker: ui.kicker,
      docsTitle: ui.docsTitle,
      contextLinksTitle: ui.docsTitle,
      notaEditorial: ui.notaEditorial,
      fecha: FECHAS[lang] || FECHAS.es,
      original: lang === 'es',
    };
  }

  return {
    ...ES,
    ...t,
    notaEditorial: fixRu(ui.notaEditorial),
    kicker: ui.kicker,
    contextLinksTitle: ui.docsTitle,
    lang,
    ui,
    fecha: FECHAS[lang] || FECHAS.es,
    answers: ES.answers, // Original actualizado; no mostrar traducciones de una versión anterior.
    answersLang: 'es',
    revisedAnswerNote: revisedAnswerNotes[lang],
    contexto: t.contexto || ES.contexto,
    contextLinks: ES.contextLinks.map((l, i) => ({
      ...l,
      label: (t.contextLinks && t.contextLinks[i] && t.contextLinks[i].label) || l.label,
    })),
    galeria: t.galeria || ES.galeria,
    relacionados: ES.relacionados.map((r, i) => ({ ...r, ...((t.relacionados && t.relacionados[i]) || {}) })),
    original: false,
  };
}

export function readingMinutes(answers) {
  const words = (answers || []).flatMap((a) => a.paras || []).join(' ').split(/\s+/).filter(Boolean).length;
  return Math.max(4, Math.round(words / 200));
}

export function articuloUrl(lang) {
  return lang === 'es' ? CANONICAL : `${CANONICAL}?lang=${lang}`;
}