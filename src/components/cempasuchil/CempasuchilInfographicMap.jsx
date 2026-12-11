import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  ChevronRight, Skull, Sparkles, Flower2,
} from 'lucide-react';
import { META } from '@/lib/cempasuchilContent';
import {
  FlorCempasuchil, CalaveritaFlor, DocumentoFloral, EdificioFloral,
  FrascoFloral, SolCempasuchil, CalaveritaToxica, HojaCalaverita,
  MonedaFloral, RamoCalaverita, LibroFloral,
} from '@/components/cempasuchil/CempasuchilFloralIcons';

const NODES = [
  { id: 'resumen', label: 'Introducción', icon: FlorCempasuchil, color: 'purple' },
  { id: 'biopirateria', label: 'Biopiratería', icon: CalaveritaFlor, color: 'amber' },
  { id: 'patentes', label: 'Patentes', icon: DocumentoFloral, color: 'purple' },
  { id: 'empresas', label: 'Empresas', icon: EdificioFloral, color: 'amber' },
  { id: 'insumos', label: 'Insumos y Kits', icon: FrascoFloral, color: 'purple' },
  { id: 'produccion', label: 'Producción 2026', icon: SolCempasuchil, color: 'amber' },
  { id: 'toxicologia', label: 'Toxicología', icon: CalaveritaToxica, color: 'purple' },
  { id: 'ecotoxicologia', label: 'Ecotoxicología', icon: HojaCalaverita, color: 'amber' },
  { id: 'investigacion-economica', label: 'Invest. Económica', icon: MonedaFloral, color: 'purple' },
  { id: 'conclusion-general', label: 'Conclusión General', icon: RamoCalaverita, color: 'amber' },
  { id: 'bibliografia', label: 'Bibliografía', icon: LibroFloral, color: 'purple' },
];

const colorMap = {
  purple: { bg: 'bg-purple-200', text: 'text-purple-800', ring: 'ring-purple-400', dot: 'bg-purple-600' },
  amber: { bg: 'bg-amber-200', text: 'text-amber-800', ring: 'ring-amber-400', dot: 'bg-amber-500' },
};

const HERO_IMAGES = [
  {
    src: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/daadc9032_Cempaschilbajoescrutinioeditorial.png',
    alt: 'Cempasúchil bajo escrutinio editorial',
    caption: 'Biopiratería: ¿para quién es el beneficio real?',
  },
  {
    src: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/7086e11a9_produccionviverossanluisxochimiloc.jpg',
    alt: 'Producción en viveros de San Luis, Xochimilco',
    caption: 'Producción en viveros de San Luis, Xochimilco',
  },
  {
    src: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/19c8d2c98_ventademercaodoenxochimiloc.jpg',
    alt: 'Venta de mercado en Xochimilco',
    caption: 'Venta de mercado en Xochimilco',
  },
];

const FLOWER_BG = 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/daadc9032_Cempaschilbajoescrutinioeditorial.png';

