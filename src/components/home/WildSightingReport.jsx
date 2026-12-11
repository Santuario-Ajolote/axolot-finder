import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Calendar, Clock, Users, Building2, ChevronDown, ChevronUp, ShieldAlert, Lock, Video, Camera, FileText, X, Eye } from 'lucide-react';

const PHOTO_URL = 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/960afb553_CELULARAMBYSTOMAMEXICANUM.JPG';
const VIDEO_URL = 'https://media.base44.com/videos/public/6a0001949163ade945a0c48b/250fad56c_SANGREGORIOAJOLOTE.mp4';

const REPORT = {
  title: 'Reporte Técnico de Avistamiento de Ajolote Silvestre',
  subtitle: 'Observación de un individuo compatible con Ambystoma mexicanum en el humedal de San Gregorio Atlapulco, Xochimilco',
  date: '17 de julio de 2026',
  time: 'Aproximadamente 11:00 AM',
  observers: 'CIMA A.C.',
  institution: 'CIMA A.C.',

  resumen: 'Durante actividades rutinarias de mantenimiento dentro del programa de restauración ecológica del Santuario Ajolote A.C., se registró el avistamiento directo de un individuo compatible morfológicamente con Ambystoma mexicanum (ajolote mexicano) en un canal perteneciente al humedal de San Gregorio Atlapulco, Xochimilco.\n\nPor razones de conservación, la ubicación exacta del sitio no será revelada públicamente, debido a la extrema vulnerabilidad de la especie y a la importancia biológica del hallazgo.\n\nEste registro representa un acontecimiento de gran relevancia, considerando que durante los últimos años los reportes de observaciones directas de ajolotes silvestres en Xochimilco han sido extremadamente escasos.',

  antecedentes: 'Desde hace décadas, el ajolote mexicano ha experimentado una disminución drástica de sus poblaciones silvestres como consecuencia de la pérdida de hábitat, la contaminación del agua, la fragmentación del humedal y la presencia de especies invasoras.\n\nDurante los últimos tres años, Santuario Ajolote A.C. ha desarrollado acciones de restauración ecológica mediante la recuperación de chinampas, instalación de biofiltros, rehabilitación del flujo hidrológico y monitoreo permanente de la calidad del agua.\n\nEl presente avistamiento ocurrió precisamente en una de las zonas donde estas acciones de restauración se encuentran más avanzadas.',

  narracion: 'El avistamiento ocurrió durante la etapa final del ciclo agrícola, mientras el equipo realizaba labores de mantenimiento preventivo en las bombas sumergibles utilizadas para el sistema de riego de las chinampas restauradas.\n\nEn ese momento, el agua presentaba condiciones de alta transparencia y excelente calidad, resultado del funcionamiento continuo de la red de biofiltros instalada en la zona.\n\nMientras se desarrollaban las labores de limpieza, uno de los integrantes del equipo observó un reflejo oscuro muy cerca de la orilla del canal.\n\nAl aproximarnos cuidadosamente para identificar el organismo, se confirmó la presencia de un ajolote descansando entre un conjunto de ramas sumergidas que formaban una especie de refugio natural o "cama" de material vegetal.\n\nEl individuo permanecía prácticamente inmóvil, flotando suavemente sobre la estructura vegetal.\n\nDurante aproximadamente un minuto fue posible observarlo y documentarlo mediante video sin realizar ningún tipo de manipulación o contacto físico.\n\nAl percibir nuestra presencia, el organismo descendió lentamente hacia el fondo del apantle, desapareciendo entre la vegetación acuática.\n\nEn ningún momento se intentó capturarlo ni alterar su comportamiento natural.',

  ejemplar: [
    'Longitud estimada entre 15 y 16 centímetros.',
    'Coloración dorsal predominantemente negra.',
    'Cuerpo robusto.',
    'Cola comprimida lateralmente.',
    'Branquias externas visibles.',
    'Comportamiento tranquilo y sin signos aparentes de estrés antes de detectar la presencia humana.',
  ],

  importancia: 'Este avistamiento representa un hallazgo de gran relevancia para las acciones de conservación desarrolladas en San Gregorio Atlapulco.\n\nEl registro coincide con una zona donde durante los últimos años se han concentrado esfuerzos de restauración ecológica, incluyendo:\n\n• Restauración de chinampas.\n• Recuperación del flujo hidrológico.\n• Instalación de biofiltros.\n• Mejoramiento de la calidad del agua.\n• Monitoreo permanente del ecosistema.\n\nAunque un solo registro no permite inferir el estado poblacional de la especie, sí constituye un indicador alentador de que las condiciones del hábitat podrían estar favoreciendo nuevamente la presencia de ajolotes silvestres.',

  conservacion: 'Debido al alto valor ecológico del hallazgo y a la situación crítica del ajolote mexicano, la ubicación exacta del sitio permanecerá estrictamente confidencial.\n\nLa divulgación pública de esta información podría incrementar el riesgo de extracción ilegal, perturbación del hábitat o afectaciones derivadas de visitas no controladas.\n\nPor esta razón, cualquier investigación futura deberá desarrollarse bajo protocolos científicos y de conservación que prioricen el bienestar de la especie.',

  conclusion: 'El presente registro constituye una evidencia visual de la presencia de un individuo compatible con Ambystoma mexicanum dentro del humedal de San Gregorio Atlapulco, en una zona donde se desarrollan acciones continuas de restauración ecológica.\n\nMás allá del hallazgo en sí, esta observación refuerza la hipótesis de que la recuperación de la calidad del agua, la restauración de las chinampas y la rehabilitación del flujo hidrológico pueden contribuir a la recuperación del hábitat natural del ajolote mexicano.\n\nEl monitoreo permanente permitirá evaluar si este avistamiento corresponde a un individuo aislado o representa un indicio de recuperación de la población silvestre en esta zona del humedal.',
};

