import React from 'react';
import { FlaskConical, AlertTriangle } from 'lucide-react';
import { METODO, RIGOR, CIMA_IMG } from '@/lib/cimaContent';

export default function CimaScience() {
  return (
    <section id="ciencia" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 scroll-mt-20">
      <p className="flex items-center gap-2 text-[11px] font-black uppercase tracking-widest text-[#16725B] mb-2">
        <span className="w-6 h-0.5 bg-[#C7784D]" /> Ciencia con rigor y participación
      </p>
      <h2 className="font-heading text-2xl sm:text-4xl font-bold text-[#0B1C29] leading-tight max-w-3xl">
        Nuestro método, paso por paso
      </h2>

      <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-6 mt-5">
        <ol className="space-y-2">
          {METODO.map((paso, i) => (
            <li key={paso} className="flex items-start gap-2.5 rounded-xl bg-white border border-emerald-100 px-3 py-2 shadow-sm">
              <span className="w-6 h-6 rounded-full bg-[#16725B] text-white text-[11px] font-black flex items-center justify-center flex-shrink-0">
                {i + 1}
              </span>
              <span className="text-xs leading-relaxed text-foreground/80 pt-0.5">{paso}</span>
            </li>
          ))}
        </ol>

        <div>
          <div className="rounded-2xl overflow-hidden border border-emerald-100 shadow-sm bg-white">
            <div className="relative h-32">
              <img
                src={CIMA_IMG.canal}
                alt="Canal de los Sabinos con vegetación ribereña, sitio de monitoreo"
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B1C29]/90 to-transparent" />
              <p className="absolute bottom-2.5 left-3 flex items-center gap-1.5 text-[11px] font-bold text-white">
                <FlaskConical className="w-3.5 h-3.5 text-[#43BAA8]" /> Hechos, evidencias y límites
              </p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-[11px]">
                <thead className="bg-[#F4F3E9] text-[#0B1C29]">
                  <tr>
                    <th className="px-3 py-2 font-bold">Etapa</th>
                    <th className="px-3 py-2 font-bold">Método</th>
                    <th className="px-3 py-2 font-bold">Evidencia</th>
                  </tr>
                </thead>
                <tbody>
                  {RIGOR.map((r) => (
                    <tr key={r.stage} className="border-t border-emerald-50">
                      <td className="px-3 py-2 font-semibold text-foreground/85">{r.stage}</td>
                      <td className="px-3 py-2 text-foreground/65">{r.method}</td>
                      <td className="px-3 py-2 text-foreground/65">{r.evidence}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <p className="flex items-start gap-1.5 text-[11px] text-amber-900 bg-amber-50 border border-amber-200 rounded-xl px-3 py-2 mt-3 leading-relaxed">
            <AlertTriangle className="w-3.5 h-3.5 flex-shrink-0 mt-0.5" />
            Un tamizaje con tiras colorimétricas orienta, no diagnostica: la calidad del agua se afirma solo con
            medición instrumental o de laboratorio y con la incertidumbre declarada.
          </p>
        </div>
      </div>
    </section>
  );
}