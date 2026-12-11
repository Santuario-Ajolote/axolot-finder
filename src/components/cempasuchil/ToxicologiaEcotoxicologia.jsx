import React from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, FlaskConical, Skull, Microscope, ShieldAlert, Beaker, Droplets, Fish, HeartPulse } from 'lucide-react';
import {
  TOXICOLOGIA_CONCLUSION, TIPOS_CONTACTO, ESTUDIOS_INTERNACIONALES, DICTAMEN_BFR,
  KITS_RIESGOS, CORRECCIONES_OBSERVATORIO, METODOLOGIA_INVESTIGACION,
  RECOMENDACIONES_PREVENTIVAS,
  ECOTOXICOLOGIA_META, ECOTOXICOLOGIA_HIPTESIS, INVESTIGACIONES_CLAVE,
  MODELO_TRANSPORTE, SUELO_RESERVORIO, EVIDENCIA_ORGANOCLORADOS,
  EFECTOS_AGROQUIMICOS, HIPOTESIS_EUTROFIZACION, AMONIO_PH,
  FUNGICIDAS_EFECTOS, HIPOTESIS_AJOLOTE, KITS_MEZCLAS,
  EVIDENCIA_SAN_GREGORIO, PROPUESTA_ECOTOXICOLOGIA,
} from '@/lib/cempasuchilToxicologia';
import { CEMPASUCHIL_IMAGES } from '@/lib/cempasuchilStats';

const riesgoColors = {
  bajo: 'bg-emerald-100 text-emerald-800 border-emerald-200',
  moderado: 'bg-amber-100 text-amber-800 border-amber-200',
  alto: 'bg-red-100 text-red-800 border-red-200',
};

function Subsection({ id, title, icon: Icon, children, className = '' }) {
  return (
    <section id={id} className={`scroll-mt-24 ${className}`}>
      <div className="flex items-center gap-3 mb-5">
        {Icon && (
          <div className="w-10 h-10 rounded-xl bg-rose-100 text-rose-700 flex items-center justify-center flex-shrink-0">
            <Icon className="w-5 h-5" />
          </div>
        )}
        <h3 className="font-heading text-lg sm:text-xl lg:text-2xl font-bold text-foreground">{title}</h3>
      </div>
      {children}
    </section>
  );
}

