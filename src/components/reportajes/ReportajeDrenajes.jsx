import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Badge } from '@/components/ui/badge';
import { AlertTriangle, Droplets, Users, Home, Scale, ExternalLink, ChevronDown, ChevronUp, Biohazard, Building2, Gavel } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { useLang } from '@/lib/LanguageContext';

const FOTOS = [
  "https://media.base44.com/images/public/6a0001949163ade945a0c48b/f32f52617_6VI7unRCkd2Ey6ul4Dw1A_FddD9YoztA-O0eFDMhJQqBT77aRhnnKG5Lxg1BJVJKm7KyS5vIFPE6l9mEvBWHOA4i1cOGQ7RRpAv_GfgOBqjoB0TWu7KkIZ1BRlYkKS2p1Pzny00xXdHMQnfQgE1sIWTCZ_tdJAUrk7hd6O8cfYh0xUZYb9d114A501zl3cnz.jpg",
  "https://media.base44.com/images/public/6a0001949163ade945a0c48b/0feb85ea1_4jRnrKPHHruJ7T3ntTqV0fvmV5uv--yuSsfndiMJPtHWCrReYZnb9fZY11GxUjg0D3VMgmY0S4tvw2a84thX4Jjz5Jw6UOvkWKpCestHh8ppvnD-VoNmepU9cbyTjrxG3fxfi_Lv2z4nMxaKHUb3Q2S5KjQn6n3Rnq7rXkHFrdGE6lj9bPWx70ZX7BcOFLLH.jpg",
  "https://media.base44.com/images/public/6a0001949163ade945a0c48b/3fe43d0ef_uybU2vIZ-4MNlA4qfeuWaXmyNE9f_jNOqpyvSI6hzxtdwKv7VJhxCeuGuLaJTbCDbx8TaWzvhiaAayOTNlUQogqPX-D8s7SJYQX6YFGRAoJvYQUslk-K9Ml2aAneJSdsXZfXW_ZZLYdF1F79EsxPrvE3TnsEM8SX6zDYxg9oE1ISxF09yaUD4NKTVQ9IpPM01.jpg",
  "https://media.base44.com/images/public/6a0001949163ade945a0c48b/d8c999012_7S-vCLyYcCxgBXRwFzG13VRiqkuXljvX8ucQ0bJLDu8OqcAQ1EuuG4obfgkB7kswV0CDc3oYoInUD7AcwZ59B_vnQ6X9GueZ-nXWV81-JW_zw0M89ovY4zm0Heko2LHKOiCqlD5JdGxD_MPvR4UGn1qoSQnwlerJ1AoNqGYwMTpoRjwseeqgl8t9VcxSoKeL.jpg",
  "https://media.base44.com/images/public/6a0001949163ade945a0c48b/d5ddb211c_aLJQ4BSNqyFsEt2y8QxuWJqRxHJZZz0Wvy2VN4iA5IOXbxBHuZrBLPHe0OEY5uFZPFaDxgC-JOV28RVW0VSbpKGUGYcrjIFmsuOa9UlpJJkYSQ12YT85eZaGpjC0eEsggSNLUElG6xLRMtIVf8bUT63ehaCjlH-XLIXPW1Cz1PmbN_0MsxThQj_ILKT0RFTR.jpg",
  "https://media.base44.com/images/public/6a0001949163ade945a0c48b/50ed82196_uybU2vIZ-4MNlA4qfeuWaXmyNE9f_jNOqpyvSI6hzxtdwKv7VJhxCeuGuLaJTbCDbx8TaWzvhiaAayOTNlUQogqPX-D8s7SJYQX6YFGRAoJvYQUslk-K9Ml2aAneJSdsXZfXW_ZZLYdF1F79EsxPrvE3TnsEM8SX6zDYxg9oE1ISxF09yaUD4NKTVQ9IpPM0.jpg",
  "https://media.base44.com/images/public/6a0001949163ade945a0c48b/82eae2d95_giP6FNMzb0JdDRY-DBw_NAfzcXy4Twi1RLWBtb8xGUhhBJEOzHjWDl5aM1e94cleR5te4Y4fHGAV4gfEkJMGvVdevw5CR71S_clxHGuTulMbh1FRHfW3DtHO3pophrDHHLJFk0-ghlR0KlZGthl7Zg8a_up0Ryam-tN9uLaV25R9-eh6M_7HJgPidbdVNX6A.jpg",
  "https://media.base44.com/images/public/6a0001949163ade945a0c48b/f54dd4ac3_GS9of5Pp4g2wslh7vGU37jXAygGltYDz908oJBIhc3sqsd-kza4h06oVUmfCPFdin6RVv0foLlDS66L2il058Pb9Zlci32ixRtILyBfOTzFd7YRg2pfN7_-76gpZsh97MIX7hPQAYwWEjMv-ZDbzGTrtFRFaXjyfqBKRTOl2w4Udp8-lS-_W6WAx-7eG9NI0.jpg",
  "https://media.base44.com/images/public/6a0001949163ade945a0c48b/b63765ff4_bIN2jy3ZFgpKqTyTulqo2_Ss7O2Kb1LzSulFThMGpzp9_EQTBxbU1RsgDYutkwsH_V9Nm52UcmxBO85LpfmV7_yfNPW-Ywqe5jVjxqqUPRSymI3LlPcBor3c_VJMXKeNd3a7U8KyaOxekEG84maU7V-SGLqSsWPfi4Ep6exThLFDieRLEJYV-nud150-uPhK.jpg",
  "https://media.base44.com/images/public/6a0001949163ade945a0c48b/db8e99e67_5Wk-pT6eX6IM99EmfnSin66L-U5ovwSMHSVR10Ah4cfzpdlwGQib7Pm9SwmXnyh3kYzYgvYm4lTiqWN61nV0h_YU_3-1ikl-d-jPaTgJTjd-SXkPS3wbFzrXhYx-E1bMSdEOYTwZKR2xW9zxW7MEB8zAjDCi3_k6VrcLXY8F8dHNG9Aw-o0Qk9a1fmk.jpg",
];

