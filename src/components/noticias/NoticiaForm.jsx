import React, { useEffect, useState } from 'react';
import { base44 } from '@/api/base44Client';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { TEMA_OPTIONS } from '@/lib/noticiasConfig';
import { ImagePlus, Loader2 } from 'lucide-react';

const hoy = () => new Date().toISOString().split('T')[0];

export default function NoticiaForm({ open, onOpenChange, onCreated }) {
  const [isAdmin, setIsAdmin] = useState(false);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  const [form, setForm] = useState({
    name: '', description: '', author: '', url: '', year: hoy(), tema: 'ajolotes', foto: '',
  });

  useEffect(() => {
    if (!open) return;
    base44.auth.me().then((u) => setIsAdmin(u?.role === 'admin')).catch(() => setIsAdmin(false));
  }, [open]);

  const set = (field) => (e) => setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const handlePhoto = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setError('');
    try {
      const { file_url } = await base44.integrations.Core.UploadPublicFile({ file });
      setForm((prev) => ({ ...prev, foto: file_url }));
    } catch {
      setError('No pudimos subir la foto. Intenta de nuevo.');
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.description.trim()) {
      setError('El título y el resumen son obligatorios.');
      return;
    }
    setSaving(true);
    setError('');
    try {
      const user = await base44.auth.me().catch(() => null);
      await base44.entities.HistoricalDocument.create({
        name: form.name.trim(),
        document_type: 'noticia_automatica',
        description: form.description.trim(),
        author: form.author.trim() || 'Redacción Santuario Ajolote',
        year: form.year || hoy(),
        status: isAdmin ? 'approved' : 'pending',
        admin_notes: JSON.stringify({
          tema: form.tema,
          url: form.url.trim(),
          fuente: form.author.trim(),
          manual: true,
          verificado: isAdmin,
        }),
        submitter_name: user?.full_name || 'Redacción Santuario Ajolote',
        submitter_email: user?.email || '',
        file_urls: form.foto ? [form.foto] : [],
      });
      onCreated(isAdmin);
      onOpenChange(false);
      setForm({ name: '', description: '', author: '', url: '', year: hoy(), tema: 'ajolotes', foto: '' });
    } catch {
      setError('No se pudo guardar la noticia. Intenta de nuevo.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[92vh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="font-heading">Agregar noticia</DialogTitle>
          <DialogDescription>
            Publica una nota en el portal. Las notas de la redacción se publican de inmediato; las de la comunidad
            pasan a revisión editorial.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-3">
          <div className="space-y-1.5">
            <Label htmlFor="noticia-titulo">Título</Label>
            <Input id="noticia-titulo" value={form.name} onChange={set('name')} placeholder="Titular de la nota" />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="noticia-resumen">Resumen o nota completa</Label>
            <Textarea id="noticia-resumen" rows={5} value={form.description} onChange={set('description')} placeholder="Qué pasó, dónde, cuándo y con qué fuente" />
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="noticia-fuente">Fuente o autoría</Label>
              <Input id="noticia-fuente" value={form.author} onChange={set('author')} placeholder="Medio, autor o Redacción" />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="noticia-fecha">Fecha</Label>
              <Input id="noticia-fecha" type="date" value={form.year} onChange={set('year')} />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label>Tema</Label>
            <Select value={form.tema} onValueChange={(v) => setForm((prev) => ({ ...prev, tema: v }))}>
              <SelectTrigger className="w-full rounded-xl">
                <SelectValue placeholder="Tema de la nota" />
              </SelectTrigger>
              <SelectContent>
                {TEMA_OPTIONS.map((o) => (
                  <SelectItem key={o.value} value={o.value}>{o.label}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="noticia-url">Enlace a la fuente (opcional)</Label>
            <Input id="noticia-url" type="url" value={form.url} onChange={set('url')} placeholder="https://" />
          </div>

          <div className="space-y-1.5">
            <Label>Fotografía</Label>
            <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-dashed border-border px-3 py-3 text-sm text-muted-foreground hover:bg-muted/40">
              {uploading ? <Loader2 className="h-4 w-4 animate-spin" /> : <ImagePlus className="h-4 w-4" />}
              <span>{form.foto ? 'Foto cargada · cambiar' : 'Subir foto de la nota'}</span>
              <input type="file" accept="image/*" className="hidden" onChange={handlePhoto} />
            </label>
            {form.foto && <img src={form.foto} alt="Vista previa" className="h-28 w-full rounded-xl object-cover" />}
            <p className="text-[11px] text-muted-foreground">
              Sin foto usamos la imagen editorial del tema.
            </p>
          </div>

          {error && <p className="text-xs font-medium text-destructive">{error}</p>}

          <div className="flex justify-end gap-2 pt-1">
            <Button type="button" variant="ghost" onClick={() => onOpenChange(false)}>Cancelar</Button>
            <Button type="submit" disabled={saving || uploading} className="gap-2">
              {saving && <Loader2 className="h-4 w-4 animate-spin" />}
              {isAdmin ? 'Publicar' : 'Enviar a revisión'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}