function EvidenceImage({ src, alt, caption, className = '' }) {
  return (
    <figure className={`rounded-2xl overflow-hidden shadow-lg border-2 border-rose-200 ${className}`}>
      <img src={src} alt={alt} className="w-full h-auto object-cover" loading="lazy" />
      {caption && (
        <figcaption className="p-3 bg-rose-50 text-xs sm:text-sm text-rose-900 leading-relaxed">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

export default function ToxicologiaEcotoxicologia() {
  return (
    <div className="space-y-12">
      {/* ───── TOXICOLOGÍA Y SALUD PÚBLICA ───── */}
      <Subsection id="toxicologia" title="Toxicología y Salud Pública" icon={HeartPulse}>
        <div className="rounded-2xl bg-gradient-to-br from-rose-50 to-orange-50 border-2 border-rose-200 p-5 sm:p-7">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-600 text-white text-[10px] font-bold uppercase tracking-wider mb-3">
            <AlertTriangle className="w-3.5 h-3.5" />
            Anexo de Toxicología Ambiental · Octubre 2026
          </span>
          <h4 className="font-heading text-lg sm:text-2xl font-bold text-rose-900 mb-3">{TOXICOLOGIA_CONCLUSION.titulo}</h4>
          <p className="text-sm sm:text-base text-foreground/80 leading-relaxed mb-3">{TOXICOLOGIA_CONCLUSION.parrafoPrincipal}</p>
          <p className="text-sm text-muted-foreground leading-relaxed">{TOXICOLOGIA_CONCLUSION.parrafoSecundario}</p>
        </div>
      </Subsection>

      {/* Tipos de contacto */}
      <Subsection id="tipos-contacto" title="¿Qué ocurre cuando tocamos u olemos un cempasúchil?" icon={Beaker}>
        <div className="overflow-x-auto rounded-xl border border-border shadow-sm">
          <table className="w-full text-xs sm:text-sm">
            <thead>
              <tr className="bg-rose-50">
                <th className="text-left font-bold text-rose-900 px-3 py-2.5 border-b border-rose-200">Tipo de contacto</th>
                <th className="text-left font-bold text-rose-900 px-3 py-2.5 border-b border-rose-200">Evaluación científica</th>
                <th className="text-left font-bold text-rose-900 px-3 py-2.5 border-b border-rose-200">Riesgo</th>
              </tr>
            </thead>
            <tbody>
              {TIPOS_CONTACTO.map((item, i) => (
                <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-rose-50/30'}>
                  <td className="px-3 py-2.5 border-b border-rose-200 text-foreground align-top font-medium">{item.contacto}</td>
                  <td className="px-3 py-2.5 border-b border-rose-200 text-muted-foreground align-top">{item.evaluacion}</td>
                  <td className="px-3 py-2.5 border-b border-rose-200 align-top">
                    <span className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-bold border ${riesgoColors[item.riesgo]}`}>
                      {item.riesgo}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-muted-foreground mt-3 italic">
          El aroma característico del cempasúchil se debe a compuestos naturales volátiles (ocimenos, limoneno, derivados de tagetona). No es el olor de los fertilizantes ni una prueba de presencia de plaguicidas.
        </p>
      </Subsection>

      {/* Estudios internacionales */}
      <Subsection id="estudios-internacionales" title="Evidencia experimental: residuos en flores destinadas a la venta" icon={Microscope}>
        <div className="grid md:grid-cols-3 gap-4">
          {ESTUDIOS_INTERNACIONALES.map((estudio) => (
            <motion.div
              key={estudio.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="rounded-xl border-2 border-rose-100 bg-white p-4 shadow-sm hover:shadow-md transition-shadow"
            >
              <span className="inline-block px-2 py-0.5 rounded-full bg-rose-100 text-rose-700 text-[9px] font-bold uppercase tracking-wide mb-2">
                {estudio.tipo}
              </span>
              <h5 className="font-bold text-sm text-rose-900 mb-2 leading-tight">{estudio.titulo}</h5>
              <p className="text-xs text-muted-foreground leading-relaxed mb-3">{estudio.descripcion}</p>
              <div className="flex flex-wrap gap-2 mb-2">
                {estudio.estadisticas.map((stat, j) => (
                  <div key={j} className="text-center">
                    <div className="text-lg font-bold text-rose-600">{stat.valor}</div>
                    <div className="text-[9px] text-muted-foreground leading-tight">{stat.etiqueta}</div>
                  </div>
                ))}
              </div>
              <p className="text-[10px] text-muted-foreground italic border-t border-rose-100 pt-2">{estudio.advertencia}</p>
              <p className="text-[10px] text-rose-600 font-semibold mt-1">Fuente: {estudio.fuente}</p>
            </motion.div>
          ))}
        </div>
      </Subsection>

      {/* Dictamen BfR */}
      <Subsection id="dictamen-bfr" title="¿Significa esto que comprar una maceta es peligroso?" icon={ShieldAlert}>
        <div className="rounded-xl border-2 border-amber-200 bg-amber-50 p-5">
          <h5 className="font-bold text-amber-900 mb-2">{DICTAMEN_BFR.titulo}</h5>
          <p className="text-sm text-foreground/80 leading-relaxed mb-3">{DICTAMEN_BFR.texto}</p>
          <p className="text-sm text-amber-900 font-medium leading-relaxed">{DICTAMEN_BFR.conclusion}</p>
        </div>
      </Subsection>

      {/* Kits y riesgos */}
      <Subsection id="kits-riesgos" title="Riesgos específicos con los kits utilizados en Xochimilco" icon={FlaskConical}>
        <div className="space-y-3">
          {KITS_RIESGOS.grupos.map((grupo, i) => (
            <div key={i} className="rounded-xl border border-border bg-card p-4">
              <h5 className="font-bold text-sm text-rose-900 mb-1">{grupo.grupo}</h5>
              <p className="text-xs text-muted-foreground leading-relaxed">{grupo.descripcion}</p>
            </div>
          ))}
        </div>
        <div className="mt-3 rounded-xl border-2 border-purple-100 bg-purple-50 p-4">
          <p className="text-xs text-purple-900 leading-relaxed">{KITS_RIESGOS.notaTagetes}</p>
        </div>
      </Subsection>

      {/* Recomendaciones preventivas */}
      <Subsection id="recomendaciones-preventivas" title="Recomendaciones preventivas para esta temporada" icon={HeartPulse}>
        <div className="rounded-xl border-2 border-emerald-200 bg-emerald-50 p-5">
          <ul className="space-y-2">
            {RECOMENDACIONES_PREVENTIVAS.medidas.map((medida, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-emerald-900">
                <span className="text-emerald-600 mt-0.5">✓</span>
                <span className="leading-relaxed">{medida}</span>
              </li>
            ))}
          </ul>
          <p className="text-xs text-emerald-700 mt-3 pt-3 border-t border-emerald-200 italic">{RECOMENDACIONES_PREVENTIVAS.nota}</p>
        </div>
      </Subsection>

      {/* ═══════════════════════════════════════════════ */}
      {/* ECOTOXICOLOGÍA Y CONSERVACIÓN DEL AJOLOTE */}
      {/* ═══════════════════════════════════════════════ */}

      <div className="border-t-4 border-rose-300 pt-8">
        <Subsection id="ecotoxicologia" title={ECOTOXICOLOGIA_META.titulo} icon={Skull}>
          <p className="text-sm text-muted-foreground font-semibold mb-3">{ECOTOXICOLOGIA_META.subtitulo}</p>
          <div className="rounded-2xl bg-gradient-to-br from-teal-900 to-emerald-900 p-5 sm:p-7 text-white">
            <h4 className="font-heading text-lg sm:text-xl font-bold mb-3">{ECOTOXICOLOGIA_HIPTESIS.titulo}</h4>
            <p className="text-sm text-white/90 leading-relaxed mb-3">{ECOTOXICOLOGIA_HIPTESIS.texto}</p>
            <p className="text-sm text-white/80 leading-relaxed mb-3">{ECOTOXICOLOGIA_HIPTESIS.aclaracion}</p>
            <p className="text-xs text-amber-200 leading-relaxed italic">{ECOTOXICOLOGIA_HIPTESIS.advertencia}</p>
          </div>
        </Subsection>
      </div>

      {/* Tres investigaciones clave */}
      <Subsection id="investigaciones-clave" title="Tres investigaciones que ofrecen una base sólida" icon={Microscope}>
        <div className="grid md:grid-cols-3 gap-4">
          {INVESTIGACIONES_CLAVE.map((inv) => (
            <motion.div
              key={inv.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="rounded-xl border-2 border-teal-100 bg-white p-4 shadow-sm"
            >
              <h5 className="font-bold text-sm text-teal-900 mb-1">{inv.autores}</h5>
              <p className="text-xs font-semibold text-teal-700 mb-2">{inv.titulo}</p>
              <p className="text-xs text-muted-foreground leading-relaxed mb-2">{inv.descripcion}</p>
              <p className="text-[10px] text-teal-600 font-semibold">Fuente: {inv.fuente}</p>
            </motion.div>
          ))}
        </div>
      </Subsection>

      {/* Imágenes de evidencia */}
      <Subsection id="evidencia-fotografica" title="Evidencia fotográfica del deterioro del humedal" icon={Fish}>
        <div className="grid sm:grid-cols-2 gap-5">
          <EvidenceImage
            src={CEMPASUCHIL_IMAGES.pezMuerto2026}
            alt="Pez muerto en canal de Xochimilco, 2026"
            caption="Tilapia (especie invasora) flotando sin vida en agua turbia del humedal de Xochimilco. La mortandad de peces es un indicador del deterioro de la calidad del agua que sostiene al ajolote mexicano."
          />
          <EvidenceImage
            src={CEMPASUCHIL_IMAGES.ajoloteMuerto}
            alt="Ajolote muerto con residuos plásticos"
            caption="Ejemplar de ajolote (Ambystoma mexicanum) sin vida flotando junto a una botella de plástico y residuos sólidos. Documentación directa del impacto de la contaminación sobre la especie endémica en peligro crítico de extinción."
          />
        </div>
        <p className="text-xs text-muted-foreground mt-3 italic">
          Estas imágenes constituyen evidencia visual del estado del humedal. No demuestran por sí solas la causa específica de la mortandad, que requiere análisis de laboratorio para determinar los contaminantes presentes.
        </p>
      </Subsection>

      {/* Modelo de transporte */}
      <Subsection id="modelo-transporte" title={MODELO_TRANSPORTE.titulo} icon={Droplets}>
        <p className="text-sm text-foreground/80 leading-relaxed mb-4">{MODELO_TRANSPORTE.intro}</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-4">
          {MODELO_TRANSPORTE.procesos.map((proc, i) => (
            <div key={i} className="rounded-lg border border-teal-200 bg-teal-50 p-3">
              <h5 className="font-bold text-xs text-teal-900 mb-1">{proc.proceso}</h5>
              <p className="text-[10px] text-muted-foreground leading-relaxed">{proc.descripcion}</p>
            </div>
          ))}
        </div>
        <div className="rounded-xl border-2 border-teal-200 bg-gradient-to-b from-teal-50 to-cyan-50 p-5">
          <p className="text-xs font-bold text-teal-900 mb-2 uppercase tracking-wide">Flujo conceptual</p>
          <div className="space-y-1">
            {MODELO_TRANSPORTE.flujo.map((paso, i) => (
              <div key={i} className="flex items-center gap-2 text-xs text-foreground/80">
                <span className="flex-shrink-0 w-5 h-5 rounded-full bg-teal-600 text-white text-[9px] font-bold flex items-center justify-center">{i + 1}</span>
                <span>{paso}</span>
                {i < MODELO_TRANSPORTE.flujo.length - 1 && <span className="text-teal-400">→</span>}
              </div>
            ))}
          </div>
          <p className="text-[10px] text-muted-foreground mt-3 italic">{MODELO_TRANSPORTE.nota}</p>
        </div>
      </Subsection>

      {/* Suelo como reservorio */}
      <Subsection id="suelo-reservorio" title={SUELO_RESERVORIO.titulo} icon={FlaskConical}>
        <div className="rounded-xl border border-border bg-card p-5">
          <p className="text-sm text-foreground/80 leading-relaxed mb-3">{SUELO_RESERVORIO.texto}</p>
          <div className="space-y-2">
            <p className="text-xs text-muted-foreground leading-relaxed"><strong className="text-teal-700">Estudio Bautista Villalobos (2015):</strong> {SUELO_RESERVORIO.estudioBautista}</p>
            <p className="text-xs text-muted-foreground leading-relaxed"><strong className="text-teal-700">Instituto de Ecología UNAM:</strong> {SUELO_RESERVORIO.estudioEcologia}</p>
          </div>
        </div>
      </Subsection>

      {/* Evidencia organoclorados */}
      <Subsection id="evidencia-organoclorados" title={EVIDENCIA_ORGANOCLORADOS.titulo} icon={AlertTriangle}>
        <p className="text-sm text-foreground/80 leading-relaxed mb-4">{EVIDENCIA_ORGANOCLORADOS.intro}</p>
        <div className="overflow-x-auto rounded-xl border border-border shadow-sm mb-3">
          <table className="w-full text-xs sm:text-sm">
            <thead>
              <tr className="bg-teal-50">
                <th className="text-left font-bold text-teal-900 px-3 py-2.5 border-b border-teal-200">Sustancia</th>
                <th className="text-left font-bold text-teal-900 px-3 py-2.5 border-b border-teal-200">Concentración en agua</th>
                <th className="text-left font-bold text-teal-900 px-3 py-2.5 border-b border-teal-200">Sitio</th>
              </tr>
            </thead>
            <tbody>
              {EVIDENCIA_ORGANOCLORADOS.datos.map((dato, i) => (
                <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-teal-50/30'}>
                  <td className="px-3 py-2.5 border-b border-teal-200 font-medium text-foreground">{dato.sustancia}</td>
                  <td className="px-3 py-2.5 border-b border-teal-200 text-teal-700 font-bold">{dato.concentracion}</td>
                  <td className="px-3 py-2.5 border-b border-teal-200 text-muted-foreground">{dato.sitio}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-muted-foreground italic leading-relaxed">{EVIDENCIA_ORGANOCLORADOS.advertencia}</p>
      </Subsection>

      {/* Efectos por grupo de agroquímicos */}
      <Subsection id="efectos-agroquimicos" title="¿Qué efectos podría provocar cada grupo de agroquímicos?" icon={Beaker}>
        <div className="overflow-x-auto rounded-xl border border-border shadow-sm">
          <table className="w-full text-xs sm:text-sm">
            <thead>
              <tr className="bg-teal-50">
                <th className="text-left font-bold text-teal-900 px-3 py-2.5 border-b border-teal-200">Grupo de insumos</th>
                <th className="text-left font-bold text-teal-900 px-3 py-2.5 border-b border-teal-200">Posible efecto en suelo y agua</th>
                <th className="text-left font-bold text-teal-900 px-3 py-2.5 border-b border-teal-200">Consecuencia ecológica</th>
              </tr>
            </thead>
            <tbody>
              {EFECTOS_AGROQUIMICOS.map((item, i) => (
                <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-teal-50/30'}>
                  <td className="px-3 py-2.5 border-b border-teal-200 font-medium text-foreground align-top">{item.grupo}</td>
                  <td className="px-3 py-2.5 border-b border-teal-200 text-muted-foreground align-top">{item.efecto}</td>
                  <td className="px-3 py-2.5 border-b border-teal-200 text-muted-foreground align-top">{item.consecuencia}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Subsection>

      {/* Hipótesis de eutrofización */}
      <Subsection id="eutrofizacion" title={HIPOTESIS_EUTROFIZACION.titulo} icon={Droplets}>
        <p className="text-sm text-foreground/80 leading-relaxed mb-4">{HIPOTESIS_EUTROFIZACION.intro}</p>
        <div className="rounded-xl border-2 border-teal-200 bg-gradient-to-b from-teal-50 to-cyan-50 p-5 mb-3">
          <ol className="space-y-2">
            {HIPOTESIS_EUTROFIZACION.secuencia.map((paso, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-foreground/80">
                <span className="flex-shrink-0 w-5 h-5 rounded-full bg-teal-600 text-white text-[10px] font-bold flex items-center justify-center mt-0.5">{i + 1}</span>
                <span className="leading-relaxed">{paso}</span>
              </li>
            ))}
          </ol>
        </div>
        <div className="rounded-lg border border-amber-200 bg-amber-50 p-3 mb-2">
          <p className="text-xs text-amber-900 leading-relaxed"><strong>Evidencia:</strong> {HIPOTESIS_EUTROFIZACION.evidenciaLirio}</p>
        </div>
        <p className="text-xs text-muted-foreground italic">{HIPOTESIS_EUTROFIZACION.advertencia}</p>
      </Subsection>

      {/* Amonio y pH */}
      <Subsection id="amonio-ph" title={AMONIO_PH.titulo} icon={Beaker}>
        <div className="rounded-xl border border-border bg-card p-5">
          <p className="text-sm text-foreground/80 leading-relaxed mb-3">{AMONIO_PH.texto}</p>
          <p className="text-xs text-muted-foreground leading-relaxed">{AMONIO_PH.evidencia}</p>
        </div>
      </Subsection>

      {/* Fungicidas y efectos */}
      <Subsection id="fungicidas-efectos" title={FUNGICIDAS_EFECTOS.titulo} icon={Microscope}>
        <p className="text-sm text-foreground/80 leading-relaxed mb-4">{FUNGICIDAS_EFECTOS.intro}</p>
        <div className="grid sm:grid-cols-2 gap-3 mb-3">
          {FUNGICIDAS_EFECTOS.datos.map((dato, i) => (
            <div key={i} className="rounded-lg border-2 border-teal-200 bg-teal-50 p-4 text-center">
              <div className="text-2xl font-bold text-teal-700">{dato.valor}</div>
              <div className="text-xs text-muted-foreground mt-1">{dato.etiqueta}</div>
              <div className="text-[10px] text-teal-600 font-semibold mt-1">{dato.sustancia}</div>
            </div>
          ))}
        </div>
        <p className="text-xs text-muted-foreground italic mb-2">{FUNGICIDAS_EFECTOS.nota}</p>
        <div className="rounded-lg border border-rose-200 bg-rose-50 p-3 mb-2">
          <p className="text-xs text-rose-900 leading-relaxed"><strong>Relevancia para el ajolote:</strong> {FUNGICIDAS_EFECTOS.relevancia}</p>
        </div>
        <p className="text-xs text-muted-foreground leading-relaxed">{FUNGICIDAS_EFECTOS.estudioAdicional}</p>
      </Subsection>

      {/* Cuatro hipótesis biológicas */}
      <Subsection id="hipotesis-ajolote" title="¿Cómo podría perjudicar específicamente al ajolote?" icon={Skull}>
        <div className="grid sm:grid-cols-2 gap-4">
          {HIPOTESIS_AJOLOTE.map((hip) => (
            <motion.div
              key={hip.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="rounded-xl border-2 border-rose-100 bg-white p-4 shadow-sm"
            >
              <span className="inline-block px-2 py-0.5 rounded-full bg-rose-100 text-rose-700 text-[9px] font-bold uppercase mb-2">
                Hipótesis {hip.id.replace('h', '')}
              </span>
              <h5 className="font-bold text-sm text-rose-900 mb-2">{hip.titulo}</h5>
              <p className="text-xs text-muted-foreground leading-relaxed">{hip.descripcion}</p>
            </motion.div>
          ))}
        </div>
      </Subsection>

      {/* Kits y mezclas */}
      <Subsection id="kits-mezclas" title={KITS_MEZCLAS.titulo} icon={FlaskConical}>
        <div className="rounded-xl border border-border bg-card p-5">
          <p className="text-sm text-foreground/80 leading-relaxed mb-3">{KITS_MEZCLAS.texto}</p>
          <div className="rounded-lg border border-amber-200 bg-amber-50 p-3 mb-3">
            <p className="text-xs text-amber-900 leading-relaxed">{KITS_MEZCLAS.advertencia}</p>
          </div>
          <p className="text-xs text-muted-foreground leading-relaxed mb-2">{KITS_MEZCLAS.evidencia}</p>
          <p className="text-xs text-muted-foreground italic leading-relaxed">{KITS_MEZCLAS.nota}</p>
        </div>
      </Subsection>

      {/* Evidencia San Gregorio */}
      <Subsection id="evidencia-san-gregorio" title={EVIDENCIA_SAN_GREGORIO.titulo} icon={Microscope}>
        <div className="rounded-xl border-2 border-teal-200 bg-teal-50 p-5">
          <p className="text-sm text-foreground/80 leading-relaxed mb-4">{EVIDENCIA_SAN_GREGORIO.texto}</p>
          <div className="grid grid-cols-2 gap-3 mb-3">
            {EVIDENCIA_SAN_GREGORIO.estadisticas.map((stat, i) => (
              <div key={i} className="text-center rounded-lg bg-white p-3 border border-teal-200">
                <div className="text-2xl font-bold text-teal-700">{stat.valor}</div>
                <div className="text-[10px] text-muted-foreground mt-1">{stat.etiqueta}</div>
              </div>
            ))}
          </div>
          <p className="text-xs text-muted-foreground italic leading-relaxed">{EVIDENCIA_SAN_GREGORIO.advertencia}</p>
        </div>
      </Subsection>

    </div>
  );
}