const REGIONS = [
  { name: 'Centro Xochimilco', direct: '2,200', indirect: '3,000+', population: '350k–420k', homes: '90k–120k', color: 'bg-red-100 border-red-400', dot: 'bg-red-500' },
  { name: 'San Gregorio Atlapulco', direct: '700', indirect: '1,200', population: '80k', homes: '20k', color: 'bg-orange-100 border-orange-400', dot: 'bg-orange-500' },
  { name: 'Caltongo–Nativitas', direct: '500', indirect: '900', population: '60k', homes: '15k', color: 'bg-yellow-100 border-yellow-500', dot: 'bg-yellow-600' },
  { name: 'Tláhuac lacustre', direct: '800', indirect: '1,500', population: '280k–350k', homes: '95k', color: 'bg-red-100 border-red-400', dot: 'bg-red-500' },
  { name: 'Mixquic–Tetelco', direct: '400', indirect: '900', population: '50k', homes: '12k', color: 'bg-amber-100 border-amber-400', dot: 'bg-amber-500' },
  { name: 'Chalco urbano', direct: '1,500', indirect: '3,000', population: '400k', homes: '100k', color: 'bg-red-100 border-red-400', dot: 'bg-red-600' },
  { name: 'Valle de Chalco', direct: '3,000+', indirect: '6,000+', population: '300k–380k', homes: '100k', color: 'bg-red-200 border-red-600', dot: 'bg-red-700' },
  { name: 'Ixtapaluca cuenca baja', direct: '2,000', indirect: '4,000', population: '250k–500k', homes: '80k', color: 'bg-red-100 border-red-400', dot: 'bg-red-500' },
  { name: 'Milpa Alta', direct: '350', indirect: '700', population: '70k–120k', homes: '35k', color: 'bg-yellow-100 border-yellow-400', dot: 'bg-yellow-500' },
];

const LEGAL_DELITOS = [
  {
    codigo: 'LGEEPA Art. 117-122',
    nombre: 'Descarga de aguas residuales en zonas protegidas',
    descripcion: 'La Ley General del Equilibrio Ecológico y la Protección al Ambiente prohíbe expresamente la descarga de aguas residuales sin tratamiento en cuerpos de agua superficiales o subterráneos dentro o cerca de Áreas Naturales Protegidas. Xochimilco es ANP desde 1992.',
    pena: 'Multa de 200–50,000 veces el SMG + clausura + hasta 9 años prisión (reincidencia)',
    aplicacion: 'Alta — aplica directamente a las 1,373+ descargas documentadas',
    color: 'border-red-500 bg-red-50',
    flag: '🇲🇽',
  },
  {
    codigo: 'NOM-001-SEMARNAT-1996',
    nombre: 'Incumplimiento de límites máximos permisibles en descargas',
    descripcion: 'La norma establece los límites de contaminantes en descargas a cuerpos receptores nacionales. Estudios de UNAM y CIMA documentan que los canales de Xochimilco superan hasta 800 veces los límites de coliformes fecales permitidos.',
    pena: 'Sanción administrativa + clausura del colector + responsabilidad civil',
    aplicacion: 'Directa — respaldada por datos científicos verificados',
    color: 'border-orange-500 bg-orange-50',
    flag: '🇲🇽',
  },
  {
    codigo: 'Código Penal Federal Art. 420',
    nombre: 'Delitos contra el ambiente — hábitat de especies protegidas',
    descripcion: 'Tipifica como delito toda actividad que dañe, destruya o deteriore el hábitat de especies protegidas por la NOM-059. El ajolote (Ambystoma mexicanum) está en la lista de especies en peligro crítico, y su hábitat principal es precisamente la zona receptora de estas descargas.',
    pena: '1 a 9 años de prisión + multa 300 a 3,000 días de salario mínimo',
    aplicacion: 'Muy alta — el ajolote es especie prioritaria bajo protección federal',
    color: 'border-red-600 bg-red-50',
    flag: '🇲🇽',
  },
  {
    codigo: 'Ley de Aguas Nacionales Art. 96',
    nombre: 'Descarga ilegal a cuerpos de agua nacionales',
    descripcion: 'Los canales de Xochimilco son bienes de la Nación administrados por CONAGUA. Cualquier descarga sin concesión o autorización de CONAGUA es ilegal y sujeta a sanción. La mayoría de las 1,373+ descargas documentadas carecen de permisos.',
    pena: 'Multa de 500 a 10,000 SMG + cancelación de concesiones existentes',
    aplicacion: 'Directa — aplica a particulares, ejidos y municipios',
    color: 'border-blue-500 bg-blue-50',
    flag: '🇲🇽',
  },
  {
    codigo: 'Convención RAMSAR',
    nombre: 'Violación al tratado internacional de protección de humedales',
    descripcion: 'Xochimilco es Sitio RAMSAR desde 2004 (Sitio 1363). México se comprometió ante la comunidad internacional a proteger la integridad ecológica del humedal. La contaminación masiva documentada constituye un incumplimiento grave del tratado ratificado por el Senado.',
    pena: 'Responsabilidad internacional + señalamiento ante RAMSAR + presión diplomática',
    aplicacion: 'Internacional — involucra obligaciones del Estado Mexicano',
    color: 'border-indigo-500 bg-indigo-50',
    flag: '🌍',
  },
  {
    codigo: 'Protocolo de Nagoya / CBD',
    nombre: 'Pérdida de biodiversidad en ecosistema único global',
    descripcion: 'El Convenio sobre Diversidad Biológica, ratificado por México, obliga a los estados a prevenir la extinción de especies endémicas. El ajolote silvestre, especie endémica de Xochimilco, está en proceso de extinción causada documentalmente por la contaminación del agua.',
    pena: 'Responsabilidad de Estado + informes ante Secretaría del CBD',
    aplicacion: 'Internacional — vincula a SEMARNAT y CONABIO',
    color: 'border-green-600 bg-green-50',
    flag: '🌍',
  },
  {
    codigo: 'LGEEPA Art. 171-173 — Responsabilidad Civil Ambiental',
    nombre: 'Responsabilidad objetiva por daño ambiental',
    descripcion: 'Quien cause daños al ambiente está obligado a repararlos o compensarlos, independientemente de si hubo dolo o negligencia. Los gobiernos delegacionales, municipales y el gobierno federal pueden ser demandados civilmente por permitir o no remediar décadas de descargas ilegales.',
    pena: 'Reparación del daño + costos de restauración ecológica + indemnización',
    aplicacion: 'Muy alta — base para demandas ciudadanas y colectivas',
    color: 'border-purple-500 bg-purple-50',
    flag: '🇲🇽',
  },
];

