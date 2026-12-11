import React from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, ShieldCheck, FileWarning, BookOpen, Scale, MapPin } from 'lucide-react';
import { BIBLIOGRAFIA, INFORME_META } from '@/lib/informeColorimetriaContent';

export function ConclusionCientifica() {
  return (
    <motion.section
      id="conclusion"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-gradient-to-br from-emerald-50 to-cyan-50 rounded-2xl border-2 border-emerald-200 p-6 sm:p-8"
    >
      <div className="flex items-center gap-2 mb-4">
        <ShieldCheck className="w-5 h-5 text-emerald-600" />
        <h3 className="font-heading text-lg sm:text-xl font-bold text-emerald-900">17. Conclusión científica central</h3>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white/60 rounded-xl p-4 border border-emerald-100">
          <h4 className="text-sm font-bold text-emerald-700 mb-2">✓ Lo que SÍ podemos afirmar</h4>
          <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
            El tamizaje 2024–2026 identifica un patrón recurrente de mayor carga físico-química en el punto
            exterior respecto al interior del sistema de biofiltración. El patrón es especialmente consistente para:
          </p>
          <ul className="mt-2 space-y-1 text-xs text-gray-600">
            <li>• Cloro total</li>
            <li>• Nitrato</li>
            <li>• Conductividad</li>
            <li>• TDS</li>
            <li>• pH</li>
            <li>• Nitrito, ácido cianúrico y Cr(VI) con menor uniformidad</li>
          </ul>
        </div>

        <div className="bg-white/60 rounded-xl p-4 border border-amber-100">
          <h4 className="text-sm font-bold text-amber-700 mb-2">✗ Lo que este tamizaje NO permite demostrar</h4>
          <ul className="space-y-1 text-xs text-gray-600">
            <li>• El origen exacto de cada contaminante</li>
            <li>• Las concentraciones analíticas exactas</li>
            <li>• La carga contaminante total</li>
            <li>• Qué proporción procede de aguas residuales</li>
            <li>• Qué proporción procede de agricultura o floricultura</li>
            <li>• Qué proporción procede de lluvia</li>
            <li>• Que la contaminación sea la causa directa del colapso poblacional del ajolote</li>
          </ul>
        </div>
      </div>

      <div className="mt-4 bg-emerald-900 text-white rounded-xl p-4">
        <p className="text-xs sm:text-sm leading-relaxed">
          Los resultados son compatibles con la existencia de una <strong>presión contaminante recurrente</strong> sobre
          el sistema de agua de San Gregorio Atlapulco y con una <strong>modificación parcial de esa carga dentro del biofiltro</strong>.
        </p>
      </div>
    </motion.section>
  );
}

export function AlertaEcologica() {
  return (
    <motion.section
      id="alerta"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-gradient-to-r from-red-50 to-orange-50 rounded-2xl border-2 border-red-200 p-6 sm:p-8"
    >
      <div className="flex items-center gap-2 mb-4">
        <AlertTriangle className="w-5 h-5 text-red-600" />
        <h3 className="font-heading text-lg sm:text-xl font-bold text-red-900">18. Señal de alerta ecológica</h3>
      </div>
      <p className="text-sm text-gray-700 leading-relaxed mb-4">
        La combinación de:
      </p>
      <div className="grid sm:grid-cols-2 gap-2 mb-4">
        {[
          'Persistencia temporal (9 eventos en 2 años)',
          'Diferencia exterior/interior consistente',
          'Múltiples parámetros afectados simultáneamente',
          'Antecedentes científicos de contaminación en Xochimilco',
          'Vulnerabilidad extrema del hábitat del ajolote',
        ].map((item, i) => (
          <div key={i} className="flex items-center gap-2 bg-white/60 rounded-lg px-3 py-2">
            <span className="w-1.5 h-1.5 bg-red-500 rounded-full flex-shrink-0" />
            <span className="text-xs text-gray-700">{item}</span>
          </div>
        ))}
      </div>
      <div className="bg-red-600 text-white rounded-xl p-4">
        <p className="text-xs sm:text-sm leading-relaxed">
          Esta combinación justifica elevar la problemática de un <strong>problema local de calidad de agua</strong> a una
          <strong> hipótesis de presión ambiental crónica</strong> sobre el hábitat remanente de <em>Ambystoma mexicanum</em>.
        </p>
      </div>
    </motion.section>
  );
}

