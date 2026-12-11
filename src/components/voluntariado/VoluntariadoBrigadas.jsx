import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, AlertCircle, Users, MapPin } from 'lucide-react';
import { BRIGADAS_CONTENT } from '@/lib/brigadasContent';
import { base44 } from '@/api/base44Client';
import ParamedicosScoutBanner from '@/components/voluntariado/ParamedicosScoutBanner';
import SegundaGeneracionBanner from '@/components/voluntariado/SegundaGeneracionBanner';
import { useLang } from '@/lib/LanguageContext';

export default function VoluntariadoBrigadas() {
  const { lang } = useLang();
  const lng = lang === 'en' ? 'en' : 'es';
  const c = BRIGADAS_CONTENT[lng].brigadas;
  const common = BRIGADAS_CONTENT[lng].common;
  const [spots, setSpots] = useState({ count: 40, available: 0, loading: false });
  const [form, setForm] = useState({ nombre: '', email: '', edad: '', ciudad: '', telefono: '', profesion: '', experiencia_previa: '', disponibilidad: '', area_interes: '', motivacion: '', redes_sociales: '', compromiso: false, gastos: false });
  const [status, setStatus] = useState({ submitting: false, success: false, error: null });
  const registrationsClosed = true;

  useEffect(() => {
    const fetchCount = async () => {
      try {
        const res = await base44.functions.invoke('notifyNewVolunteer', { action: 'count' });
        const data = res.data || res;
        setSpots({ count: data.count, available: data.available, loading: false });
      } catch { setSpots(s => ({ ...s, loading: false })); }
    };
    fetchCount();
    const interval = setInterval(fetchCount, 15000);
    return () => clearInterval(interval);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status.submitting) return;
    if (Number(form.edad) < 18) { setStatus({ submitting: false, success: false, error: c.error_age }); return; }
    if (!form.compromiso) { setStatus({ submitting: false, success: false, error: c.error_commitment }); return; }
    if (!form.gastos) { setStatus({ submitting: false, success: false, error: c.error_expenses }); return; }
    setStatus({ submitting: true, success: false, error: null });
    try {
      const res = await base44.functions.invoke('notifyNewVolunteer', {
        nombre: form.nombre, email: form.email, telefono: form.telefono, edad: Number(form.edad),
        ciudad: form.ciudad, profesion: form.profesion, experiencia_previa: form.experiencia_previa,
        disponibilidad: form.disponibilidad, area_interes: form.area_interes, motivacion: form.motivacion,
        redes_sociales: form.redes_sociales,
        compromiso_confirmado: form.compromiso, acepta_gastos: form.gastos, idioma: lng,
      });
      const data = res.data || res;
      if (data.error) {
        const errMap = { capacity_reached: c.error_full, already_registered: c.error_dup, underage: c.error_age, no_commitment: c.error_commitment, no_expenses: c.error_expenses };
        setStatus({ submitting: false, success: false, error: errMap[data.error] || common.error_generic });
        return;
      }
      setStatus({ submitting: false, success: true, error: null });
      setSpots({ count: data.count, available: data.available, loading: false });
    } catch {
      setStatus({ submitting: false, success: false, error: common.error_generic });
    }
  };

  const pct = Math.round((spots.count / 40) * 100);
  const isFull = spots.available <= 0;

  return (
    <section id="brigada" className="py-16 sm:py-20 px-4 sm:px-6 bg-gradient-to-b from-white to-emerald-50 scroll-mt-20">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="text-center mb-10">
          <span className="inline-block bg-emerald-100 text-emerald-700 text-xs font-bold px-4 py-1.5 rounded-full mb-3">{c.badge}</span>
          <h2 className="font-heading text-2xl sm:text-4xl font-bold mb-3">{c.title}</h2>
          <p className="text-base text-muted-foreground max-w-2xl mx-auto">{c.subtitle}</p>
        </motion.div>

        {/* Challenge */}
        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="bg-amber-50 border border-amber-200 rounded-2xl p-5 sm:p-6 mb-10">
          <h3 className="font-heading text-lg font-bold text-amber-800 mb-3">{c.challenge_title}</h3>
          <div className="space-y-3">
            <p className="text-sm text-amber-700 leading-relaxed">{c.challenge_p1}</p>
            <p className="text-sm text-amber-700 leading-relaxed">{c.challenge_p2}</p>
            <p className="text-sm text-amber-700 leading-relaxed">{c.challenge_p3}</p>
            <p className="text-sm text-amber-800 font-medium leading-relaxed">{c.challenge_p4}</p>
          </div>
        </motion.div>

        {/* Commitment */}
        <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
          className="rounded-3xl bg-gradient-to-r from-emerald-700 to-teal-700 p-6 sm:p-8 text-center text-white shadow-xl mb-10">
          <h3 className="font-heading text-xl sm:text-3xl font-bold mb-4">{c.commitment_title}</h3>
          <div className="space-y-3 max-w-2xl mx-auto">
            <p className="text-sm sm:text-base text-emerald-50 leading-relaxed">{c.commitment_p1}</p>
            <p className="text-sm sm:text-base text-emerald-50 leading-relaxed">{c.commitment_p2}</p>
            <p className="text-sm sm:text-base text-emerald-100 font-medium italic">{c.commitment_p3}</p>
          </div>
        </motion.div>

        <ParamedicosScoutBanner />

        {/* Upcoming actions */}
        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-10">
          <h3 className="font-heading text-lg sm:text-xl font-bold text-center mb-5">{c.upcoming_title}</h3>
          <div className="grid sm:grid-cols-2 gap-4">
            {c.upcoming_actions.map((a, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}
                className="bg-white rounded-2xl border border-emerald-100 p-5 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-start gap-3 mb-3">
                  <span className="text-3xl flex-shrink-0">{a.icon}</span>
                  <div>
                    <h4 className="font-heading font-bold text-base text-emerald-800">{a.title}</h4>
                    <p className="text-xs text-muted-foreground flex items-center gap-1 mt-0.5"><MapPin className="w-3 h-3" /> {a.place}</p>
                  </div>
                </div>
                <div className="space-y-1 mb-3">
                  <p className="text-sm font-semibold text-foreground">📅 {a.date}</p>
                  <p className="text-sm font-semibold text-foreground">🕐 {a.time}</p>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">{a.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Activities */}
        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-10">
          <h3 className="font-heading text-lg sm:text-xl font-bold text-center mb-5">{c.activities_title}</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-3">
            {c.activities.map((a, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.04 }}
                className="flex items-center gap-2 bg-white rounded-xl border border-emerald-100 px-3 py-2.5 shadow-sm">
                <span className="text-lg flex-shrink-0">{a.icon}</span>
                <span className="text-xs font-medium text-foreground leading-tight">{a.text}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Defense */}
        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="bg-purple-50 border border-purple-200 rounded-2xl p-5 sm:p-6 mb-10">
          <h3 className="font-heading text-lg font-bold text-purple-800 mb-3">{c.defense_title}</h3>
          <div className="space-y-3">
            <p className="text-sm text-purple-700 leading-relaxed">{c.defense_p1}</p>
            <p className="text-sm text-purple-700 leading-relaxed">{c.defense_p2}</p>
            <p className="text-sm text-purple-700 leading-relaxed">{c.defense_p3}</p>
            <p className="text-sm text-purple-800 font-medium leading-relaxed">{c.defense_p4}</p>
          </div>
        </motion.div>

        {/* Benefits */}
        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-10">
          <h3 className="font-heading text-lg sm:text-xl font-bold text-center mb-5">{c.benefits_title}</h3>
          <div className="grid sm:grid-cols-2 gap-3 mb-4">
            {c.benefits.map((b, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}
                className="bg-white rounded-2xl border border-emerald-100 p-4 shadow-sm">
                <div className="flex items-start gap-3">
                  <span className="text-2xl flex-shrink-0">{b.icon}</span>
                  <div>
                    <h4 className="font-semibold text-sm mb-1">{b.title}</h4>
                    <p className="text-xs text-muted-foreground leading-relaxed">{b.body}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          <p className="text-sm text-muted-foreground text-center italic max-w-xl mx-auto leading-relaxed">{c.benefits_note}</p>
        </motion.div>

        {/* Requirements */}
        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="bg-emerald-50 border border-emerald-200 rounded-2xl p-5 sm:p-6 mb-10">
          <h3 className="font-heading text-lg font-bold text-emerald-800 mb-4">{c.requirements_title}</h3>
          <ul className="space-y-2">
            {c.requirements.map((r, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-emerald-700">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                <span>{r}</span>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Capacity bar */}
        <div className="max-w-md mx-auto mb-6">
          <div className="flex justify-between text-sm mb-2">
            <span className="font-bold text-emerald-800 flex items-center gap-1.5"><Users className="w-4 h-4" /> {spots.count}/40</span>
            {!isFull ? (
              <span className={`font-semibold ${spots.available <= 3 ? 'text-amber-600' : 'text-emerald-600'}`}>
                {spots.available <= 3 && <>{c.spots_only} </>}{spots.available} {c.spots_left}{spots.available <= 3 && <>!</>}
              </span>
            ) : <span className="text-red-600 font-bold">{c.spots_full}</span>}
          </div>
          <div className="h-3 bg-emerald-100 rounded-full overflow-hidden">
            <motion.div initial={{ width: 0 }} animate={{ width: `${pct}%` }} transition={{ duration: 0.8 }}
              className={`h-full rounded-full ${isFull ? 'bg-red-500' : spots.available <= 3 ? 'bg-amber-500' : 'bg-gradient-to-r from-emerald-500 to-teal-500'}`} />
          </div>
        </div>

        {/* Form / Closed Banner */}
        {registrationsClosed ? (
          <SegundaGeneracionBanner />
        ) : (
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="bg-white rounded-3xl border border-emerald-100 shadow-xl overflow-hidden max-w-2xl mx-auto">
          <div className="bg-gradient-to-r from-emerald-700 to-teal-700 px-6 py-5 text-center">
            <h3 className="font-heading text-lg font-bold text-white mb-1">{c.form_title}</h3>
            <p className="text-emerald-100 text-sm">{c.form_subtitle}</p>
            {!spots.loading && (
              <div className="mt-3 inline-flex items-center gap-2 bg-white/15 rounded-full px-4 py-1.5">
                <MapPin className="w-4 h-4 text-white" />
                <span className="text-white text-xs font-bold">{spots.count}/40 · {spots.available} {c.spots_left}</span>
              </div>
            )}
          </div>
          <div className="p-6 sm:p-8">
            {status.success ? (
              <div className="text-center py-8">
                <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-9 h-9 text-emerald-600" />
                </div>
                <h3 className="font-heading text-lg font-bold mb-2">{c.success_title}</h3>
                <p className="text-sm text-muted-foreground">{c.success_text}</p>
              </div>
            ) : isFull ? (
              <div className="text-center py-8">
                <div className="w-16 h-16 rounded-full bg-red-100 flex items-center justify-center mx-auto mb-4">
                  <AlertCircle className="w-9 h-9 text-red-500" />
                </div>
                <h3 className="font-heading text-lg font-bold text-red-700 mb-2">{c.spots_full}</h3>
                <p className="text-sm text-muted-foreground">{c.error_full}</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <Field label={c.form_name} value={form.nombre} onChange={v => setForm(f => ({ ...f, nombre: v }))} required />
                  <Field label={c.form_edad} type="number" value={form.edad} onChange={v => setForm(f => ({ ...f, edad: v }))} required />
                </div>
                <Field label="Email" type="email" value={form.email} onChange={v => setForm(f => ({ ...f, email: v }))} required />
                <div className="grid sm:grid-cols-2 gap-4">
                  <Field label={c.form_zona} value={form.ciudad} onChange={v => setForm(f => ({ ...f, ciudad: v }))} required />
                  <Field label={c.form_telefono} type="tel" value={form.telefono} onChange={v => setForm(f => ({ ...f, telefono: v }))} required />
                </div>
                <Field label={c.form_profesion} value={form.profesion} onChange={v => setForm(f => ({ ...f, profesion: v }))} />
                <Field label={c.form_experiencia} textarea value={form.experiencia_previa} onChange={v => setForm(f => ({ ...f, experiencia_previa: v }))} />
                <div>
                  <label className="block text-xs font-bold text-muted-foreground mb-1.5">{c.form_disponibilidad} *</label>
                  <select value={form.disponibilidad} onChange={e => setForm(f => ({ ...f, disponibilidad: e.target.value }))} required
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-emerald-500 focus:bg-white transition-all">
                    <option value="">Selecciona...</option>
                    <option value="semanal">{c.form_disponibilidad_semanal}</option>
                    <option value="quincenal">{c.form_disponibilidad_quincenal}</option>
                  </select>
                </div>
                <Field label={c.form_area} value={form.area_interes} onChange={v => setForm(f => ({ ...f, area_interes: v }))} />
                <Field label={c.form_motivacion} textarea value={form.motivacion} onChange={v => setForm(f => ({ ...f, motivacion: v }))} required />
                <Field label={c.form_redes} value={form.redes_sociales} onChange={v => setForm(f => ({ ...f, redes_sociales: v }))} required />
                <label className="flex items-start gap-3 cursor-pointer p-3 bg-emerald-50 rounded-xl border border-emerald-100">
                  <input type="checkbox" checked={form.compromiso} onChange={e => setForm(f => ({ ...f, compromiso: e.target.checked }))} className="mt-0.5 w-4 h-4 rounded accent-emerald-600" />
                  <span className="text-xs text-emerald-800 font-medium leading-relaxed">{c.form_compromiso}</span>
                </label>
                <label className="flex items-start gap-3 cursor-pointer p-3 bg-amber-50 rounded-xl border border-amber-100">
                  <input type="checkbox" checked={form.gastos} onChange={e => setForm(f => ({ ...f, gastos: e.target.checked }))} className="mt-0.5 w-4 h-4 rounded accent-amber-600" />
                  <span className="text-xs text-amber-800 font-medium leading-relaxed">{c.form_gastos}</span>
                </label>
                {status.error && (
                  <div className="bg-red-50 border border-red-200 rounded-xl px-4 py-3 flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 text-red-500 flex-shrink-0" />
                    <p className="text-xs text-red-700 font-medium">{status.error}</p>
                  </div>
                )}
                <button type="submit" disabled={status.submitting || !form.compromiso || !form.gastos}
                  className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-bold text-sm shadow-lg hover:shadow-emerald-500/30 transition-all disabled:opacity-50">
                  {status.submitting ? common.submitting : c.form_submit}
                </button>
                <p className="text-[10px] leading-relaxed text-muted-foreground/70 text-center px-2 pt-2">
                  {c.privacy_note}
                </p>
              </form>
            )}
            </div>
            </motion.div>
            )}
            </div>
            </section>
            );
            }

function Field({ label, value, onChange, type = 'text', required = false, textarea = false }) {
  const base = "w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-emerald-500 focus:bg-white transition-all";
  return (
    <div>
      <label className="block text-xs font-bold text-muted-foreground mb-1.5">{label}{required && <span className="text-red-500"> *</span>}</label>
      {textarea ? <textarea value={value} onChange={e => onChange(e.target.value)} rows={3} className={base + ' resize-none'} /> : <input type={type} value={value} onChange={e => onChange(e.target.value)} required={required} className={base} />}
    </div>
  );
}