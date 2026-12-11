import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, AlertTriangle, Scale, Gavel, MapPin, Video, Image as ImageIcon, ChevronDown, ChevronUp, Trophy } from 'lucide-react';

const FOTOS = [
  { url: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/23f36aca8_arcatierramotoresdegas.JPG', label: 'Motores de gasolina en operación' },
  { url: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/bd46cd17f_arcatierrarecorriddemotor.JPG', label: 'Recorrido de motor en el canal' },
  { url: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/4fcec8d5b_arcatierra2.JPG', label: 'Evidencia fotográfica (1)' },
  { url: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/2f94b2026_arcatierra2.JPG', label: 'Evidencia fotográfica (2)' },
];

const VIDEOS = [
  { url: 'https://media.base44.com/videos/public/6a0001949163ade945a0c48b/3eb6d3d67_WhatsAppVideo2023-07-19at70347PM.mp4', label: 'Video 2023 — Motor en canal protegido' },
  { url: 'https://media.base44.com/videos/public/6a0001949163ade945a0c48b/86a392920_WhatsAppVideo2025-02-06at104723AM.mp4', label: 'Video feb 2025 — Contaminación activa (1)' },
  { url: 'https://media.base44.com/videos/public/6a0001949163ade945a0c48b/dc5a4fb21_WhatsAppVideo2025-02-06at104725AM1.mp4', label: 'Video feb 2025 — Contaminación activa (2)' },
  { url: 'https://media.base44.com/videos/public/6a0001949163ade945a0c48b/68bbad3d4_WhatsAppVideo2025-02-06at104725AM.mp4', label: 'Video feb 2025 — Contaminación activa (3)' },
  { url: 'https://media.base44.com/videos/public/6a0001949163ade945a0c48b/1445ccbdd_WhatsAppVideo2025-06-05at102842AM.mp4', label: 'Video jun 2025 — Estado actual' },
];

const DELITOS = [
  { title: 'Violación a la LGEEPA', desc: 'Opera en Zona Natural Protegida sin cumplir normas ambientales, causando daño al ecosistema.' },
  { title: 'Daño a la biodiversidad', desc: 'Contaminación directa contribuye a la extinción del ajolote y reducción de fauna nativa y migratoria.' },
  { title: 'Contaminación del agua', desc: 'Descarga de hidrocarburos, metales pesados y compuestos tóxicos en los canales de Xochimilco.' },
  { title: 'Posible corrupción', desc: 'Operación ilegal durante 15+ años sugiere actos de corrupción que han permitido la impunidad.' },
  { title: 'Venta ilegal de alcohol', desc: 'Bebidas alcohólicas en modalidad barra libre dentro de la ANP sin permisos correspondientes.' },
];

const CONVENIOS = [
  { name: 'Convenio sobre la Diversidad Biológica (CDB)', desc: 'Art. 8 sobre conservación de ecosistemas directamente vulnerado.' },
  { name: 'Convención de Ramsar', desc: 'Xochimilco es sitio Ramsar. La contaminación viola la obligación de uso racional del humedal.' },
  { name: 'Convención CITES', desc: 'Degradación del hábitat amenaza la supervivencia del ajolote.' },
  { name: 'Convenio de Estocolmo', desc: 'Contaminantes orgánicos persistentes liberados por los motores de gasolina.' },
];

function VideoItem({ video }) {
  const [show, setShow] = useState(false);
  return (
    <div className="rounded-xl overflow-hidden border border-border/50 bg-black/5">
      {!show ? (
        <button onClick={() => setShow(true)}
          className="w-full flex items-center gap-3 px-4 py-3 text-left hover:bg-black/10 transition-colors">
          <span className="w-8 h-8 rounded-full bg-primary/15 flex items-center justify-center flex-shrink-0">
            <Video className="w-4 h-4 text-primary" />
          </span>
          <span className="text-sm font-medium text-foreground">{video.label}</span>
          <span className="ml-auto text-xs text-primary font-medium">▶ Ver</span>
        </button>
      ) : (
        <div>
          <p className="text-xs px-3 py-2 bg-secondary text-muted-foreground font-medium">{video.label}</p>
          <video controls className="w-full max-h-64" autoPlay>
            <source src={video.url} />
          </video>
        </div>
      )}
    </div>
  );
}

export default function DemandaArcaTierra() {
  const [demandaOpen, setDemandaOpen] = useState(false);

  return (
    <div className="space-y-6">

      {/* VICTORIA — Banner principal */}
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
        className="rounded-2xl overflow-hidden shadow-2xl border-2 border-green-400/50"
      >
        <div className="bg-gradient-to-r from-green-700 to-emerald-600 text-white px-6 py-5">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center">
              <Trophy className="w-7 h-7 text-yellow-300" />
            </div>
            <div>
              <p className="text-green-100 text-xs font-medium uppercase tracking-widest">Victoria Legal — Logro Histórico</p>
              <h2 className="font-heading text-2xl font-bold">CIMA A.C. vs. Arca Tierra</h2>
            </div>
          </div>
          <div className="bg-white/15 rounded-xl p-4 mt-3">
            <p className="text-white font-semibold text-base leading-relaxed">
              ✅ Tras la demanda formal de CIMA A.C., la empresa Arca Tierra retiró sus motores de gasolina que contaminaron los canales de Xochimilco durante <strong>más de 15 años</strong>.
            </p>
          </div>
        </div>
      </motion.div>

      {/* Declaración de CIMA */}
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
        className="rounded-2xl border border-primary/20 bg-primary/5 p-5"
      >
        <div className="flex items-start gap-3 mb-3">
          <img src="https://media.base44.com/images/public/6a0001949163ade945a0c48b/32b8deae4_logocircularilustrativotiendavegatalesverde.jpg"
            alt="CIMA A.C." className="w-10 h-10 rounded-full border-2 border-primary/20 flex-shrink-0" />
          <div>
            <p className="font-heading font-bold text-primary">CIMA Comunidad</p>
            <p className="text-xs text-muted-foreground">Acción Legal por el Humedal</p>
          </div>
        </div>
        <blockquote className="text-sm text-foreground leading-relaxed italic border-l-3 border-primary pl-4">
          "La demanda formal contra la contaminación en Xochimilco es crucial para salvar este invaluable humedal. El silencio ante delitos ambientales permite que la degradación continúe, amenazando la biodiversidad, incluyendo al ajolote, y la salud del ecosistema. La acción ciudadana, a través de demandas formales, es esencial para exigir el cumplimiento de las leyes ambientales y proteger este patrimonio natural para las futuras generaciones. <strong>No callar es nuestro deber.</strong>"
        </blockquote>
      </motion.div>

      {/* Estadísticas rápidas */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { n: '15+', l: 'Años de contaminación', c: 'text-destructive' },
          { n: '97+', l: 'Embarcaciones con motor', c: 'text-orange-600' },
          { n: '5:00 AM', l: 'Inicio de operaciones diarias', c: 'text-amber-600' },
          { n: '✅', l: 'Motores retirados', c: 'text-green-600' },
        ].map(s => (
          <div key={s.l} className="rounded-xl bg-card border border-border/50 p-3 text-center">
            <p className={`font-heading font-bold text-2xl ${s.c}`}>{s.n}</p>
            <p className="text-xs text-muted-foreground mt-0.5">{s.l}</p>
          </div>
        ))}
      </div>

      {/* Evidencia fotográfica */}
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
        <div className="flex items-center gap-2 mb-3">
          <ImageIcon className="w-4 h-4 text-muted-foreground" />
          <h3 className="font-heading font-bold text-base">Evidencia fotográfica — Motores en el ANP</h3>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {FOTOS.map((f, i) => (
            <a key={i} href={f.url} target="_blank" rel="noopener noreferrer"
              className="block rounded-xl overflow-hidden border border-border/50 hover:opacity-90 transition-opacity group">
              <img src={f.url} alt={f.label} className="w-full h-36 object-cover group-hover:scale-105 transition-transform duration-300" />
              <p className="text-xs text-center py-1.5 px-2 bg-secondary/50 text-muted-foreground">{f.label}</p>
            </a>
          ))}
        </div>
      </motion.div>

      {/* Videos de evidencia */}
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
        <div className="flex items-center gap-2 mb-3">
          <Video className="w-4 h-4 text-muted-foreground" />
          <h3 className="font-heading font-bold text-base">Videos de evidencia — 2023 a 2025</h3>
        </div>
        <div className="space-y-2">
          {VIDEOS.map((v, i) => <VideoItem key={i} video={v} />)}
        </div>
      </motion.div>

      {/* Texto completo de la demanda — colapsable */}
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}
        className="rounded-2xl border border-destructive/20 bg-card overflow-hidden"
      >
        <button
          onClick={() => setDemandaOpen(v => !v)}
          className="w-full flex items-center gap-4 px-5 py-4 text-left hover:bg-secondary/30 transition-colors"
        >
          <div className="w-10 h-10 rounded-xl bg-destructive/10 flex items-center justify-center flex-shrink-0">
            <Gavel className="w-5 h-5 text-destructive" />
          </div>
          <div className="flex-1">
            <p className="font-heading font-bold text-foreground">Demanda Penal Completa — CIMA A.C. vs. Arca Tierra</p>
            <p className="text-xs text-muted-foreground mt-0.5">Haz clic para leer el documento legal completo</p>
          </div>
          {demandaOpen ? <ChevronUp className="w-4 h-4 text-muted-foreground" /> : <ChevronDown className="w-4 h-4 text-muted-foreground" />}
        </button>

        {demandaOpen && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="overflow-hidden">
            <div className="border-t border-border/50 px-5 py-5 space-y-5">

              {/* Encabezado */}
              <div className="rounded-xl bg-slate-800 text-white p-4">
                <p className="text-xs text-slate-300 uppercase tracking-widest mb-1">Demanda Penal Ambiental</p>
                <p className="font-heading font-bold text-lg">CIMA A.C. vs. ARCA TIERRA</p>
                <p className="text-slate-300 text-xs mt-1">Domicilio: 7WF5+77, Xochimilco, 16043 CDMX · Tel: 55 8739 4078</p>
              </div>

              {/* Hechos */}
              <div>
                <h4 className="font-heading font-bold text-sm text-primary uppercase tracking-wide mb-2">Primero. Hechos</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  CIMA A.C. denuncia la grave y continua contaminación ambiental generada por la empresa "ARCA TIERRA" a través del uso indiscriminado de motores de gasolina en sus operaciones turísticas dentro de la Zona Natural Protegida de Xochimilco y San Gregorio Atlalpulco. Las embarcaciones operan diariamente de 5:00 AM hasta su última actividad, con recorridos de 10 a 30 kilómetros. La operación ha sido constante durante al menos <strong>15 años</strong>, causando daño ambiental irreversible y contribuyendo a la extinción del ajolote mexicano (<em>Ambystoma mexicanum</em>).
                </p>
              </div>

              {/* Daños */}
              <div>
                <h4 className="font-heading font-bold text-sm text-destructive uppercase tracking-wide mb-2">Segundo. Daños Ambientales</h4>
                <div className="space-y-2">
                  {[
                    { t: 'Contaminación química', d: 'Hidrocarburos, metales pesados (plomo, mercurio), óxidos de nitrógeno y compuestos tóxicos que envenenan la flora y fauna acuática.' },
                    { t: 'Contaminación acústica', d: 'El ruido constante genera estrés en la fauna, interfiere con sus patrones de comportamiento y reproducción.' },
                    { t: 'Vibraciones', d: 'Contribuyen a la erosión de las orillas de los canales y a la degradación del hábitat.' },
                    { t: 'Erosión cultural', d: 'La proliferación de tours ha desplazado la actividad tradicional de los remeros de trajinera.' },
                    { t: 'Extinción del Ajolote', d: 'La contaminación es factor determinante en la disminución poblacional y su riesgo de extinción.' },
                  ].map(item => (
                    <div key={item.t} className="flex items-start gap-2 p-2 rounded-lg bg-destructive/5 border border-destructive/10">
                      <AlertTriangle className="w-3.5 h-3.5 text-destructive flex-shrink-0 mt-0.5" />
                      <div>
                        <span className="text-xs font-semibold text-foreground">{item.t}: </span>
                        <span className="text-xs text-muted-foreground">{item.d}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Delitos */}
              <div>
                <h4 className="font-heading font-bold text-sm text-foreground uppercase tracking-wide mb-2">Tercero. Delitos Ambientales</h4>
                <div className="space-y-2">
                  {DELITOS.map(d => (
                    <div key={d.title} className="flex items-start gap-2">
                      <Scale className="w-3.5 h-3.5 text-amber-600 flex-shrink-0 mt-0.5" />
                      <div>
                        <span className="text-xs font-semibold text-foreground">{d.title}: </span>
                        <span className="text-xs text-muted-foreground">{d.desc}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Petición */}
              <div>
                <h4 className="font-heading font-bold text-sm text-primary uppercase tracking-wide mb-2">Quinto. Petición</h4>
                <ol className="space-y-1.5 list-decimal list-inside">
                  {[
                    'Iniciar investigación penal contra Arca Tierra por delitos ambientales.',
                    'Ordenar clausura inmediata de actividades en el ANP hasta subsanar irregularidades.',
                    'Investigar posible corrupción que permitió 15 años de operación ilegal.',
                    'Revisar cumplimiento ambiental de TODAS las empresas con motores en Xochimilco.',
                    'Imponer sanciones administrativas y penales correspondientes.',
                    'Tomar medidas para restauración del ecosistema y protección del ajolote.',
                  ].map((p, i) => (
                    <li key={i} className="text-xs text-muted-foreground">{p}</li>
                  ))}
                </ol>
              </div>

              {/* Convenios internacionales */}
              <div>
                <h4 className="font-heading font-bold text-sm text-foreground uppercase tracking-wide mb-2">Sexto. Violación de Convenios Internacionales</h4>
                <div className="grid sm:grid-cols-2 gap-2">
                  {CONVENIOS.map(c => (
                    <div key={c.name} className="rounded-lg bg-secondary/40 border border-border/50 p-2.5">
                      <p className="text-xs font-semibold text-foreground mb-0.5">{c.name}</p>
                      <p className="text-xs text-muted-foreground">{c.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Conclusión */}
              <div className="rounded-xl bg-gradient-to-r from-primary/10 to-emerald-500/10 border border-primary/20 p-4">
                <p className="text-sm font-semibold text-primary mb-1">Conclusión</p>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  La situación ambiental en Xochimilco es crítica. La contaminación generada por las embarcaciones motorizadas representa una amenaza grave para la biodiversidad y la supervivencia del ajolote mexicano. Es imperativo que las autoridades tomen medidas urgentes y contundentes para detener la degradación del ecosistema y proteger este invaluable patrimonio natural.
                </p>
              </div>

            </div>
          </motion.div>
        )}
      </motion.div>

      {/* Resultado — Victory card */}
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
        className="rounded-2xl border-2 border-green-400/60 bg-green-50 p-5"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
          <div>
            <p className="font-heading font-bold text-green-800 text-base mb-1">Resultado: Victoria para el Humedal</p>
            <p className="text-sm text-green-700 leading-relaxed">
              Gracias a la presión legal y ciudadana de CIMA A.C., la empresa Arca Tierra retiró sus motores de gasolina de los canales del ANP de Xochimilco. Este logro representa el fin de <strong>15 años de contaminación activa</strong> y demuestra que la acción ciudadana organizada puede proteger el ecosistema y al ajolote mexicano.
            </p>
            <div className="flex items-center gap-2 mt-3">
              <MapPin className="w-3.5 h-3.5 text-green-600" />
              <p className="text-xs text-green-700 font-medium">ANP Xochimilco y San Gregorio Atlalpulco — protegida</p>
            </div>
          </div>
        </div>
      </motion.div>

    </div>
  );
}