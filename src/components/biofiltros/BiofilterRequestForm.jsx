import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { CheckCircle, Loader2 } from 'lucide-react';
import { useLang } from '@/lib/LanguageContext';
import { base44 } from '@/api/base44Client';

export default function BiofilterRequestForm({ type, onSuccess }) {
  const { lang } = useLang();
  const lng = lang === 'en' ? 'en' : 'es';
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(null);
  const [form, setForm] = useState({
    full_name: '', email: '', phone: '', location: '',
    water_problem: '', organization_type: '', help_offered: '', message: '',
  });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await base44.functions.invoke('notifyNewBiofilterRequest', {
        applicant_type: type,
        ...form,
      });
      setSuccess(true);
      setTimeout(() => { onSuccess?.(); }, 2500);
    } catch (err) {
      setError(err.message || 'Error al enviar');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="text-center py-8">
        <CheckCircle className="w-12 h-12 text-emerald-600 mx-auto mb-3" />
        <p className="font-bold text-sm text-foreground mb-1">
          {lng === 'en' ? 'Request sent!' : '¡Solicitud enviada!'}
        </p>
        <p className="text-xs text-muted-foreground">
          {lng === 'en' ? 'Our team will contact you soon.' : 'Nuestro equipo te contactará pronto.'}
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <div>
        <Label className="text-xs">{lng === 'en' ? 'Full name *' : 'Nombre completo *'}</Label>
        <Input name="full_name" value={form.full_name} onChange={handleChange} required className="mt-1 h-9 text-sm" />
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <Label className="text-xs">Email *</Label>
          <Input name="email" type="email" value={form.email} onChange={handleChange} required className="mt-1 h-9 text-sm" />
        </div>
        <div>
          <Label className="text-xs">{lng === 'en' ? 'Phone' : 'Teléfono'}</Label>
          <Input name="phone" value={form.phone} onChange={handleChange} className="mt-1 h-9 text-sm" />
        </div>
      </div>
      <div>
        <Label className="text-xs">
          {type === 'chinampero'
            ? (lng === 'en' ? 'Chinampa location' : 'Ubicación de la chinampa')
            : (lng === 'en' ? 'Location' : 'Ubicación')}
        </Label>
        <Input name="location" value={form.location} onChange={handleChange} className="mt-1 h-9 text-sm" />
      </div>

      {type === 'chinampero' && (
        <div>
          <Label className="text-xs">{lng === 'en' ? 'Describe your water problem' : 'Describe el problema del agua'}</Label>
          <Textarea name="water_problem" value={form.water_problem} onChange={handleChange} rows={3} className="mt-1 text-sm" />
        </div>
      )}

      {type === 'empresa' && (
        <>
          <div>
            <Label className="text-xs">{lng === 'en' ? 'Organization type' : 'Tipo de organización'}</Label>
            <Input name="organization_type" value={form.organization_type} onChange={handleChange} className="mt-1 h-9 text-sm" />
          </div>
          <div>
            <Label className="text-xs">{lng === 'en' ? 'How can you help?' : '¿Cómo pueden ayudar?'}</Label>
            <Textarea name="help_offered" value={form.help_offered} onChange={handleChange} rows={2} className="mt-1 text-sm" />
          </div>
        </>
      )}

      <div>
        <Label className="text-xs">{lng === 'en' ? 'Additional message' : 'Mensaje adicional'}</Label>
        <Textarea name="message" value={form.message} onChange={handleChange} rows={2} className="mt-1 text-sm" />
      </div>

      {error && <p className="text-xs text-destructive">{error}</p>}

      <Button type="submit" disabled={loading} className="w-full h-9 text-sm gap-2">
        {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
        {lng === 'en' ? 'Send request' : 'Enviar solicitud'}
      </Button>
    </form>
  );
}