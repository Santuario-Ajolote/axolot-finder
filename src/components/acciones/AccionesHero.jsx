import React from 'react';
import { motion } from 'framer-motion';
import { Sprout, Droplets, Dna, Megaphone, Scale, Sailboat } from 'lucide-react';
import DonationButton from '@/components/donations/DonationButton';

const PHOTOS = {
  hero: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/165dbce81_canaldelossabinos.jpeg',
  chinampa: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/739b5d0df_chinamparestaurada3.jpg',
  biofiltro: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/706105189_biofiltrossangregorio.JPG',
  comunidad: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/e180b6270_accioncomunitariadecolectadechilechicuaroteen5chinampas.jpeg',
  ajolote: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/a5dcb4803_ajoloteresponsable.jpeg',
  chinampero: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/f488d6416_chinampaychinamperoconsuobramaestrafotoprincipal.jpg',
  brigadas: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/0ad936823_entregadekitsagricolasparacempa.jpg',
};

const FRENTES = [
  { icon: Sprout, label: '7 chinampas rescatadas' },
  { icon: Droplets, label: 'Red de biofiltros' },
  { icon: Dna, label: 'Reproducción histórica' },
  { icon: Sailboat, label: 'Turismo comunitario' },
  { icon: Scale, label: 'Defensa legal del ANP' },
  { icon: Megaphone, label: 'La Voz del Humedal' },
];

const COLLAGE = [
  { url: PHOTOS.chinampa, label: 'Restauración' },
  { url: PHOTOS.biofiltro, label: 'Biofiltros' },
  { url: PHOTOS.comunidad, label: 'Comunidad' },
  { url: PHOTOS.ajolote, label: 'Ajolote' },
  { url: PHOTOS.chinampero, label: 'Chinamperos' },
  { url: PHOTOS.brigadas, label: 'Brigadas' },
];

export default function AccionesHero() {
  return (
    <section className="px-4 pb-2 pt-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="overflow-hidden rounded-3xl border border-emerald-200/60 shadow-2xl"
        >
          {/* Fotografía superior */}
          <div className="relative">
            <img
              src={PHOTOS.hero}
              alt="Canal de los Sabinos en Xochimilco"
              className="h-[200px] w-full object-cover object-center sm:h-[250px]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/70 to-primary/20" />
            <div className="absolute inset-0 flex items-start justify-between gap-2 p-4">
              <span className="rounded-full bg-emerald-500 px-2.5 py-1 text-[10px] font-black uppercase tracking-[0.16em] text-emerald-950">
                Acciones 2026
              </span>
              <span className="rounded-full bg-black/45 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-white backdrop-blur-sm">
                Santuario Ajolote · CIMA A.C.
              </span>
            </div>
          </div>

          {/* Bloque de texto sobre fondo sólido: siempre legible */}
          <div className="relative z-10 -mt-14 px-3 sm:px-6">
            <div className="rounded-2xl bg-primary p-4 shadow-xl ring-1 ring-white/15 sm:p-7">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.15 }}
              >
                <h1 className="font-heading text-3xl font-bold leading-[1.02] text-primary-foreground sm:text-5xl lg:text-6xl">
                  Acciones 2026
                  <span className="mt-1 block text-base font-medium text-accent sm:text-2xl lg:text-3xl">
                    Diez frentes, un solo humedal
                  </span>
                </h1>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-primary-foreground/85 sm:text-base">
                  Restauración ecológica, biofiltros, reproducción, economía circular, turismo comunitario,
                  defensa legal y comunicación local: todo lo que está en marcha este año en Xochimilco y
                  San Gregorio Atlapulco, y cómo puedes sumarte.
                </p>
              </motion.div>

              <div className="mt-4 flex flex-wrap gap-2">
                {FRENTES.map((f, i) => (
                  <span
                    key={i}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-2.5 py-1 text-[10px] font-semibold text-primary-foreground sm:text-xs"
                  >
                    <f.icon className="h-3 w-3" />
                    {f.label}
                  </span>
                ))}
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <DonationButton
                  label="Ayuda a la lucha"
                  className="h-11 rounded-xl bg-amber-500 px-6 text-sm font-bold text-amber-950 shadow-lg hover:bg-amber-400"
                />
              </div>
            </div>
          </div>

          {/* Cinta de fotos */}
          <div className="mt-3 grid grid-cols-3 gap-0.5 bg-emerald-950 p-0.5 sm:grid-cols-6">
            {COLLAGE.map((img, i) => (
              <div key={i} className="group relative aspect-square overflow-hidden">
                <img
                  src={img.url}
                  alt={img.label}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition-colors group-hover:bg-black/40">
                  <span className="text-[9px] font-bold text-white opacity-0 transition-opacity group-hover:opacity-100 sm:text-[10px]">
                    {img.label}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}