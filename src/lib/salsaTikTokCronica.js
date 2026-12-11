// Crónica gráfica del proyecto — publicaciones de TikTok @santuarioajolote
// Cada tarjeta usa la portada (thumbnail) original de su publicación, re-alojada en el almacenamiento del sitio.
import { SALSA_IMAGES } from '@/lib/salsaChicuaroteProyecto';

const PERFIL = 'https://www.tiktok.com/@santuarioajolote';

const base = (id, tipo = 'video') => `${PERFIL}/${tipo}/${id}`;

const MEDIA = 'https://base44.app/api/apps/6a0001949163ade945a0c48b/files/mp/public/6a0001949163ade945a0c48b';

// Portadas de TikTok por id de publicación
const PORTADAS = {
  '7629976732728167701': `${MEDIA}/e46ef3b9b_tt-7629976732728167701.jpg`,
  '7611680238107479317': `${MEDIA}/eed833f2d_tt-7611680238107479317.jpg`,
  '7501832176166587703': `${MEDIA}/7f2d5f5e5_tt-7501832176166587703.jpg`,
  '7599510364157381909': `${MEDIA}/cfe1c9184_tt-7599510364157381909.jpg`,
  '7698863677813820673': `${MEDIA}/0b6fa6443_tt-7698863677813820673.jpg`,
  '7670458284859526421': `${MEDIA}/880df9c4d_tt-7670458284859526421.jpg`,
  '7686635436172659989': `${MEDIA}/ddd3e6ec6_tt-7686635436172659989.jpg`,
  '7659415187069766933': `${MEDIA}/0e48f7b0a_tt-7659415187069766933.jpg`,
  '7546432829643590919': `${MEDIA}/10efee5ee_tt-7546432829643590919.jpg`,
  '7540839832625483026': `${MEDIA}/a5eef83f5_tt-7540839832625483026.jpg`,
  '7538221069132680466': `${MEDIA}/e3d8e8b48_tt-7538221069132680466.jpg`,
  '7534488382341123346': `${MEDIA}/3b6a7a00f_tt-7534488382341123346.jpg`,
  '7523601815733046584': `${MEDIA}/014184761_tt-7523601815733046584.jpg`,
  '7521848534732246328': `${MEDIA}/7ac1b9c0f_tt-7521848534732246328.jpg`,
  '7519584836374367494': `${MEDIA}/8c491ced5_tt-7519584836374367494.jpg`,
  '7497365316998073606': `${MEDIA}/e25a2c7c0_tt-7497365316998073606.jpg`,
  '7497272893106130181': `${MEDIA}/7be53f486_tt-7497272893106130181.jpg`,
  '7491342818745666871': `${MEDIA}/fef3bc43d_tt-7491342818745666871.jpg`,
  '7481711703076490551': `${MEDIA}/ca24fddc2_tt-7481711703076490551.jpg`,
  '7471477141469760823': `${MEDIA}/6018bc112_tt-7471477141469760823.jpg`,
  '7437230274334903608': `${MEDIA}/0f50c2cf6_tt-7437230274334903608.jpg`,
  '7396370859872587014': `${MEDIA}/47e7e7da4_tt-7396370859872587014.jpg`,
  '7382432661048069382': `${MEDIA}/cf4fc8590_tt-7382432661048069382.jpg`,
  '7380585799521258758': `${MEDIA}/2cf8e3101_tt-7380585799521258758.jpg`,
  '7371251563014229254': `${MEDIA}/dc9c89a27_tt-7371251563014229254.jpg`,
  '7370152665629641990': `${MEDIA}/3c456b4b3_tt-7370152665629641990.jpg`,
  '7327459183459093766': `${MEDIA}/f520b012a_tt-7327459183459093766.jpg`,
};

const portada = (id) => PORTADAS[id] || SALSA_IMAGES.principal;

export const CRONICA_PERFIL = PERFIL;

export const CRONICA_DESTACADOS = [
  {
    id: '7629976732728167701',
    tipo: 'video',
    titulo: 'Video principal',
    descripcion: 'Esta salsa salva al ajolote — la campaña 2026',
    poster: portada('7629976732728167701'),
    href: base('7629976732728167701'),
  },
  {
    id: '7611680238107479317',
    tipo: 'video',
    titulo: 'Video secundario',
    descripcion: 'Del chile chicuarote a la botella',
    poster: portada('7611680238107479317'),
    href: base('7611680238107479317'),
  },
];

const CLIPS = [
  { id: '7501832176166587703', tipo: 'video' },
  { id: '7599510364157381909', tipo: 'video' },
  { id: '7698863677813820673', tipo: 'video' },
  { id: '7670458284859526421', tipo: 'video' },
  { id: '7686635436172659989', tipo: 'photo', etiqueta: 'Fotocrónica' },
  { id: '7659415187069766933', tipo: 'video' },
  { id: '7546432829643590919', tipo: 'video' },
  { id: '7540839832625483026', tipo: 'video' },
  { id: '7542699682024131846', tipo: 'video' },
  { id: '7538221069132680466', tipo: 'video' },
  { id: '7534488382341123346', tipo: 'video' },
  { id: '7523601815733046584', tipo: 'video' },
  { id: '7521848534732246328', tipo: 'video' },
  { id: '7519584836374367494', tipo: 'video' },
  { id: '7497365316998073606', tipo: 'video' },
  { id: '7497272893106130181', tipo: 'video' },
  { id: '7491342818745666871', tipo: 'video' },
  { id: '7481711703076490551', tipo: 'video' },
  { id: '7471477141469760823', tipo: 'video' },
  { id: '7437230274334903608', tipo: 'video' },
  { id: '7396370859872587014', tipo: 'video' },
  { id: '7382432661048069382', tipo: 'video' },
  { id: '7380585799521258758', tipo: 'video' },
  { id: '7371251563014229254', tipo: 'video' },
  { id: '7370152665629641990', tipo: 'video' },
  { id: '7327459183459093766', tipo: 'video' },
];

export const CRONICA_CLIPS = CLIPS.map((clip, i) => ({
  ...clip,
  numero: String(i + 1).padStart(2, '0'),
  poster: portada(clip.id),
  href: base(clip.id, clip.tipo),
}));