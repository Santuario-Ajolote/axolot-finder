import React from 'react';
import { motion } from 'framer-motion';
import { useLang } from '@/lib/LanguageContext';
import { MATRIZ_EXPERIMENTAL, PARAMETROS_MEDICION } from '@/lib/biofiltrosContent';

export default function ProgramaInvestigacion() {
  const { lang } = useLang();
  const lng = lang === 'en' ? 'en' : 'es';

  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-emerald-50/30">
      <div className="max-w-6xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-10">
          <h2 className="font-heading text-2xl sm:text-4xl font-bold text-foreground mb-3">
            {lng === 'en' ? 'Research Program' : 'Programa de Investigación'}
          </h2>
          <p className="text-sm text-muted-foreground max-w-2xl mx-auto">
            {lng === 'en'
              ? 'Each biofilter has a data sheet. We compare combinations of materials to discover what works best under the real conditions of Xochimilco.'
              : 'Cada biofiltro tiene una ficha de datos. Comparamos combinaciones de materiales para descubrir qué funciona mejor bajo las condiciones reales de Xochimilco.'}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-2xl border border-border/50 overflow-hidden shadow-sm mb-8 overflow-x-auto"
        >
          <div className="bg-slate-700 px-5 py-3">
            <h3 className="font-bold text-white text-sm">
              {lng === 'en' ? 'Experimental filter media matrix' : 'Matriz experimental de medios filtrantes'}
            </h3>
          </div>
          <table className="w-full text-sm">
            <thead className="bg-slate-50">
              <tr>
                <th className="text-left px-4 py-2 font-bold text-slate-700">{lng === 'en' ? 'System' : 'Sistema'}</th>
                <th className="px-2 py-2 text-center font-bold text-slate-700">Grava</th>
                <th className="px-2 py-2 text-center font-bold text-slate-700">Tezontle</th>
                <th className="px-2 py-2 text-center font-bold text-slate-700">Tepojal</th>
                <th className="px-2 py-2 text-center font-bold text-slate-700">Zeolita</th>
                <th className="px-2 py-2 text-center font-bold text-slate-700">{lng === 'en' ? 'Carbon' : 'Carbón'}</th>
              </tr>
            </thead>
            <tbody>
              {MATRIZ_EXPERIMENTAL.map((row, i) => (
                <tr key={row.sistema} className={i % 2 === 0 ? 'bg-white' : 'bg-slate-50/50'}>
                  <td className="px-4 py-2 font-bold text-slate-700">{row.sistema}</td>
                  <td className="px-2 py-2 text-center">{row.grava ? '✓' : '—'}</td>
                  <td className="px-2 py-2 text-center">{row.tezontle ? '✓' : '—'}</td>
                  <td className="px-2 py-2 text-center">{row.tepojal ? '✓' : '—'}</td>
                  <td className="px-2 py-2 text-center">{row.zeolita ? '✓' : '—'}</td>
                  <td className="px-2 py-2 text-center">{row.carbon ? '✓' : '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-2xl bg-emerald-900 p-5 text-white"
        >
          <h3 className="font-bold text-sm mb-3">
            {lng === 'en' ? 'Parameters we measure' : 'Parámetros que medimos'}
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {PARAMETROS_MEDICION.map((p, i) => (
              <div key={i} className="rounded-lg bg-white/10 p-2 text-center text-xs border border-white/20">
                {p}
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-8 rounded-2xl bg-gradient-to-r from-cyan-700 to-emerald-700 p-6 text-white text-center"
        >
          <p className="font-heading text-lg sm:text-xl font-bold mb-2">
            {lng === 'en'
              ? 'We transform simple mineral materials, solar energy and natural processes into accessible ecological infrastructure.'
              : 'Transformamos materiales minerales simples, energía solar y procesos naturales en infraestructura ecológica accesible.'}
          </p>
          <p className="text-cyan-100 text-sm">
            {lng === 'en'
              ? 'To recover water, agriculture and biodiversity.'
              : 'Para recuperar agua, agricultura y biodiversidad.'}
          </p>
        </motion.div>
      </div>
    </section>
  );
}