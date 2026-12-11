import React from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, MapPin, ExternalLink, ShieldAlert, EyeOff } from 'lucide-react';

const FOTO = 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/3857a6f9d_generated_image.png';

export default function DenunciaHero({ total = 0, conUbicacion = 0 }) {
  return (
    <section className="px-4 pb-2 pt-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="relative overflow-hidden rounded-3xl border border-destructive/25 shadow-2xl">
          <div className="relative">
            <img
              src={FOTO}
              alt="Canal del humedal de Xochimilco con descarga de agua contaminada"
              className="h-[190px] w-full object-cover object-center sm:h-[240px]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/60 to-black/10" />
            <div className="absolute inset-x-0 top-0 flex flex-wrap items-center justify-between gap-2 p-4">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-destructive px-2.5 py-1 text-[10px] font-black uppercase tracking-[0.14em] text-white">
                <AlertTriangle className="h-3 w-3" /> Denuncia ciudadana
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-black/50 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-white backdrop-blur-sm">
                <EyeOff className="h-3 w-3" /> Puedes denunciar de forma anónima
              </span>
            </div>
          </div>

          <div className="relative z-10 -mt-14 px-3 sm:px-6">
            <div className="rounded-2xl bg-foreground p-4 shadow-xl ring-1 ring-white/10 sm:p-7">
              <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
                <p className="text-[10px] font-black uppercase tracking-[0.26em] text-red-400">
                  Reporte de incidencia ambiental · Xochimilco y San Gregorio Atlapulco
                </p>
                <h1 className="mt-2 font-heading text-3xl font-bold leading-[1.02] text-background sm:text-5xl">
                  El humedal no puede denunciar solo
                  <span className="mt-1 block text-base font-medium text-amber-300 sm:text-2xl">
                    Documenta, publica y comparte lo que está pasando
                  </span>
                </h1>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-background/80 sm:text-base">
                  Drenajes abiertos, descargas químicas, tala, invasión de suelo o maltrato animal: súbelo con
                  fotos y ubicación al mapa público. Cada reporte se vuelve evidencia, presión social y
                  expediente para las autoridades.
                </p>
              </motion.div>

              <div className="mt-4 flex flex-wrap gap-2">
                <span className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold text-background">
                  <ShieldAlert className="h-3.5 w-3.5 text-red-400" />
                  <strong className="text-base font-black">{total}</strong> incidencias registradas
                </span>
                <span className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold text-background">
                  <MapPin className="h-3.5 w-3.5 text-amber-300" />
                  <strong className="text-base font-black">{conUbicacion}</strong> con ubicación en el mapa
                </span>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <a
                  href="#denuncia-form"
                  className="inline-flex h-11 items-center gap-2 rounded-xl bg-destructive px-5 text-sm font-bold text-white shadow-lg transition-colors hover:bg-destructive/90"
                >
                  <AlertTriangle className="h-4 w-4" /> Levantar denuncia
                </a>
                <a
                  href="https://www.profepa.gob.mx/innovaportal/v/9199/1/mx/12_que_puedes_denunciar.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center gap-2 rounded-xl border border-white/35 px-5 text-sm font-bold text-background transition-colors hover:bg-white/10"
                >
                  <ExternalLink className="h-4 w-4" /> Denunciar en PROFEPA
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}