const COORDS_CRITICOS = [
  { zona: 'San Gregorio Atlapulco', coords: '19.2575, -99.0918', tipo: 'Descarga agrícola-urbana', severity: 'critical' },
  { zona: 'San Gregorio Atlapulco #2', coords: '19.2609, -99.0941', tipo: 'Colectores clandestinos', severity: 'critical' },
  { zona: 'San Gregorio Atlapulco #3', coords: '19.2548, -99.0870', tipo: 'Mezcla agrícola-urbana', severity: 'high' },
  { zona: 'Caltongo – Nativitas #1', coords: '19.2739, -99.1012', tipo: 'Descarga turística-doméstica', severity: 'high' },
  { zona: 'Caltongo – Nativitas #2', coords: '19.2711, -99.0980', tipo: 'Restaurantes y turismo', severity: 'high' },
  { zona: 'Caltongo – Nativitas #3', coords: '19.2690, -99.1035', tipo: 'Viviendas chinamperas', severity: 'moderate' },
  { zona: 'Canal Nacional – Tláhuac #1', coords: '19.2860, -99.0620', tipo: 'Aguas negras urbanas', severity: 'critical' },
  { zona: 'Canal Nacional – Tláhuac #2', coords: '19.2763, -99.0501', tipo: 'Conexiones masivas', severity: 'critical' },
  { zona: 'Canal Nacional – Tláhuac #3', coords: '19.2649, -99.0413', tipo: 'Drenaje mixto', severity: 'high' },
  { zona: 'Mixquic – Tetelco #1', coords: '19.2270, -98.9970', tipo: 'Escurrimiento agrícola', severity: 'moderate' },
  { zona: 'Mixquic – Tetelco #2', coords: '19.2334, -99.0040', tipo: 'Aguas residuales', severity: 'high' },
  { zona: 'Mixquic – Tetelco #3', coords: '19.2391, -99.0093', tipo: 'Infiltración subterránea', severity: 'moderate' },
  { zona: 'Valle de Chalco Xico #1', coords: '19.2910, -98.9380', tipo: 'Colector urbano masivo', severity: 'critical' },
  { zona: 'Valle de Chalco #2', coords: '19.2754, -98.9501', tipo: 'Asentamientos sin drenaje formal', severity: 'critical' },
  { zona: 'Valle de Chalco #3', coords: '19.3028, -98.9449', tipo: 'Colectores saturados', severity: 'critical' },
  { zona: 'Tulyehualco', coords: '19.2450, -99.0210', tipo: 'Conexión Milpa Alta–Tláhuac', severity: 'high' },
  { zona: 'Tetelco', coords: '19.2334, -99.0040', tipo: 'Infiltración residual', severity: 'moderate' },
];

const sevColor = { critical: 'bg-red-600', high: 'bg-orange-500', moderate: 'bg-yellow-500' };
const sevLabel = { critical: '🔴 Crítico', high: '🟠 Alto', moderate: '🟡 Moderado' };

const MEGACOLECTORES = [
  { zona: 'Canal Nacional', coords: '19.2860, -99.0620', flujo: 'Aguas negras urbanas masivas — CDMX–Tláhuac' },
  { zona: 'San Gregorio Atlapulco', coords: '19.2575, -99.0918', flujo: 'Colectores clandestinos agrícola-urbanos' },
  { zona: 'Caltongo – Nativitas', coords: '19.2739, -99.1012', flujo: 'Turismo, restaurantes y vivienda sin drenaje' },
  { zona: 'Valle de Chalco Xico', coords: '19.2910, -98.9380', flujo: 'Colector urbano masivo — asentamientos irregulares' },
  { zona: 'Mixquic – Tetelco', coords: '19.2270, -98.9970', flujo: 'Escurrimiento agrícola e infiltración' },
  { zona: 'Tulyehualco', coords: '19.2450, -99.0210', flujo: 'Conexión Milpa Alta–Tláhuac–humedal' },
];

