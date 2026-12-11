import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ShieldCheck, BadgeCheck, Droplets, Trees, FileText, Coins } from 'lucide-react';
import DonationButton from '@/components/donations/DonationButton';
import TransparenciaDonativo from './TransparenciaDonativo';

const IMAGES = {
  ajolote: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/26df90e29_Ajolotejpg.jpg',
  chinampa: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/739b5d0df_chinamparestaurada3.jpg',
  biofiltro: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/706105189_biofiltrossangregorio.JPG',
  antes: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/b46138a2c_chinampaantesdelarestauracion.jpg',
  chinampero: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/f488d6416_chinampaychinamperoconsuobramaestrafotoprincipal.jpg',
  comunidad: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/e180b6270_accioncomunitariadecolectadechilechicuaroteen5chinampas.jpeg',
  brigadas: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/0ad936823_entregadekitsagricolasparacempa.jpg',
  ajoloteVivo: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/a5dcb4803_ajoloteresponsable.jpeg',
};

const PILLS = [
  { icon: ShieldCheck, label: 'Pago seguro con Stripe' },
  { icon: Droplets, label: 'Biofiltros y agua' },
  { icon: Trees, label: 'Chinampas restauradas' },
  { icon: FileText, label: 'Informes públicos' },
];

const COLLAGE = [
  { url: IMAGES.chinampa, label: 'Chinampa viva' },
  { url: IMAGES.biofiltro, label: 'Biofiltro' },
  { url: IMAGES.antes, label: 'Restauración' },
  { url: IMAGES.chinampero, label: 'Chinamperos' },
  { url: IMAGES.comunidad, label: 'Comunidad' },
  { url: IMAGES.brigadas, label: 'Brigadas' },
  { url: IMAGES.ajoloteVivo, label: 'Ajolote' },
];

export default function DonacionBanner() {
  return (
    <section className="py-6 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center gap-2 mb-3">
          <span className="w-2 h-5 bg-amber-500 rounded-full animate-pulse" />
          <span className="text-[11px] font-bold uppercase tracking-widest text-amber-700">
            Donativos · CIMA A.C. sin fines de lucro
          </span>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative rounded-3xl overflow-hidden shadow-2xl border border-amber-200/60"
        >
          {/* Hero background image */}
          <div className="relative">
            <img
              src={IMAGES.ajolote}
              alt="Ajolote mexicano en los canales de Xochimilco"
              className="w-full h-[260px] sm:h-[340px] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/55 to-black/15" />

            <div className="absolute inset-0 flex flex-col justify-end p-5 sm:p-8">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
              >
                <span className="inline-flex items-center gap-1 rounded-full bg-amber-500 px-2.5 py-0.5 text-[10px] font-black uppercase tracking-[0.12em] text-amber-950">
                  <BadgeCheck className="w-3 h-3" /> CIMA A.C. · Nadie recibe utilidades
                </span>
                <h2 className="mt-2 font-heading text-2xl sm:text-4xl font-bold text-white leading-tight drop-shadow-lg">
                  Ayúdanos a continuar la lucha
                  <span className="block text-amber-300 text-lg sm:text-2xl">por el ajolote y el humedal</span>
                </h2>
                <p className="mt-2 text-white/85 text-sm sm:text-base max-w-lg leading-relaxed drop-shadow">
                  Cada peso se reinvierte en biofiltros, chinampas restauradas, reproducción y defensa legal del
                  humedal de Xochimilco. Todo queda documentado en informes públicos.
                </p>
              </motion.div>

              <div className="flex flex-wrap gap-2 mt-3">
                {PILLS.map((p, i) => (
                  <span
                    key={i}
                    className="inline-flex items-center gap-1.5 text-[10px] sm:text-xs font-semibold text-white bg-white/15 backdrop-blur-sm px-2.5 py-1 rounded-full border border-white/20"
                  >
                    <p.icon className="w-3 h-3" />
                    {p.label}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3 mt-4">
                <DonationButton
                  label="Donar ahora"
                  className="h-11 rounded-xl px-6 text-sm font-bold bg-amber-500 text-amber-950 hover:bg-amber-400 shadow-lg"
                />
                <Link
                  to="/cima"
                  className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-white hover:text-amber-300 transition-colors"
                >
                  Conoce a CIMA A.C. <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <p className="mt-2 flex items-center gap-1.5 text-[10px] text-white/70">
                <Coins className="w-3 h-3" /> Donativo de $500 MXN · 10,000 Ajolopesos para tu cuenta
              </p>
            </div>
          </div>

          {/* Transparencia */}
          <div className="bg-card px-4 py-2 sm:px-6">
            <TransparenciaDonativo />
          </div>

          {/* Photo collage strip */}
          <div className="grid grid-cols-4 sm:grid-cols-7 gap-0.5 bg-amber-950 p-0.5">
            {COLLAGE.map((img, i) => (
              <div key={i} className="relative group overflow-hidden aspect-square">
                <img
                  src={img.url}
                  alt={img.label}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                  <span className="text-white text-[9px] sm:text-[10px] font-bold opacity-0 group-hover:opacity-100 transition-opacity">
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