export function SolicitudGobierno() {
  return (
    <motion.section
      id="solicitud"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-white rounded-2xl shadow-lg border border-emerald-100 p-6 sm:p-8"
    >
      <div className="flex items-center gap-2 mb-4">
        <Scale className="w-5 h-5 text-emerald-600" />
        <h3 className="font-heading text-lg sm:text-xl font-bold text-emerald-900">19. Solicitud al Gobierno de la Ciudad de México</h3>
      </div>
      <p className="text-sm text-gray-700 mb-4">
        Programa integral de monitoreo de contaminantes en el ANP de Xochimilco:
      </p>
      <div className="space-y-4">
        <div className="bg-emerald-50 rounded-xl p-4 border border-emerald-100">
          <h4 className="text-sm font-bold text-emerald-800 mb-2">1. Programa permanente de monitoreo en toda el ANP</h4>
          <div className="flex flex-wrap gap-1.5">
            {['Entradas de agua', 'Canales principales', 'Canales secundarios', 'Zonas agrícolas', 'Zonas florícolas', 'Zonas urbanizadas', 'Descargas', 'Puntos de transición', 'Áreas de presencia del ajolote'].map((s) => (
              <span key={s} className="text-[10px] bg-white text-emerald-700 rounded-full px-2 py-1 border border-emerald-200">{s}</span>
            ))}
          </div>
        </div>
        <div className="bg-cyan-50 rounded-xl p-4 border border-cyan-100">
          <h4 className="text-sm font-bold text-cyan-800 mb-2">2. Muestreos durante época seca y lluviosa</h4>
          <div className="flex flex-wrap gap-1.5">
            {['ene–mar', 'abr–may', 'jun–ago', 'sep–oct', 'nov–dic'].map((s) => (
              <span key={s} className="text-[10px] bg-white text-cyan-700 rounded-full px-2 py-1 border border-cyan-200">{s}</span>
            ))}
            <span className="text-[10px] bg-cyan-200 text-cyan-800 rounded-full px-2 py-1 font-bold">+ Extraordinarios post-lluvia</span>
          </div>
        </div>
        <div className="bg-amber-50 rounded-xl p-4 border border-amber-100">
          <h4 className="text-sm font-bold text-amber-800 mb-2">3. Análisis de laboratorio acreditado</h4>
          <p className="text-xs text-gray-600">Metales, plaguicidas, nutrientes, compuestos emergentes y contaminantes asociados a aguas residuales.</p>
        </div>
      </div>
    </motion.section>
  );
}

export function BibliografiaSection() {
  return (
    <motion.section
      id="bibliografia"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-gray-50 rounded-2xl border border-gray-200 p-6 sm:p-8"
    >
      <div className="flex items-center gap-2 mb-4">
        <BookOpen className="w-5 h-5 text-gray-600" />
        <h3 className="font-heading text-lg sm:text-xl font-bold text-gray-900">Fuentes científicas y oficiales</h3>
      </div>
      <ol className="space-y-3">
        {BIBLIOGRAFIA.map((b, i) => (
          <li key={i} className="text-xs sm:text-sm text-gray-700 leading-relaxed pl-4 border-l-2 border-emerald-300">
            {b.cita}
          </li>
        ))}
      </ol>
    </motion.section>
  );
}

export function CoordsPanel() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-white rounded-2xl shadow-lg border border-emerald-100 p-5"
    >
      <div className="flex items-center gap-2 mb-3">
        <MapPin className="w-4 h-4 text-emerald-600" />
        <h4 className="font-heading text-sm font-bold text-emerald-900">Puntos de muestreo</h4>
      </div>
      <div className="grid sm:grid-cols-2 gap-3">
        <div className="bg-cyan-50 rounded-xl p-3 border border-cyan-100">
          <span className="text-[10px] uppercase tracking-wider text-cyan-600 font-bold">Punto Exterior</span>
          <p className="text-xs text-gray-700 mt-1">{INFORME_META.coords.exterior.lat}, {INFORME_META.coords.exterior.lng}</p>
          <a href={INFORME_META.maps.exterior} target="_blank" rel="noopener noreferrer" className="text-[10px] text-cyan-600 hover:underline mt-1 inline-block">Ver en Google Maps →</a>
        </div>
        <div className="bg-emerald-50 rounded-xl p-3 border border-emerald-100">
          <span className="text-[10px] uppercase tracking-wider text-emerald-600 font-bold">Punto Interior</span>
          <p className="text-xs text-gray-700 mt-1">{INFORME_META.coords.interior.lat}, {INFORME_META.coords.interior.lng}</p>
          <a href={INFORME_META.maps.interior} target="_blank" rel="noopener noreferrer" className="text-[10px] text-emerald-600 hover:underline mt-1 inline-block">Ver en Google Maps →</a>
        </div>
      </div>
    </motion.div>
  );
}