const SECTIONS = [
  { key: 'resumen', label: 'Resumen' },
  { key: 'antecedentes', label: 'Antecedentes' },
  { key: 'narracion', label: 'Narración de los hechos' },
  { key: 'ejemplar', label: 'Descripción del ejemplar observado' },
  { key: 'importancia', label: 'Importancia del registro' },
  { key: 'conservacion', label: 'Consideraciones de conservación' },
  { key: 'conclusion', label: 'Conclusión' },
];

export default function WildSightingReport() {
  const [isOpen, setIsOpen] = useState(false);
  const [openSection, setOpenSection] = useState('resumen');

  return (
    <>
      {/* ═══ BOTÓN GRANDE QUE ABRE EL MODAL ═══ */}
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => setIsOpen(true)}
        className="w-full relative overflow-hidden rounded-3xl shadow-2xl group"
      >
        <img
          src={PHOTO_URL}
          alt="Avistamiento de ajolote silvestre"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-950/95 via-emerald-900/80 to-emerald-900/50" />
        <div className="relative z-10 px-6 sm:px-10 py-8 sm:py-10 text-left flex flex-col sm:flex-row items-center gap-6">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-3">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-3 w-3 bg-amber-400" />
              </span>
              <span className="text-amber-300 text-xs font-black uppercase tracking-widest">Nota de Importancia Crítica</span>
            </div>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-white leading-tight mb-2">
              Avistamiento de Ajolote Silvestre Confirmado
            </h2>
            <p className="text-emerald-100 text-sm sm:text-base leading-relaxed mb-3">
              Primer registro documentado en video de un individuo compatible con <em>Ambystoma mexicanum</em> en el humedal de San Gregorio Atlapulco, Xochimilco.
            </p>
            <div className="flex flex-wrap items-center gap-3 text-xs text-emerald-200">
              <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> 17 de julio de 2026</span>
              <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" /> San Gregorio Atlapulco</span>
              <span className="flex items-center gap-1"><Building2 className="w-3.5 h-3.5" /> CIMA A.C.</span>
            </div>
          </div>
          <div className="flex-shrink-0 flex flex-col items-center gap-2">
            <div className="w-16 h-16 rounded-full bg-amber-400 group-hover:bg-amber-300 flex items-center justify-center shadow-lg transition-colors">
              <Eye className="w-7 h-7 text-amber-950" />
            </div>
            <span className="text-amber-300 text-xs font-bold uppercase tracking-wider">Ver Reporte</span>
          </div>
        </div>
      </motion.button>

      {/* ═══ MODAL / PESTAÑA ═══ */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm flex items-start justify-center p-2 sm:p-4 overflow-y-auto"
          >
            <motion.div
              initial={{ scale: 0.95, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 30 }}
              transition={{ type: 'spring', damping: 25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl my-4 rounded-3xl overflow-hidden bg-white shadow-2xl"
            >
              {/* Botón cerrar */}
              <button
                onClick={() => setIsOpen(false)}
                className="absolute top-3 right-3 z-50 w-10 h-10 rounded-full bg-black/40 hover:bg-black/60 flex items-center justify-center text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Scrollable content */}
              <div className="max-h-[92vh] overflow-y-auto">
                {/* BANNER */}
                <div className="relative bg-gradient-to-br from-emerald-950 via-emerald-900 to-teal-950 px-6 sm:px-8 py-8 pt-14">
                  <div className="absolute inset-0 opacity-10"
                    style={{ backgroundImage: `url('${PHOTO_URL}')`, backgroundSize: 'cover', backgroundPosition: 'center' }} />
                  <div className="relative z-10">
                    <div className="flex items-center gap-2 mb-3">
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
                      <span className="text-emerald-300 text-xs font-bold uppercase tracking-widest">Santuario Ajolote A.C. · Reporte de Campo</span>
                    </div>
                    <h2 className="font-heading text-2xl sm:text-3xl font-bold text-white leading-tight mb-2">
                      {REPORT.title}
                    </h2>
                    <p className="text-emerald-100 text-sm sm:text-base leading-relaxed">
                      {REPORT.subtitle}
                    </p>
                  </div>
                </div>

                {/* METADATOS */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-px bg-emerald-100/40">
                  {[
                    { icon: Calendar, label: 'Fecha', value: REPORT.date },
                    { icon: Clock, label: 'Hora aprox.', value: REPORT.time },
                    { icon: Users, label: 'Observadores', value: REPORT.observers },
                    { icon: Building2, label: 'Institución', value: REPORT.institution },
                  ].map((m, i) => (
                    <div key={i} className="bg-white px-4 py-3.5">
                      <div className="flex items-center gap-1.5 mb-1">
                        <m.icon className="w-3.5 h-3.5 text-emerald-600" />
                        <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700">{m.label}</span>
                      </div>
                      <p className="text-xs font-semibold text-foreground leading-snug">{m.value}</p>
                    </div>
                  ))}
                </div>

                {/* UBICACIÓN PROTEGIDA */}
                <div className="bg-amber-50 border-y border-amber-200 px-6 py-3 flex items-center gap-3">
                  <Lock className="w-4 h-4 text-amber-600 flex-shrink-0" />
                  <p className="text-xs text-amber-800 font-medium">
                    <strong>Ubicación confidencial:</strong> Por conservación de la especie, la ubicación exacta no será revelada públicamente.
                  </p>
                </div>

                {/* MEDIA — Video vertical + Foto cuadrada */}
                <div className="grid md:grid-cols-2 gap-4 p-4 sm:p-6 bg-emerald-50/30">
                  {/* Video vertical */}
                  <div className="bg-white rounded-xl border border-emerald-100 p-3">
                    <div className="flex items-center gap-2 mb-2">
                      <Video className="w-4 h-4 text-emerald-600" />
                      <span className="text-xs font-bold text-emerald-700">Documentación en video</span>
                    </div>
                    <div className="rounded-lg overflow-hidden border border-emerald-100 bg-black flex items-center justify-center">
                      <video
                        src={VIDEO_URL}
                        controls
                        className="w-full h-full object-contain"
                        style={{ aspectRatio: '9 / 16', maxHeight: '60vh' }}
                        preload="metadata"
                      />
                    </div>
                  </div>

                  {/* Foto cuadrada */}
                  <div className="bg-white rounded-xl border border-emerald-100 p-3">
                    <div className="flex items-center gap-2 mb-2">
                      <Camera className="w-4 h-4 text-emerald-600" />
                      <span className="text-xs font-bold text-emerald-700">Evidencia fotográfica</span>
                    </div>
                    <div className="relative rounded-lg overflow-hidden border border-emerald-100 group">
                      <img
                        src={PHOTO_URL}
                        alt="Ajolote silvestre observado en San Gregorio Atlapulco"
                        className="w-full object-cover"
                        style={{ aspectRatio: '1 / 1' }}
                      />
                      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-3">
                        <p className="text-white text-[10px] font-medium">
                          Ambystoma mexicanum · ~15-16 cm · Coloración dorsal negra
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* SECCIONES COLAPSABLES */}
                <div className="bg-white px-4 sm:px-6 pb-6 space-y-2">
                  {SECTIONS.map((section) => {
                    const isOpenSec = openSection === section.key;
                    return (
                      <div key={section.key} className={`rounded-xl border transition-all ${isOpenSec ? 'border-emerald-300 shadow-md' : 'border-emerald-100'}`}>
                        <button
                          onClick={() => setOpenSection(isOpenSec ? null : section.key)}
                          className="w-full flex items-center justify-between px-4 py-3 text-left"
                        >
                          <span className={`text-sm font-bold ${isOpenSec ? 'text-emerald-700' : 'text-foreground'}`}>
                            {section.label}
                          </span>
                          {isOpenSec ? <ChevronUp className="w-4 h-4 text-emerald-600" /> : <ChevronDown className="w-4 h-4 text-muted-foreground" />}
                        </button>
                        <AnimatePresence>
                          {isOpenSec && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.3 }}
                              className="overflow-hidden"
                            >
                              <div className="px-4 pb-4">
                                {section.key === 'ejemplar' ? (
                                  <ul className="space-y-2">
                                    {REPORT.ejemplar.map((item, i) => (
                                      <li key={i} className="flex items-start gap-2 text-sm text-foreground">
                                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 flex-shrink-0" />
                                        {item}
                                      </li>
                                    ))}
                                  </ul>
                                ) : (
                                  <p className="text-sm text-foreground leading-relaxed whitespace-pre-line">
                                    {REPORT[section.key]}
                                  </p>
                                )}
                                {section.key === 'ejemplar' && (
                                  <p className="text-xs text-muted-foreground italic mt-3 pt-3 border-t border-emerald-100">
                                    Las características observadas son compatibles con un individuo de Ambystoma mexicanum, aunque será necesario un análisis más detallado del material videográfico para realizar una identificación morfológica más precisa.
                                  </p>
                                )}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>

                {/* FOOTER */}
                <div className="bg-emerald-950 px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <FileText className="w-4 h-4 text-emerald-400" />
                    <span className="text-emerald-300 text-xs font-medium">Documento técnico oficial · Santuario Ajolote A.C.</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-emerald-300 text-xs">San Gregorio Atlapulco, Xochimilco · {REPORT.date}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}