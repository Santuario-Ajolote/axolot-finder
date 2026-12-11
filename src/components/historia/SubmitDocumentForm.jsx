import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Upload, Plus, Trash2, FileText, Image, Video, BookOpen, HelpCircle, Send, CheckCircle2 } from 'lucide-react';
import { base44 } from '@/api/base44Client';

const TIPOS = [
  { value: 'foto', label: 'Fotografía', icon: Image, color: 'bg-amber-100 text-amber-800 border-amber-200' },
  { value: 'video', label: 'Video', icon: Video, color: 'bg-blue-100 text-blue-800 border-blue-200' },
  { value: 'documento', label: 'Documento / PDF', icon: FileText, color: 'bg-rose-100 text-rose-800 border-rose-200' },
  { value: 'tesis', label: 'Tesis', icon: BookOpen, color: 'bg-violet-100 text-violet-800 border-violet-200' },
  { value: 'otro', label: 'Otro', icon: HelpCircle, color: 'bg-gray-100 text-gray-700 border-gray-200' },
];

export default function SubmitDocumentForm({ onClose, onSuccess }) {
  const [step, setStep] = useState('form'); // 'form' | 'success'
  const [loading, setLoading] = useState(false);
  const [uploadingFiles, setUploadingFiles] = useState(false);
  const [form, setForm] = useState({
    name: '',
    document_type: '',
    description: '',
    author: '',
    year: '',
    submitter_name: '',
    submitter_email: '',
    file_urls: [],
  });
  const [fileNames, setFileNames] = useState([]);

  const set = (k, v) => setForm(p => ({ ...p, [k]: v }));

  const handleFiles = async (e) => {
    const files = Array.from(e.target.files);
    if (!files.length) return;
    setUploadingFiles(true);
    const uploadedUrls = [];
    const names = [];
    for (const file of files) {
      const { file_url } = await base44.integrations.Core.UploadFile({ file });
      uploadedUrls.push(file_url);
      names.push(file.name);
    }
    setForm(p => ({ ...p, file_urls: [...p.file_urls, ...uploadedUrls] }));
    setFileNames(p => [...p, ...names]);
    setUploadingFiles(false);
  };

  const removeFile = (idx) => {
    setForm(p => ({ ...p, file_urls: p.file_urls.filter((_, i) => i !== idx) }));
    setFileNames(p => p.filter((_, i) => i !== idx));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.document_type || !form.description) return;
    setLoading(true);
    await base44.entities.HistoricalDocument.create({ ...form, status: 'pending' });
    setLoading(false);
    setStep('success');
    if (onSuccess) onSuccess();
  };

  if (step === 'success') {
    return (
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
        className="text-center py-10 px-6 space-y-4">
        <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-8 h-8 text-emerald-600" />
        </div>
        <h3 className="font-heading font-bold text-xl text-foreground">¡Documento enviado!</h3>
        <p className="text-sm text-muted-foreground leading-relaxed">
          Tu documento histórico ha sido recibido y está pendiente de revisión. El equipo de AxolotFinder lo revisará y te notificará cuando sea aprobado.
        </p>
        <button onClick={onClose}
          className="mt-2 px-6 py-2 rounded-xl bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors">
          Cerrar
        </button>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5 p-1">
      {/* Tipo de documento */}
      <div>
        <label className="block text-sm font-semibold mb-2">Tipo de documento *</label>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {TIPOS.map(t => {
            const Icon = t.icon;
            return (
              <button type="button" key={t.value}
                onClick={() => set('document_type', t.value)}
                className={`flex items-center gap-2 px-3 py-2.5 rounded-xl border text-sm font-medium transition-all ${form.document_type === t.value ? t.color + ' ring-2 ring-primary/30' : 'bg-card border-border/50 hover:bg-muted/50'}`}>
                <Icon className="w-4 h-4 flex-shrink-0" />
                {t.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Nombre */}
      <div>
        <label className="block text-sm font-semibold mb-1">Nombre del documento *</label>
        <input required value={form.name} onChange={e => set('name', e.target.value)}
          placeholder="Ej: Fotografías del lago de Xochimilco, 1920"
          className="w-full rounded-xl border border-border/60 bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30" />
      </div>

      {/* Descripción */}
      <div>
        <label className="block text-sm font-semibold mb-1">Descripción *</label>
        <textarea required value={form.description} onChange={e => set('description', e.target.value)}
          placeholder="Describe el contenido histórico, su relevancia para Xochimilco y el ajolote..."
          rows={3}
          className="w-full rounded-xl border border-border/60 bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 resize-none" />
      </div>

      {/* Autor y Año */}
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-sm font-semibold mb-1">Autor / Fuente</label>
          <input value={form.author} onChange={e => set('author', e.target.value)}
            placeholder="Autor o institución"
            className="w-full rounded-xl border border-border/60 bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30" />
        </div>
        <div>
          <label className="block text-sm font-semibold mb-1">Año / Período</label>
          <input value={form.year} onChange={e => set('year', e.target.value)}
            placeholder="Ej: 1920 o 1900-1950"
            className="w-full rounded-xl border border-border/60 bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30" />
        </div>
      </div>

      {/* Archivos */}
      <div>
        <label className="block text-sm font-semibold mb-1">Adjuntar archivos (fotos, videos, PDFs)</label>
        <label className={`flex items-center justify-center gap-2 w-full rounded-xl border-2 border-dashed px-4 py-4 cursor-pointer transition-colors text-sm ${uploadingFiles ? 'border-primary/40 bg-primary/5' : 'border-border/50 hover:border-primary/40 hover:bg-primary/5'}`}>
          <Upload className="w-4 h-4 text-muted-foreground" />
          <span className="text-muted-foreground">{uploadingFiles ? 'Subiendo archivos...' : 'Haz clic para adjuntar múltiples archivos'}</span>
          <input type="file" multiple accept="image/*,video/*,.pdf,.doc,.docx"
            onChange={handleFiles} className="hidden" disabled={uploadingFiles} />
        </label>
        {fileNames.length > 0 && (
          <div className="mt-2 space-y-1">
            {fileNames.map((name, i) => (
              <div key={i} className="flex items-center justify-between bg-muted/40 rounded-lg px-3 py-1.5 text-xs">
                <span className="truncate text-foreground">{name}</span>
                <button type="button" onClick={() => removeFile(i)} className="ml-2 text-muted-foreground hover:text-destructive">
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Datos del remitente */}
      <div className="border-t border-border/40 pt-4 space-y-3">
        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Tus datos de contacto</p>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-sm font-semibold mb-1">Tu nombre</label>
            <input value={form.submitter_name} onChange={e => set('submitter_name', e.target.value)}
              placeholder="Nombre completo"
              className="w-full rounded-xl border border-border/60 bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30" />
          </div>
          <div>
            <label className="block text-sm font-semibold mb-1">Tu email</label>
            <input type="email" value={form.submitter_email} onChange={e => set('submitter_email', e.target.value)}
              placeholder="correo@ejemplo.com"
              className="w-full rounded-xl border border-border/60 bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30" />
          </div>
        </div>
      </div>

      {/* Submit */}
      <div className="flex gap-3 pt-2">
        <button type="button" onClick={onClose}
          className="flex-1 py-2.5 rounded-xl border border-border/60 text-sm font-medium hover:bg-muted/50 transition-colors">
          Cancelar
        </button>
        <button type="submit" disabled={loading || uploadingFiles || !form.name || !form.document_type || !form.description}
          className="flex-1 py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors disabled:opacity-50 flex items-center justify-center gap-2">
          <Send className="w-4 h-4" />
          {loading ? 'Enviando...' : 'Enviar documento'}
        </button>
      </div>
    </form>
  );
}