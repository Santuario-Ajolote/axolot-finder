import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, AlertCircle, Satellite } from 'lucide-react';
import { BRIGADAS_CONTENT } from '@/lib/brigadasContent';
import { base44 } from '@/api/base44Client';
import { useLang } from '@/lib/LanguageContext';

export default function VoluntariadoRemoto() {
  const { lang } = useLang();
  const lng = lang === 'en' ? 'en' : 'es';
  const c = BRIGADAS_CONTENT[lng].remoto;
  const common = BRIGADAS_CONTENT[lng].common;
  const [form, setForm] = useState({ nombre: '', email: '', telefono: '', ciudad: '', edad: '', profesion: '', habilidades: '', que_puedes_aportar: '', horas_disponibles: '', area_interes: '', redes_sociales: '', motivacion: '' });
  const [status, setStatus] = useState({ submitting: false, success: false, error: null });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status.submitting) return;
    setStatus({ submitting: true, success: false, error: null });
    try {
      await base44.entities.VoluntarioRegistro.create({
        nombre: form.nombre,
        email: form.email,
        edad: Number(form.edad),
        tipo_voluntario: 'remoto',
        telefono: form.telefono,
        ciudad: form.ciudad,
        profesion: form.profesion,
        habilidades: form.habilidades,
        que_puedes_aportar: form.que_puedes_aportar,
        horas_disponibles: form.horas_disponibles,
        area_interes: form.area_interes,
        redes_sociales: form.redes_sociales,
        motivacion: form.motivacion,
        idioma: lng,
      });
      setStatus({ submitting: false, success: true, error: null });
    } catch {
      setStatus({ submitting: false, success: false, error: common.error_generic });
    }
  };

  return (
    <section id="remoto" className="py-16 sm:py-20 px-4 sm:px-6 bg-gradient-to-b from-teal-50 to-white scroll-mt-20">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="text-center mb-10">
          <span className="inline-block bg-teal-100 text-teal-700 text-xs font-bold px-4 py-1.5 rounded-full mb-3">{c.badge}</span>
          <h2 className="font-heading text-2xl sm:text-4xl font-bold mb-2 flex items-center justify-center gap-2">
            <Satellite className="w-7 h-7 text-teal-600" /> {c.title}
          </h2>
          <p className="text-lg text-primary font-semibold">{c.subtitle}</p>
          <p className="text-base text-muted-foreground mt-2">{c.intro}</p>
        </motion.div>

        {/* Call - ¿Quiénes conforman la unidad? */}
        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-10">
          <h3 className="font-heading text-xl sm:text-2xl font-bold text-center mb-3">{c.call_title}</h3>
          <p className="text-base text-muted-foreground text-center max-w-2xl mx-auto mb-6 leading-relaxed">{c.call_intro}</p>
          <div className="grid sm:grid-cols-2 gap-4">
            {c.call_blocks.map((b, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}
                className="bg-white rounded-2xl border border-teal-100 p-5 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-start gap-3">
                  <span className="text-3xl flex-shrink-0">{b.icon}</span>
                  <div>
                    <h4 className="font-heading font-bold text-base mb-1 text-teal-800">{b.title}</h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">{b.body}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Open call */}
        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="rounded-2xl bg-teal-50 border border-teal-200 p-5 sm:p-6 text-center mb-10">
          <h3 className="font-bold text-teal-800 mb-2">{c.open_title}</h3>
          <p className="text-sm text-teal-700 leading-relaxed max-w-xl mx-auto">{c.open_body}</p>
        </motion.div>

        {/* Areas */}
        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-10">
          <h3 className="font-heading text-lg sm:text-xl font-bold text-center mb-5">{c.areas_title}</h3>
          <div className="grid sm:grid-cols-2 gap-3">
            {c.areas.map((a, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}
                className="bg-white rounded-2xl border border-teal-100 p-4 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-start gap-3">
                  <span className="text-2xl flex-shrink-0">{a.icon}</span>
                  <div>
                    <h4 className="font-semibold text-sm mb-1">{a.title}</h4>
                    <p className="text-xs text-muted-foreground leading-relaxed">{a.body}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Form */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="bg-white rounded-3xl border border-teal-100 shadow-xl overflow-hidden max-w-2xl mx-auto">
          <div className="bg-gradient-to-r from-teal-600 to-cyan-600 px-6 py-5 text-center">
            <h3 className="font-heading text-lg font-bold text-white mb-1">{c.form_title}</h3>
            <p className="text-teal-100 text-sm">{c.form_subtitle}</p>
          </div>
          <div className="p-6 sm:p-8">
            {status.success ? (
              <div className="text-center py-8">
                <div className="w-16 h-16 rounded-full bg-teal-100 flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-9 h-9 text-teal-600" />
                </div>
                <h3 className="font-heading text-lg font-bold mb-2">{c.success_title}</h3>
                <p className="text-sm text-muted-foreground">{c.success_text}</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <Field label={c.form_name} value={form.nombre} onChange={v => setForm(f => ({ ...f, nombre: v }))} required />
                  <Field label={c.form_edad} type="number" value={form.edad} onChange={v => setForm(f => ({ ...f, edad: v }))} required />
                </div>
                <Field label="Email" type="email" value={form.email} onChange={v => setForm(f => ({ ...f, email: v }))} required />
                <Field label={c.form_telefono} value={form.telefono} onChange={v => setForm(f => ({ ...f, telefono: v }))} required />
                <Field label={c.form_ciudad} value={form.ciudad} onChange={v => setForm(f => ({ ...f, ciudad: v }))} required />
                <Field label={c.form_profesion} value={form.profesion} onChange={v => setForm(f => ({ ...f, profesion: v }))} />
                <Field label={c.form_habilidades} value={form.habilidades} onChange={v => setForm(f => ({ ...f, habilidades: v }))} />
                <Field label={c.form_aportar} textarea value={form.que_puedes_aportar} onChange={v => setForm(f => ({ ...f, que_puedes_aportar: v }))} />
                <div className="grid sm:grid-cols-2 gap-4">
                  <Field label={c.form_horas} value={form.horas_disponibles} onChange={v => setForm(f => ({ ...f, horas_disponibles: v }))} />
                  <Field label={c.form_area} value={form.area_interes} onChange={v => setForm(f => ({ ...f, area_interes: v }))} />
                </div>
                <Field label={c.form_redes} value={form.redes_sociales} onChange={v => setForm(f => ({ ...f, redes_sociales: v }))} required />
                <Field label={c.form_motivacion} textarea value={form.motivacion} onChange={v => setForm(f => ({ ...f, motivacion: v }))} required />
                {status.error && (
                  <div className="bg-red-50 border border-red-200 rounded-xl px-4 py-3 flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 text-red-500 flex-shrink-0" />
                    <p className="text-xs text-red-700 font-medium">{status.error}</p>
                  </div>
                )}
                <button type="submit" disabled={status.submitting}
                  className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-teal-600 to-cyan-600 text-white font-bold text-sm shadow-lg hover:shadow-teal-500/30 transition-all disabled:opacity-50 flex items-center justify-center gap-2">
                  {status.submitting ? <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> {common.submitting}</> : <><Satellite className="w-4 h-4" /> {c.form_submit}</>}
                </button>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Field({ label, value, onChange, type = 'text', required = false, textarea = false }) {
  const base = "w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-teal-500 focus:bg-white transition-all";
  return (
    <div>
      <label className="block text-xs font-bold text-muted-foreground mb-1.5">{label}{required && <span className="text-red-500"> *</span>}</label>
      {textarea ? <textarea value={value} onChange={e => onChange(e.target.value)} rows={3} className={base + ' resize-none'} /> : <input type={type} value={value} onChange={e => onChange(e.target.value)} required={required} className={base} />}
    </div>
  );
}