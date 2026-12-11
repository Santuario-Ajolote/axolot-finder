import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Heart, Loader2, CheckCircle2 } from 'lucide-react';
import { base44 } from '@/api/base44Client';

export default function DonationForm() {
  const [formData, setFormData] = useState({
    full_name: '',
    email: '',
    address: '',
    amount: '',
    comments: '',
    allow_contact: false,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const validateForm = () => {
    if (!formData.full_name.trim()) {
      setError('El nombre es obligatorio');
      return false;
    }
    if (!formData.email.trim() || !formData.email.includes('@')) {
      setError('Email válido es obligatorio');
      return false;
    }
    if (!formData.address.trim()) {
      setError('La dirección es obligatoria');
      return false;
    }
    if (!formData.amount || parseFloat(formData.amount) <= 0) {
      setError('Ingresa un monto válido mayor a 0');
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!validateForm()) return;

    // En vista previa la app corre dentro de un iframe: abrimos la pestaña de pago
    // de forma sincrónica para que el navegador no la bloquee.
    const isFramed = window.self !== window.top;
    const checkoutTab = isFramed ? window.open('', '_blank') : null;
    if (isFramed && !checkoutTab) {
      setError('Permite las ventanas emergentes para continuar al pago.');
      return;
    }
    if (checkoutTab) checkoutTab.opener = null;

    setLoading(true);
    try {
      // Crear donación en BD
      const donation = await base44.entities.Donation.create({
        full_name: formData.full_name,
        email: formData.email,
        address: formData.address,
        amount: parseFloat(formData.amount),
        comments: formData.comments,
        allow_contact: formData.allow_contact,
        status: 'pending',
        ajolopesos_awarded: 10000,
      });

      // Crear la sesión de pago en Stripe
      const response = await base44.functions.invoke('createDonationCheckout', {
        donationId: donation.id,
      });

      const url = response.data?.url;
      if (!url) throw new Error('No se pudo iniciar el pago');

      if (checkoutTab) checkoutTab.location.replace(url);
      else window.location.assign(url);

      setSuccess(true);
      setFormData({
        full_name: '',
        email: '',
        address: '',
        amount: '',
        comments: '',
        allow_contact: false,
      });
      setTimeout(() => setSuccess(false), 8000);
    } catch (err) {
      console.error('Error:', err);
      checkoutTab?.close();
      setError('Error al procesar la donación. Intenta más tarde.');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <Card className="border-emerald-200 bg-emerald-50">
        <CardContent className="pt-6">
          <div className="flex items-start gap-4">
            <CheckCircle2 className="w-6 h-6 text-emerald-600 mt-1 flex-shrink-0" />
            <div>
              <h3 className="font-semibold text-emerald-900 mb-1">¡Gracias por donar!</h3>
              <p className="text-sm text-emerald-800">Se abrió la pasarela segura de Stripe para completar el pago. Los 10,000 Ajolopesos se acreditan en cuanto Stripe confirme la donación.</p>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="max-w-md mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Heart className="w-5 h-5 text-destructive" />
          Formulario de Donación
        </CardTitle>
        <CardDescription>
          Ayuda a salvar el ajolote mexicano con tu contribución
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-sm font-medium mb-1.5 block">Nombre Completo *</label>
            <Input
              type="text"
              name="full_name"
              value={formData.full_name}
              onChange={handleChange}
              placeholder="Tu nombre"
              required
            />
          </div>

          <div>
            <label className="text-sm font-medium mb-1.5 block">Email *</label>
            <Input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="tu@email.com"
              required
            />
          </div>

          <div>
            <label className="text-sm font-medium mb-1.5 block">Dirección *</label>
            <Input
              type="text"
              name="address"
              value={formData.address}
              onChange={handleChange}
              placeholder="Tu dirección"
              required
            />
          </div>

          <div>
            <label className="text-sm font-medium mb-1.5 block">Monto de Donación (MXN) *</label>
            <Input
              type="number"
              name="amount"
              value={formData.amount}
              onChange={handleChange}
              placeholder="50.00"
              min="1"
              step="0.01"
              required
            />
          </div>

          <div>
            <label className="text-sm font-medium mb-1.5 block">Comentarios (opcional)</label>
            <Textarea
              name="comments"
              value={formData.comments}
              onChange={handleChange}
              placeholder="Comparte por qué apoyas la conservación del ajolote..."
              rows={3}
            />
          </div>

          <div className="flex items-center gap-2">
            <Checkbox
              id="allow_contact"
              name="allow_contact"
              checked={formData.allow_contact}
              onChange={handleChange}
            />
            <label htmlFor="allow_contact" className="text-sm text-muted-foreground cursor-pointer">
              Permitir contacto futuro
            </label>
          </div>

          {error && (
            <div className="p-3 rounded-lg bg-destructive/10 text-destructive text-sm">
              {error}
            </div>
          )}

          <Button type="submit" disabled={loading} className="w-full" size="lg">
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin mr-2" />
                Procesando...
              </>
            ) : (
              <>
                <Heart className="w-4 h-4 mr-2" />
                Continuar con la Donación
              </>
            )}
          </Button>

          <p className="text-xs text-muted-foreground text-center">
            Recibirás 10,000 Ajolopesos + correo de agradecimiento y confirmación
          </p>
        </form>
      </CardContent>
    </Card>
  );
}