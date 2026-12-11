import React, { useState } from 'react';
import { base44 } from '@/api/base44Client';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { X, Upload, CheckCircle2 } from 'lucide-react';

const EMPTY = {
  title: '', authors: '', institution: '', abstract: '',
  doi: '', year: '', publication_type: 'articulo',
  submitter_name: '', submitter_email: '',
  file_urls: [], tags: [], language: 'es',
  title_en: '', full_text: '', journal: '', country: '', latitude: null, longitude: null
};

export default function SubmitPublicationForm({ onClose }) {
  const [form, setForm] = useState({ ...EMPTY });
  const [uploading, setUploading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const set = (k, v) => setForm(p => ({ ...p, [k]: v }));

  const handleFile = async (e) => {
    const files = Array.from(e.target.files);
    if (!files.length) return;
    setUploading(true);
    const urls = [];
    for (const f of files) {
      const res = await base44.integrations.Core.UploadFile({ file: f });
      urls.push(res.file_url);
    }
    setForm(p => ({ ...p, file_urls: [...p.file_urls, ...urls] }));
    setUploading(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!form.title || !form.authors || !form.abstract || !form.submitter_email) {
      setError('Por favor completa los campos obligatorios.');
      return;
    }
    setSubmitting(true);
    await base44.entities.ScientificPublication.create({ ...form, status: 'pending' });
    setSubmitted(true);
    setSubmitting(false);
  };

  if (submitted) {
    return (
      <div className="p-10 text-center space-y-4">
        <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-8 h-8 text-emerald-600" />
        </div>
        <h3 className="font-heading font-bold text-xl">¡Publicación enviada!</h3>
        <p className="text-sm text-muted-foreground">Tu investigación será revisada y publicada pronto.</p>
        <div className="flex gap-3 justify-center pt-2">
          <button onClick={() => { setSubmitted(false); setForm({ ...EMPTY }); }}
            className="text-sm text-primary border border-primary/30 rounded-xl px-4 py-2 hover:bg-primary/5 transition-colors">
            Enviar otra
          </button>
          {onClose && (
            <button onClick={onClose}
              className="text-sm bg-primary text-primary-foreground rounded-xl px-4 py-2 hover:bg-primary/90 transition-colors">
              Cerrar
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-border">
        <h2 className="font-heading font-bold text-base">Compartir Publicación Científica</h2>
        {onClose && (
          <button onClick={onClose} className="w-7 h-7 rounded-full bg-muted/70 hover:bg-muted flex items-center justify-center">
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      <form onSubmit={handleSubmit} className="p-6 space-y-4">

        <div>
          <label className="text-xs font-semibold text-muted-foreground mb-1 block">Título *</label>
          <Input value={form.title} onChange={e => set('title', e.target.value)} required
            placeholder="Título de la publicación" className="rounded-xl" />
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-semibold text-muted-foreground mb-1 block">Autor(es) *</label>
            <Input value={form.authors} onChange={e => set('authors', e.target.value)} required
              placeholder="García, J., Martínez, P." className="rounded-xl" />
          </div>
          <div>
            <label className="text-xs font-semibold text-muted-foreground mb-1 block">Institución</label>
            <Input value={form.institution} onChange={e => set('institution', e.target.value)}
              placeholder="UNAM, Harvard..." className="rounded-xl" />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-semibold text-muted-foreground mb-1 block">Año</label>
            <Input value={form.year} onChange={e => set('year', e.target.value)}
              placeholder="2024" type="number" min="1900" max="2030" className="rounded-xl" />
          </div>
          <div>
            <label className="text-xs font-semibold text-muted-foreground mb-1 block">DOI o enlace</label>
            <Input value={form.doi} onChange={e => set('doi', e.target.value)}
              placeholder="https://doi.org/..." className="rounded-xl" />
          </div>
        </div>

        <div>
          <label className="text-xs font-semibold text-muted-foreground mb-1 block">Resumen *</label>
          <Textarea value={form.abstract} onChange={e => set('abstract', e.target.value)} required
            placeholder="Describe brevemente los objetivos, metodología y resultados..."
            rows={4} className="rounded-xl text-sm" />
        </div>

        {/* Archivo */}
        <div>
          <label className="text-xs font-semibold text-muted-foreground mb-1 block">Adjuntar archivo (PDF, imagen)</label>
          <label className={`flex items-center gap-2 px-4 py-3 rounded-xl border-2 border-dashed cursor-pointer transition-colors ${uploading ? 'border-primary/40 bg-primary/5' : 'border-border/50 hover:border-emerald-400 hover:bg-emerald-50/50'}`}>
            <Upload className="w-4 h-4 text-muted-foreground" />
            <span className="text-sm text-muted-foreground">
              {uploading ? 'Subiendo...' : 'Seleccionar archivo(s)'}
            </span>
            <input type="file" className="hidden" multiple accept=".pdf,.doc,.docx,.jpg,.jpeg,.png" onChange={handleFile} disabled={uploading} />
          </label>
          {form.file_urls.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-2">
              {form.file_urls.map((url, i) => (
                <a key={i} href={url} target="_blank" rel="noopener noreferrer"
                  className="text-xs text-primary border border-primary/20 rounded-lg px-2 py-1 hover:bg-primary/5">
                  📎 Archivo {i + 1}
                </a>
              ))}
            </div>
          )}
        </div>

        {/* Quien envía */}
        <div className="border-t border-border pt-4 grid sm:grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-semibold text-muted-foreground mb-1 block">Tu nombre *</label>
            <Input value={form.submitter_name} onChange={e => set('submitter_name', e.target.value)} required
              placeholder="Nombre completo" className="rounded-xl" />
          </div>
          <div>
            <label className="text-xs font-semibold text-muted-foreground mb-1 block">Tu email *</label>
            <Input value={form.submitter_email} onChange={e => set('submitter_email', e.target.value)} required
              type="email" placeholder="tu@email.com" className="rounded-xl" />
          </div>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl px-4 py-3 text-sm">{error}</div>
        )}

        <div className="flex items-center justify-between pt-1">
          <p className="text-xs text-muted-foreground">* Campos obligatorios</p>
          <Button type="submit" disabled={submitting || uploading}
            className="bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl px-6">
            {submitting ? 'Enviando...' : 'Enviar publicación'}
          </Button>
        </div>
      </form>
    </div>
  );
}