export default function CempasuchilInfographicMap({ onNavigate }) {
  return (
    <header className="relative overflow-hidden bg-gradient-to-br from-purple-950 via-purple-900 to-amber-900 text-white">
      {/* Flor de cempasúchil de fondo */}
      <div className="absolute inset-0">
        <img
          src={FLOWER_BG}
          alt=""
          className="w-full h-full object-cover opacity-20"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-purple-950/80 via-purple-900/70 to-amber-900/80" />
      </div>

      {/* Patrón de fondo sutil */}
      <div className="absolute inset-0 opacity-[0.05]">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="infogrid" width="32" height="32" patternUnits="userSpaceOnUse">
              <path d="M 32 0 L 0 0 0 32" fill="none" stroke="white" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#infogrid)" />
        </svg>
      </div>

      {/* Flores decorativas Día de Muertos */}
      <Flower2 className="absolute -top-8 -right-8 w-48 h-48 text-amber-400/15" strokeWidth={0.5} />
      <Flower2 className="absolute -bottom-12 -left-12 w-56 h-56 text-purple-300/15" strokeWidth={0.5} />
      <Sparkles className="absolute top-1/4 left-4 w-8 h-8 text-amber-300/20" />
      <Sparkles className="absolute bottom-1/3 right-6 w-10 h-10 text-purple-300/20" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
        {/* Encabezado */}
        <div className="text-center mb-8">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-1.5 bg-amber-400/30 text-amber-100 text-[10px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-full mb-4 border border-amber-300/50"
          >
            <Skull className="w-3 h-3" /> Observatorio Cempasúchil · Día de Muertos 2026
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold mb-3 leading-tight"
          >
            Cempasúchil: <span className="text-amber-300">Biopiratería</span> y Soberanía Genética
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-white/80 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed"
          >
            {META.subtitulo}
          </motion.p>
        </div>

        {/* Tira de fotografías */}
        <div className="grid grid-cols-3 gap-2 sm:gap-3 mb-10">
          {HERO_IMAGES.map((img, i) => (
            <motion.figure
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.25 + i * 0.1 }}
              className="relative rounded-xl overflow-hidden border-2 border-amber-400/40 shadow-lg aspect-[4/3]"
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <figcaption className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-purple-950/90 via-purple-950/40 to-transparent px-2 py-1.5">
                <p className="text-[9px] sm:text-[10px] text-amber-100 font-medium leading-tight">{img.caption}</p>
              </figcaption>
            </motion.figure>
          ))}
        </div>

        {/* Mapa visual de secciones */}
        <div className="relative">
          <h2 className="text-center text-xs font-bold uppercase tracking-wider text-amber-200/80 mb-6">
            Mapa de la Investigación · Toca un nodo para navegar
          </h2>

          <div className="grid grid-cols-4 sm:grid-cols-6 lg:grid-cols-11 gap-2 sm:gap-3 relative">
            {NODES.map((node, i) => {
              const c = colorMap[node.color];
              const Icon = node.icon;
              return (
                <motion.button
                  key={node.id}
                  onClick={() => onNavigate(node.id)}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + i * 0.04 }}
                  whileHover={{ scale: 1.08, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="group flex flex-col items-center gap-1.5 text-center"
                >
                  <div className={`relative w-11 h-11 sm:w-12 sm:h-12 rounded-xl ${c.bg} ${c.text} flex items-center justify-center ring-2 ${c.ring} ring-offset-2 ring-offset-purple-950 transition-all group-hover:shadow-lg`}>
                    <Icon className="w-5 h-5" />
                    <span className={`absolute -top-1 -right-1 w-4 h-4 rounded-full ${c.dot} text-white text-[8px] font-bold flex items-center justify-center ring-2 ring-purple-950`}>
                      {i + 1}
                    </span>
                  </div>
                  <span className="text-[9px] sm:text-[10px] font-medium text-white/85 leading-tight max-w-[4.5rem]">
                    {node.label}
                  </span>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Botón periodístico de acceso al reportaje */}
        <div className="mt-10 flex justify-center">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            <Link to="/ciencia-mexicana-cempasuchil" className="group relative inline-flex flex-col items-center gap-0.5 px-6 py-2.5 rounded-lg bg-amber-400 text-purple-950 font-bold shadow-xl shadow-amber-900/40 border border-amber-300 hover:bg-amber-300 transition-colors max-w-sm">
              <span className="text-[9px] uppercase tracking-[0.2em] text-purple-800/70 font-semibold">Anexo informativo</span>
              <span className="text-sm font-heading leading-tight text-center">México y su papel científico en la floricultura del cempasúchil</span>
              <span className="flex items-center gap-1 text-[10px] text-purple-700 font-medium mt-0.5">
                <ChevronRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                Investigación completa
              </span>
            </Link>
          </motion.div>
        </div>
      </div>
    </header>
  );
}