export default function ReportajeDrenajes({ compact = false }) {
  const { lang } = useLang();
  const [showLegal, setShowLegal] = useState(!compact);
  const [showCoords, setShowCoords] = useState(!compact);
  const [showRegions, setShowRegions] = useState(!compact);
  const [showCalculo, setShowCalculo] = useState(!compact);

  const [showActores, setShowActores] = useState(!compact);
  const [expandedActor, setExpandedActor] = useState(null);
  const [currentPhoto, setCurrentPhoto] = useState(0);

  const { data: actoresNegativos = [] } = useQuery({
    queryKey: ['actores-negativos-drenajes'],
    queryFn: () => base44.entities.Actor.filter({ type: 'bad', status: 'approved' }, '-created_date', 50),
    enabled: !compact,
  });

  if (compact) {
    return (
      <div className="rounded-2xl overflow-hidden border-2 border-red-300 shadow-xl bg-white">
        {/* Banner de alerta */}
        <div className="bg-gradient-to-r from-red-700 via-red-600 to-orange-600 px-5 py-4">
          <div className="flex items-center gap-2 mb-1">
            <Biohazard className="w-5 h-5 text-yellow-300 flex-shrink-0" />
            <span className="text-yellow-300 text-xs font-bold uppercase tracking-widest">Reportaje de Investigación — Santuario Ajolote · CIMA A.C.</span>
          </div>
          <h2 className="font-heading text-xl font-bold text-white leading-tight">
            ☣️ {lang === 'en' ? '1.8 million people discharge wastewater daily into the axolotl\'s habitat' : '1.8 millones de personas descargan aguas residuales diariamente en el hábitat del ajolote'}
          </h2>
          <p className="text-red-100 text-xs mt-1 italic">
            {lang === 'en'
              ? 'Primary driver of extinction of the Mexican axolotl · Ambystoma mexicanum · IUCN Critically Endangered'
              : 'Causa principal de la extinción del ajolote mexicano · Ambystoma mexicanum · En Peligro Crítico UICN'}
          </p>
        </div>
        <div className="p-4 grid sm:grid-cols-3 gap-3">
          <div className="rounded-xl bg-red-50 border border-red-200 p-3 text-center">
            <p className="text-2xl font-bold text-red-700">20,000+</p>
            <p className="text-xs text-red-600 font-semibold">{lang === 'en' ? 'Illegal drain connections (UNAM + CIMA A.C.)' : 'Conexiones de drenaje ilegal (UNAM + CIMA A.C.)'}</p>
          </div>
          <div className="rounded-xl bg-orange-50 border border-orange-200 p-3 text-center">
            <p className="text-2xl font-bold text-orange-700">270 millones</p>
            <p className="text-xs text-orange-600 font-semibold">{lang === 'en' ? 'Liters of wastewater entering the wetland daily' : 'De litros de agua contaminada entran al humedal cada día'}</p>
          </div>
          <div className="rounded-xl bg-yellow-50 border border-yellow-300 p-3 text-center">
            <p className="text-2xl font-bold text-yellow-700">×800</p>
            <p className="text-xs text-yellow-700 font-semibold">{lang === 'en' ? 'Above legal fecal coliform limit (NOM-001-SEMARNAT)' : 'Por encima del límite legal de coliformes fecales (NOM-001-SEMARNAT)'}</p>
          </div>
        </div>
        <div className="px-4 pb-4 flex gap-3">
          <Link to="/reporte-incidencia" className="flex-1">
            <button className="w-full py-2.5 rounded-xl bg-red-600 text-white font-bold text-sm hover:bg-red-700 transition-colors flex items-center justify-center gap-2">
              <AlertTriangle className="w-4 h-4" /> Reportar alcantarilla
            </button>
          </Link>
          <Link to="/map?filter=alcantarilla" className="flex-1">
            <button className="w-full py-2.5 rounded-xl border-2 border-red-300 text-red-700 font-bold text-sm hover:bg-red-50 transition-colors flex items-center justify-center gap-2">
              <Droplets className="w-4 h-4" /> Ver en mapa
            </button>
          </Link>
        </div>
        <div className="border-t border-red-100 px-4 py-2 bg-red-50 flex items-center justify-between">
          <Link to="/reportaje-drenajes" className="flex-1">
            <button className="w-full text-xs text-red-700 font-bold hover:underline flex items-center justify-center gap-1 py-1">
              Leer reportaje completo + PDF <ExternalLink className="w-3 h-3" />
            </button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Hero del reportaje */}
      <div className="relative rounded-3xl overflow-hidden shadow-2xl">
        <img
          src={FOTOS[currentPhoto]}
          alt="Contaminación en canales de Xochimilco"
          className="w-full h-72 object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-6">
          <div className="flex items-center gap-2 mb-2">
            <Biohazard className="w-5 h-5 text-yellow-400" />
            <span className="text-yellow-400 text-xs font-bold uppercase tracking-widest">Reportaje de Investigación — Santuario Ajolote · CIMA A.C.</span>
          </div>
          <h1 className="font-heading text-3xl font-bold text-white leading-tight mb-2">
            ¿Cuánta agua residual entra realmente al humedal Xochimilco–Chalco?
          </h1>
          <p className="text-white/80 text-sm">Análisis regional del drenaje y descargas en el sistema Xochimilco–Tláhuac–Chalco · Hasta 270 millones de litros diarios</p>
          <div className="flex gap-2 mt-3 flex-wrap">
            <Badge className="bg-red-600 text-white border-0 text-xs">☣️ Crisis hídrica</Badge>
            <Badge className="bg-orange-500 text-white border-0 text-xs">⚖️ Delito ambiental</Badge>
            <Badge className="bg-yellow-500 text-black border-0 text-xs">🐾 Extinción ajolote</Badge>
            <Badge className="bg-blue-600 text-white border-0 text-xs">🌍 Sitio RAMSAR</Badge>
          </div>
        </div>
        {/* Selector de fotos */}
        <div className="absolute bottom-3 right-4 flex gap-1">
          {FOTOS.slice(0,6).map((_, i) => (
            <button key={i} onClick={() => setCurrentPhoto(i)}
              className={`w-2 h-2 rounded-full transition-all ${i === currentPhoto ? 'bg-white scale-125' : 'bg-white/40'}`} />
          ))}
        </div>
      </div>

      {/* Estadísticas clave */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { n: '1,373', label: 'Descargas visibles', sub: 'Censadas por UNAM en 116km de canales', color: 'bg-red-700', icon: '☣️' },
          { n: '20,000+', label: 'Conexiones totales', sub: 'Estimación técnica regional total', color: 'bg-orange-700', icon: '🔥' },
          { n: '1.8M', label: 'Personas', sub: 'Conectadas hidráulicamente al sistema', color: 'bg-yellow-700', icon: '👥' },
          { n: '50 años', label: 'Historial', sub: 'De urbanización ilegal sobre el lago', color: 'bg-slate-700', icon: '📅' },
        ].map(s => (
          <div key={s.n} className={`${s.color} rounded-2xl p-4 text-white text-center`}>
            <div className="text-2xl mb-1">{s.icon}</div>
            <p className="font-heading text-2xl font-bold">{s.n}</p>
            <p className="text-xs font-semibold opacity-90">{s.label}</p>
            <p className="text-xs opacity-70 mt-0.5 leading-tight">{s.sub}</p>
          </div>
        ))}
      </div>

      {/* Contexto histórico */}
      <div className="rounded-2xl border border-border/50 p-6 bg-slate-50/60">
        <h2 className="font-heading text-xl font-bold mb-3 flex items-center gap-2">
          <span>🏛️</span> Contexto Histórico — 50 años de urbanización sobre el lago
        </h2>
        <div className="grid sm:grid-cols-2 gap-6">
          <div className="space-y-3 text-sm leading-relaxed text-foreground/80">
            <p>Toda la región lacustre fue <strong>urbanizada encima de antiguos lagos y humedales</strong>. El antiguo sistema lacustre del Valle de México conectaba Xochimilco, Chalco, Texcoco, Xaltocan y Zumpango — lagos de agua dulce usados para agricultura, chinampas y biodiversidad.</p>
            <p>Desde los años <strong>70–90</strong> ocurrió una explosión demográfica masiva con invasiones, asentamientos irregulares, urbanización sin drenaje formal, relleno de chinampas y conexiones improvisadas a canales.</p>
            <p>El drenaje artificial de la cuenca durante siglos convirtió gran parte del sistema en colectores, canales de aguas residuales e infraestructura de evacuación urbana.</p>
          </div>
          <div className="space-y-2">
            <div className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2">Cronología de asentamiento (Valle de Chalco)</div>
            {[
              { fase: 'Antes de 1982', pct: '22.88%', pob: '57,752' },
              { fase: '1982–1984', pct: '15.76%', pob: '39,780' },
              { fase: '1985–1988', pct: '42.39%', pob: '106,998' },
              { fase: '1989–1990', pct: '18.97%', pob: '47,883' },
            ].map(f => (
              <div key={f.fase} className="flex items-center gap-3 text-xs">
                <span className="w-24 font-semibold">{f.fase}</span>
                <div className="flex-1 bg-gray-200 rounded-full h-2 overflow-hidden">
                  <div className="h-full bg-red-500 rounded-full" style={{ width: f.pct }} />
                </div>
                <span className="w-16 text-right font-mono text-muted-foreground">{f.pob} hab</span>
              </div>
            ))}
            <p className="text-xs text-muted-foreground mt-2 italic">Fuente: Datos históricos demográficos Valle de Chalco</p>
          </div>
        </div>
      </div>

      {/* Impacto ecológico */}
      <div className="rounded-2xl bg-gradient-to-r from-green-900 via-teal-900 to-green-900 p-6 text-white">
        <h2 className="font-heading text-xl font-bold mb-4 flex items-center gap-2">
          <Droplets className="w-5 h-5 text-cyan-400" /> Impacto Ecológico Documentado
        </h2>
        <div className="grid sm:grid-cols-3 gap-4">
          {[
            { icon: '🐾', title: 'Pérdida del ajolote silvestre', desc: 'Declive del 99.4% en población silvestre desde 1998. Causa directa: contaminación del agua por descargas.' },
            { icon: '🌿', title: 'Eutrofización masiva', desc: 'Exceso de nutrientes por aguas residuales genera lirio acuático y cianobacterias que asfixian los canales.' },
            { icon: '⚗️', title: 'Coliformes y metales pesados', desc: 'Niveles hasta 800 veces el límite permitido de coliformes fecales. Presencia de plomo, mercurio y arsénico.' },
            { icon: '🏚️', title: 'Hundimientos diferenciales', desc: 'La saturación del suelo lacustre causa hundimientos de hasta 30cm/año en zonas urbanizadas ilegalmente.' },
            { icon: '🌊', title: 'Pérdida de chinampas', desc: 'Más del 70% de las chinampas históricas han sido rellenadas o contaminadas de forma irreversible.' },
            { icon: '💧', title: 'Contaminación del acuífero', desc: 'Las descargas infiltran el manto freático, contaminando el agua que beben millones en la CDMX y EDOMEX.' },
          ].map(e => (
            <div key={e.title} className="rounded-xl bg-white/10 backdrop-blur p-3 border border-white/20">
              <div className="text-2xl mb-1">{e.icon}</div>
              <p className="font-semibold text-sm mb-1">{e.title}</p>
              <p className="text-xs text-white/70 leading-relaxed">{e.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Tabla regional */}
      <div>
        <button
          onClick={() => setShowRegions(!showRegions)}
          className="w-full flex items-center justify-between px-5 py-3 rounded-2xl bg-orange-600 text-white font-bold hover:bg-orange-700 transition-colors"
        >
          <span className="flex items-center gap-2"><Home className="w-5 h-5" /> Estimación regional de conexiones contaminantes</span>
          {showRegions ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
        </button>
        {showRegions && (
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mt-3 overflow-x-auto">
            <table className="w-full text-sm rounded-2xl overflow-hidden border border-border/50">
              <thead>
                <tr className="bg-orange-50">
                  <th className="text-left px-4 py-3 font-bold text-orange-900">Región</th>
                  <th className="text-right px-4 py-3 font-bold text-orange-900">Descargas directas</th>
                  <th className="text-right px-4 py-3 font-bold text-orange-900">Indirectas</th>
                  <th className="text-right px-4 py-3 font-bold text-orange-900">Personas afectadas</th>
                  <th className="text-right px-4 py-3 font-bold text-orange-900">Viviendas</th>
                </tr>
              </thead>
              <tbody>
                {REGIONS.map((r, i) => (
                  <tr key={r.name} className={i % 2 === 0 ? 'bg-white' : 'bg-orange-50/30'}>
                    <td className="px-4 py-2.5 font-medium flex items-center gap-2">
                      <span className={`w-2.5 h-2.5 rounded-full ${r.dot} flex-shrink-0`} />
                      {r.name}
                    </td>
                    <td className="px-4 py-2.5 text-right font-mono text-red-700 font-semibold">{r.direct}</td>
                    <td className="px-4 py-2.5 text-right font-mono text-orange-600">{r.indirect}</td>
                    <td className="px-4 py-2.5 text-right font-semibold">{r.population}</td>
                    <td className="px-4 py-2.5 text-right text-muted-foreground">{r.homes}</td>
                  </tr>
                ))}
                <tr className="bg-red-700 text-white font-bold">
                  <td className="px-4 py-3">🔥 TOTAL REGIONAL</td>
                  <td className="px-4 py-3 text-right font-mono">11,000–20,000</td>
                  <td className="px-4 py-3 text-right font-mono">20,000+</td>
                  <td className="px-4 py-3 text-right">1.2–1.8 MILLONES</td>
                  <td className="px-4 py-3 text-right">420k–550k</td>
                </tr>
              </tbody>
            </table>
          </motion.div>
        )}
      </div>

      {/* Coordenadas críticas */}
      <div>
        <button
          onClick={() => setShowCoords(!showCoords)}
          className="w-full flex items-center justify-between px-5 py-3 rounded-2xl bg-slate-700 text-white font-bold hover:bg-slate-800 transition-colors"
        >
          <span className="flex items-center gap-2">📍 Principales zonas críticas con coordenadas verificadas</span>
          {showCoords ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
        </button>
        {showCoords && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-3 grid sm:grid-cols-2 gap-3">
            {COORDS_CRITICOS.map((c) => (
              <div key={c.zona} className="rounded-xl border border-border/50 p-3 bg-card flex items-start gap-3">
                <span className={`mt-0.5 px-2 py-0.5 rounded text-white text-xs font-bold flex-shrink-0 ${sevColor[c.severity]}`}>
                  {sevLabel[c.severity]}
                </span>
                <div>
                  <p className="font-semibold text-sm">{c.zona}</p>
                  <p className="text-xs text-muted-foreground font-mono">{c.coords}</p>
                  <p className="text-xs text-foreground/70 mt-0.5">{c.tipo}</p>
                </div>
              </div>
            ))}
          </motion.div>
        )}
      </div>

      {/* CÁLCULO HÍDRICO */}
      <div>
        <button
          onClick={() => setShowCalculo(!showCalculo)}
          className="w-full flex items-center justify-between px-5 py-3 rounded-2xl bg-blue-800 text-white font-bold hover:bg-blue-900 transition-colors"
        >
          <span className="flex items-center gap-2">💧 ¿Cuánta agua residual entra realmente al humedal?</span>
          {showCalculo ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
        </button>
        {showCalculo && (
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mt-3 space-y-5">

            {/* Base del cálculo */}
            <div className="rounded-2xl bg-blue-50 border border-blue-200 p-5">
              <h3 className="font-heading font-bold text-lg text-blue-900 mb-3 flex items-center gap-2">🧠 Base del cálculo</h3>
              <div className="grid sm:grid-cols-3 gap-4 text-sm">
                <div className="rounded-xl bg-white border border-blue-100 p-3 text-center">
                  <p className="text-3xl font-bold text-blue-700">150 L</p>
                  <p className="font-semibold text-blue-800 mt-1">por persona / día</p>
                  <p className="text-xs text-muted-foreground mt-1">Estimación conservadora CDMX y ZM</p>
                </div>
                <div className="rounded-xl bg-white border border-blue-100 p-3 text-center">
                  <p className="text-3xl font-bold text-blue-700">1.2–1.8M</p>
                  <p className="font-semibold text-blue-800 mt-1">personas conectadas</p>
                  <p className="text-xs text-muted-foreground mt-1">Directa e indirectamente al sistema</p>
                </div>
                <div className="rounded-xl bg-white border border-blue-100 p-3 text-center">
                  <p className="text-3xl font-bold text-red-600">270M L</p>
                  <p className="font-semibold text-red-700 mt-1">litros / día (escenario alto)</p>
                  <p className="text-xs text-muted-foreground mt-1">Resultado del cálculo regional</p>
                </div>
              </div>
            </div>

            {/* Tabla por región */}
            <div className="rounded-2xl overflow-hidden border border-border/50 shadow-sm">
              <div className="bg-blue-700 px-5 py-3">
                <h4 className="font-bold text-white text-sm">👥 Población conectada por región</h4>
              </div>
              <table className="w-full text-sm">
                <thead className="bg-blue-50">
                  <tr>
                    <th className="text-left px-4 py-2 font-bold text-blue-900">Región</th>
                    <th className="text-right px-4 py-2 font-bold text-blue-900">Habitantes</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { r: 'Xochimilco', p: '350k–420k' },
                    { r: 'Tláhuac', p: '280k–350k' },
                    { r: 'Milpa Alta', p: '70k–120k' },
                    { r: 'Valle de Chalco', p: '300k–380k' },
                    { r: 'Chalco–Ixtapaluca', p: '250k–500k' },
                  ].map((row, i) => (
                    <tr key={row.r} className={i % 2 === 0 ? 'bg-white' : 'bg-blue-50/30'}>
                      <td className="px-4 py-2">{row.r}</td>
                      <td className="px-4 py-2 text-right font-mono text-blue-700 font-semibold">{row.p}</td>
                    </tr>
                  ))}
                  <tr className="bg-blue-800 text-white font-bold">
                    <td className="px-4 py-3">🔥 TOTAL</td>
                    <td className="px-4 py-3 text-right font-mono">1.2–1.8 MILLONES</td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Escenarios de cálculo */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="rounded-2xl bg-gradient-to-br from-blue-100 to-blue-200 border-2 border-blue-300 p-5 text-center">
                <p className="text-xs font-bold uppercase tracking-wider text-blue-700 mb-2">Escenario conservador</p>
                <p className="font-mono text-sm text-blue-800 mb-3">1.2M × 150 L/día</p>
                <p className="font-heading text-4xl font-bold text-blue-900">180M L</p>
                <p className="text-sm font-semibold text-blue-800 mt-1">litros diarios</p>
                <div className="mt-3 pt-3 border-t border-blue-300">
                  <p className="text-xs text-blue-700 font-bold">📆 Escala anual</p>
                  <p className="font-heading text-xl font-bold text-blue-900 mt-1">65,700 millones L/año</p>
                </div>
              </div>
              <div className="rounded-2xl bg-gradient-to-br from-red-100 to-red-200 border-2 border-red-400 p-5 text-center">
                <p className="text-xs font-bold uppercase tracking-wider text-red-700 mb-2">Escenario alto</p>
                <p className="font-mono text-sm text-red-800 mb-3">1.8M × 150 L/día</p>
                <p className="font-heading text-4xl font-bold text-red-900">270M L</p>
                <p className="text-sm font-semibold text-red-800 mt-1">litros diarios</p>
                <div className="mt-3 pt-3 border-t border-red-300">
                  <p className="text-xs text-red-700 font-bold">📆 Escala anual</p>
                  <p className="font-heading text-xl font-bold text-red-900 mt-1">98,550 millones L/año</p>
                </div>
              </div>
            </div>

            {/* Composición del flujo */}
            <div className="rounded-2xl bg-slate-800 p-5 text-white">
              <h4 className="font-heading font-bold text-base mb-3">☣️ Composición del flujo contaminante</h4>
              <div className="grid sm:grid-cols-2 gap-3 text-xs">
                <div>
                  <p className="font-semibold text-slate-300 mb-2">Tipos de agua mezclada:</p>
                  <ul className="space-y-1 text-slate-300">
                    {['Aguas negras', 'Aguas grises domésticas', 'Infiltraciones urbanas', 'Descargas pluviales', 'Drenaje agrícola', 'Fugas urbanas', 'Lixiviados', 'Escurrimientos industriales'].map(t => (
                      <li key={t} className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-red-400 flex-shrink-0" />{t}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="font-semibold text-slate-300 mb-2">Contaminantes principales:</p>
                  <ul className="space-y-1 text-slate-300">
                    {['Coliformes fecales (×800 el límite)', 'Detergentes y surfactantes', 'Nutrientes (nitratos, fosfatos)', 'Metales pesados (Pb, Hg, As)', 'Microplásticos', 'Materia orgánica', 'Hormonas y fármacos', 'Pesticidas agrícolas'].map(t => (
                      <li key={t} className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-yellow-400 flex-shrink-0" />{t}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Impacto sobre ajolote */}
            <div className="rounded-2xl border-l-4 border-emerald-600 bg-emerald-50 p-5">
              <h4 className="font-heading font-bold text-emerald-900 mb-3">🧬 Impacto directo sobre el ajolote y el humedal</h4>
              <div className="grid sm:grid-cols-2 gap-2 text-xs text-emerald-800">
                {['Disminución de oxígeno disuelto', 'Eutrofización acelerada', 'Proliferación de lirio acuático', 'Sedimentación por materia orgánica', 'Enfermedades bacterianas en ajolotes', 'Pérdida de vegetación acuática nativa', 'Degradación genética por estrés hídrico', 'Desaparición de invertebrados base de la cadena alimenticia'].map(i => (
                  <div key={i} className="flex items-start gap-2 bg-white/70 rounded-lg p-2 border border-emerald-100">
                    <span className="text-emerald-600 font-bold mt-0.5">→</span>
                    <span>{i}</span>
                  </div>
                ))}
              </div>
              <div className="mt-4 rounded-xl bg-emerald-900 text-white p-3 text-xs leading-relaxed">
                <p className="font-bold mb-1">💡 Nota científica</p>
                <p>Muchos científicos consideran que el sistema lacustre sobrevive actualmente gracias a bombeo artificial, recirculación, plantas de tratamiento parcial y la capacidad natural residual del humedal — no por una gestión hídrica sostenible.</p>
              </div>
            </div>

            {/* Megacolectores */}
            <div className="rounded-2xl overflow-hidden border border-border/50">
              <div className="bg-slate-700 px-5 py-3">
                <h4 className="font-bold text-white">📍 Mega colectores más importantes del sistema</h4>
              </div>
              <div className="grid sm:grid-cols-2 gap-2 p-4 bg-slate-50">
                {MEGACOLECTORES.map(m => (
                  <div key={m.zona} className="rounded-xl bg-white border border-border/40 p-3">
                    <p className="font-bold text-sm">{m.zona}</p>
                    <p className="font-mono text-xs text-muted-foreground">{m.coords}</p>
                    <p className="text-xs text-foreground/70 mt-1">{m.flujo}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Conclusión */}
            <div className="rounded-2xl bg-gradient-to-r from-red-900 via-red-800 to-orange-900 p-6 text-white text-center">
              <p className="text-xs font-bold uppercase tracking-widest text-red-300 mb-2">🔥 Conclusión del análisis</p>
              <p className="font-heading text-xl font-bold mb-2">El humedal de Xochimilco no recibe<br/>solamente "contaminación local".</p>
              <p className="text-red-100 text-sm mb-4">Está funcionando parcialmente como <strong className="text-yellow-300">receptor residual metropolitano del suroriente del Valle de México</strong></p>
              <div className="inline-block rounded-2xl bg-white/15 border border-white/30 px-6 py-3">
                <p className="font-heading text-3xl font-bold text-yellow-400">Hasta 270 millones</p>
                <p className="text-white text-sm font-semibold">de litros diarios de presión hídrica acumulada</p>
              </div>
            </div>
          </motion.div>
        )}
      </div>

      {/* ACTORES GUBERNAMENTALES NEGATIVOS */}
      <div>
        <button
          onClick={() => setShowActores(!showActores)}
          className="w-full flex items-center justify-between px-5 py-3 rounded-2xl bg-gradient-to-r from-gray-800 to-slate-900 text-white font-bold hover:from-gray-900 hover:to-slate-950 transition-colors"
        >
          <span className="flex items-center gap-2"><Building2 className="w-5 h-5 text-red-400" /> 🏛️ Actores gubernamentales responsables — Negligencia y omisión institucional</span>
          {showActores ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
        </button>
        {showActores && (
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mt-3 space-y-4">

            {/* Encabezado editorial */}
            <div className="rounded-2xl bg-gradient-to-br from-slate-900 to-gray-900 p-5 text-white">
              <div className="flex items-start gap-3 mb-3">
                <Gavel className="w-6 h-6 text-red-400 flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-heading font-bold text-lg">¿Quiénes son los responsables políticos?</h3>
                  <p className="text-slate-300 text-xs mt-1 leading-relaxed">
                    Las alcantarillas y drenajes ilegales que destruyen el humedal de Xochimilco no son un fenómeno natural.
                    Son el resultado de décadas de <strong className="text-yellow-300">omisión institucional, permisividad política y abandono de la autoridad ambiental</strong>.
                    Los siguientes actores gubernamentales han sido documentados por su inacción ante la crisis.
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-3 mt-4">
                <div className="rounded-xl bg-white/10 p-3 text-center">
                  <p className="text-2xl font-bold text-red-400">{actoresNegativos.length}</p>
                  <p className="text-xs text-slate-300">Actores negativos registrados</p>
                </div>
                <div className="rounded-xl bg-white/10 p-3 text-center">
                  <p className="text-2xl font-bold text-orange-400">+20 años</p>
                  <p className="text-xs text-slate-300">De omisión documentada</p>
                </div>
                <div className="rounded-xl bg-white/10 p-3 text-center">
                  <p className="text-2xl font-bold text-yellow-400">0</p>
                  <p className="text-xs text-slate-300">Sanciones efectivas ejecutadas</p>
                </div>
              </div>
            </div>

            {/* Actores cargados de BD */}
            {actoresNegativos.length === 0 ? (
              <p className="text-sm text-muted-foreground text-center py-8">Cargando actores...</p>
            ) : (
              <div className="space-y-3">
                {actoresNegativos.map((actor) => (
                  <motion.div
                    key={actor.id}
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="rounded-2xl border-2 border-red-200 bg-gradient-to-br from-red-50 to-orange-50 overflow-hidden"
                  >
                    {/* Header del actor */}
                    <button
                      onClick={() => setExpandedActor(expandedActor === actor.id ? null : actor.id)}
                      className="w-full flex items-start justify-between gap-3 px-5 py-4 text-left hover:bg-red-100/40 transition-colors"
                    >
                      <div className="flex items-start gap-3 flex-1">
                        <div className="w-10 h-10 rounded-full bg-red-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <Building2 className="w-5 h-5 text-white" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex flex-wrap items-center gap-2 mb-1">
                            <h4 className="font-heading font-bold text-sm text-red-900 leading-snug">{actor.name}</h4>
                            <Badge className="bg-red-600 text-white text-xs border-0 flex-shrink-0">❌ Negativo</Badge>
                          </div>
                          {actor.organization && (
                            <p className="text-xs text-red-700 font-semibold">{actor.organization}</p>
                          )}
                          <p className="text-xs text-foreground/60 mt-1 line-clamp-2 leading-relaxed">
                            {actor.description?.split('\n')[0]}
                          </p>
                        </div>
                      </div>
                      <div className="flex-shrink-0 mt-1">
                        {expandedActor === actor.id
                          ? <ChevronUp className="w-4 h-4 text-red-600" />
                          : <ChevronDown className="w-4 h-4 text-red-600" />}
                      </div>
                    </button>

                    {/* Descripción expandida */}
                    <AnimatePresence>
                      {expandedActor === actor.id && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className="overflow-hidden"
                        >
                          <div className="px-5 pb-5 border-t border-red-200">
                            <div className="mt-4 bg-white/70 rounded-xl p-4 border border-red-100">
                              <pre className="text-xs text-foreground/80 leading-relaxed whitespace-pre-wrap font-sans">
                                {actor.description}
                              </pre>
                            </div>
                            {actor.media_urls?.length > 0 && (
                              <div className="grid grid-cols-3 gap-2 mt-3">
                                {actor.media_urls.slice(0, 6).map((url, i) => (
                                  <img key={i} src={url} alt="" className="w-full h-20 object-cover rounded-lg border border-red-200" />
                                ))}
                              </div>
                            )}
                            <div className="mt-3 flex items-center gap-2">
                              <span className="text-xs text-muted-foreground">
                                Registrado: {new Date(actor.created_date).toLocaleDateString('es-MX')}
                              </span>
                              <Link to="/actores" className="ml-auto">
                                <button className="text-xs text-red-700 font-semibold hover:underline flex items-center gap-1">
                                  Ver en directorio completo <ExternalLink className="w-3 h-3" />
                                </button>
                              </Link>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                ))}
              </div>
            )}

            {/* CTA */}
            <div className="rounded-2xl bg-red-700 p-4 text-white text-center">
              <p className="text-sm font-semibold mb-1">¿Conoces a otro responsable político?</p>
              <p className="text-red-200 text-xs mb-3">Registra actores negativos con evidencia documentada para que queden en el expediente público.</p>
              <Link to="/actores">
                <button className="px-5 py-2 rounded-xl bg-white text-red-700 font-bold text-sm hover:bg-red-50 transition-colors">
                  ➕ Agregar actor responsable
                </button>
              </Link>
            </div>
          </motion.div>
        )}
      </div>

      {/* Marco legal */}
      <div>
        <button
          onClick={() => setShowLegal(!showLegal)}
          className="w-full flex items-center justify-between px-5 py-3 rounded-2xl bg-gradient-to-r from-red-700 to-red-800 text-white font-bold hover:from-red-800 hover:to-red-900 transition-all"
        >
          <span className="flex items-center gap-2"><Scale className="w-5 h-5" /> ⚖️ Marco legal — Delitos ambientales tipificados</span>
          {showLegal ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
        </button>
        {showLegal && (
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mt-3 space-y-3">
            <div className="rounded-xl bg-red-50 border border-red-200 p-4 text-sm text-red-800">
              <p className="font-bold mb-1">⚠️ Aviso legal — Información de interés público</p>
              <p className="text-xs leading-relaxed">El siguiente análisis es de carácter educativo e informativo, basado en legislación vigente y documentación científica pública. Su objetivo es informar a la ciudadanía sobre los instrumentos legales disponibles para la defensa del humedal de Xochimilco y su biodiversidad.</p>
            </div>
            {LEGAL_DELITOS.map((d) => (
              <div key={d.codigo} className={`rounded-2xl border-l-4 p-4 ${d.color}`}>
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div>
                    <span className="text-lg mr-1">{d.flag}</span>
                    <Badge variant="outline" className="text-xs font-mono">{d.codigo}</Badge>
                  </div>
                  <Badge className="text-xs bg-green-600 text-white border-0 flex-shrink-0">Aplicable</Badge>
                </div>
                <h4 className="font-heading font-bold text-sm mb-1">{d.nombre}</h4>
                <p className="text-xs leading-relaxed text-foreground/80 mb-2">{d.descripcion}</p>
                <div className="grid sm:grid-cols-2 gap-2 text-xs">
                  <div className="rounded-lg bg-white/60 p-2 border border-border/30">
                    <p className="font-bold text-muted-foreground mb-0.5">Sanción</p>
                    <p>{d.pena}</p>
                  </div>
                  <div className="rounded-lg bg-white/60 p-2 border border-border/30">
                    <p className="font-bold text-muted-foreground mb-0.5">Aplicación</p>
                    <p>{d.aplicacion}</p>
                  </div>
                </div>
              </div>
            ))}

            {/* CTA Demanda */}
            <div className="rounded-2xl bg-gradient-to-r from-red-900 to-red-800 p-5 text-white">
              <h3 className="font-heading text-lg font-bold mb-2">🏛️ ¿Cómo presentar una demanda ambiental?</h3>
              <div className="grid sm:grid-cols-2 gap-3 text-xs">
                {[
                  { inst: 'PROFEPA', desc: 'Procuraduría Federal de Protección al Ambiente — denuncias sobre descargas ilegales, daño a hábitat de especies protegidas', url: 'https://www.profepa.gob.mx/innovaportal/v/9199/1/mx/12_que_puedes_denunciar.html' },
                  { inst: 'CONAGUA', desc: 'Comisión Nacional del Agua — denuncias por descargas no autorizadas a cuerpos de agua nacionales', url: 'https://www.gob.mx/conagua' },
                  { inst: 'Fiscalía Ambiental CDMX', desc: 'Para delitos cometidos en territorio de la Ciudad de México, incluyendo Xochimilco y Tláhuac', url: '#' },
                  { inst: 'Secretaría del CBD', desc: 'Para incumplimientos del Convenio sobre Diversidad Biológica — nivel internacional', url: 'https://www.cbd.int' },
                ].map(i => (
                  <div key={i.inst} className="rounded-xl bg-white/15 p-3 border border-white/20">
                    <p className="font-bold mb-1">{i.inst}</p>
                    <p className="text-white/80 leading-relaxed">{i.desc}</p>
                    {i.url !== '#' && (
                      <a href={i.url} target="_blank" rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-yellow-300 hover:text-yellow-200 mt-1">
                        Ir al sitio <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </div>

      {/* Fuente */}
      <div className="rounded-xl bg-muted/40 p-4 border border-border/40 text-xs text-muted-foreground">
        <p className="font-semibold mb-1">📚 Fuentes y referencias</p>
        <ul className="space-y-0.5 list-disc list-inside">
          <li>UNAM — Census de descargas visibles en canales de Xochimilco (116km, 1,373 puntos)</li>
          <li>CONAGUA — Estructura de drenaje CDMX y colectores regionales</li>
          <li>INEGI — Censos de población 2000, 2010, 2020 — Xochimilco, Tláhuac, Milpa Alta, Valle de Chalco, Chalco, Ixtapaluca</li>
          <li>SEMARNAT — Sitio RAMSAR 1363 — Sistema Lagunar Ejido de Xochimilco y San Gregorio Atlapulco</li>
          <li>CIMA A.C. — Santuario Ajolote — Monitoreo de calidad del agua 2019–2024</li>
          <li>Moreno Gaytan Silvia Iveth — Mapa de asentamientos Ixtapaluca–Valle de Chalco (2013–2015)</li>
          <li>Tesis hidráulicas UNAM — Estudios de drenaje y colectores en la cuenca lacustre del Valle de México</li>
        </ul>
      </div>
    </div>
  );
}