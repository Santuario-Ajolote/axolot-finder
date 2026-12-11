import React, { useState } from 'react';
import { base44 } from '@/api/base44Client';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check, Zap, Crown, Loader2 } from 'lucide-react';

const PAQUETES = [
  {
    id: 'starter',
    nombre: 'Starter Pack',
    icono: '🪙',
    ajolopesos: 200,
    precio: 100,
    features: ['200 Ajolopesos', 'Acceso inmediato', 'Sin restricciones'],
    popular: false,
  },
  {
    id: 'pro',
    nombre: 'Pro Pack',
    icono: '⭐',
    ajolopesos: 1500,
    precio: 500,
    features: ['1500 Ajolopesos', 'Ahorra 20%', 'Prioridad en eventos'],
    popular: true,
  },
  {
    id: 'ultra',
    nombre: 'Ultra Pack',
    icono: '👑',
    ajolopesos: 3500,
    precio: 2000,
    features: ['3500 Ajolopesos', 'Ahorra 30%', 'Distintivo especial'],
    popular: false,
  },
];

export default function AjolopesoShop() {
  const [loading, setLoading] = useState(false);
  const [selectedPaquete, setSelectedPaquete] = useState(null);
  const [resultado] = useState(() => new URLSearchParams(window.location.search).get('compra'));

  const handleCompra = async (paquete) => {
    // En vista previa la app corre dentro de un iframe: abrimos la pestaña de pago
    // de forma sincrónica para que el navegador no la bloquee.
    const isFramed = window.self !== window.top;
    const checkoutTab = isFramed ? window.open('', '_blank') : null;
    if (isFramed && !checkoutTab) {
      alert('Permite las ventanas emergentes para continuar al pago.');
      return;
    }
    if (checkoutTab) checkoutTab.opener = null;

    setLoading(true);
    setSelectedPaquete(paquete.id);

    try {
      const response = await base44.functions.invoke('createAjolopesoCheckout', {
        paquete: paquete.id,
      });

      const url = response.data?.url;
      if (!url) throw new Error('No se pudo iniciar el pago');

      if (checkoutTab) checkoutTab.location.replace(url);
      else window.location.assign(url);
    } catch (error) {
      console.error('Error:', error);
      checkoutTab?.close();
      alert('Error al procesar la compra. Intenta de nuevo.');
    } finally {
      setLoading(false);
      setSelectedPaquete(null);
    }
  };

  return (
    <div className="w-full">
      <div className="mb-8 text-center">
        <h2 className="font-heading text-3xl font-bold flex items-center justify-center gap-2">
          <span className="text-3xl">🛒</span> Tienda de Ajolopesos
        </h2>
        <p className="text-muted-foreground mt-2">Compra Ajolopesos y aumenta tu poder de conservación</p>
      </div>

      {resultado === 'exitosa' && (
        <div className="mb-6 rounded-xl border border-emerald-300 bg-emerald-50 p-4 text-center text-sm font-semibold text-emerald-800">
          Pago recibido. Tus Ajolopesos se acreditarán en cuanto Stripe confirme la compra.
        </div>
      )}

      <div className="grid md:grid-cols-3 gap-6">
        {PAQUETES.map((paquete, idx) => (
          <motion.div
            key={paquete.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="h-full"
          >
            <Card className={`rounded-2xl border-border/50 h-full flex flex-col relative overflow-hidden ${
              paquete.popular ? 'ring-2 ring-accent shadow-lg scale-105' : ''
            }`}>
              {paquete.popular && (
                <div className="absolute top-0 right-0 bg-accent text-accent-foreground px-4 py-1 rounded-bl-lg text-xs font-bold">
                  MÁS POPULAR
                </div>
              )}

              <CardHeader>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-4xl">{paquete.icono}</span>
                  {paquete.id === 'starter' && <Zap className="w-5 h-5 text-primary" />}
                  {paquete.id === 'pro' && <Crown className="w-5 h-5 text-accent" />}
                  {paquete.id === 'ultra' && <Crown className="w-5 h-5 text-yellow-500" />}
                </div>
                <CardTitle className="font-heading text-2xl">{paquete.nombre}</CardTitle>
              </CardHeader>

              <CardContent className="flex-1 flex flex-col">
                <div className="mb-6">
                  <div className="flex items-baseline gap-1 mb-2">
                    <span className="text-4xl font-bold text-primary">{paquete.ajolopesos.toLocaleString()}</span>
                    <span className="text-muted-foreground">ALP</span>
                  </div>
                  <div className="flex items-baseline gap-1">
                    <span className="text-2xl font-bold">${paquete.precio.toLocaleString()}</span>
                    <span className="text-sm text-muted-foreground">MXN</span>
                  </div>
                  {paquete.id !== 'starter' && (
                    <p className="text-xs text-emerald-600 font-semibold mt-2">
                      {paquete.id === 'pro' ? '💰 Ahorra 20%' : '💰 Ahorra 30%'}
                    </p>
                  )}
                </div>

                <div className="space-y-3 mb-6 flex-1">
                  {paquete.features.map((feature, i) => (
                    <div key={i} className="flex items-start gap-2 text-sm">
                      <Check className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                      <span className="text-foreground">{feature}</span>
                    </div>
                  ))}
                </div>

                <Button
                  onClick={() => handleCompra(paquete)}
                  disabled={loading && selectedPaquete === paquete.id}
                  className="w-full gap-2"
                  variant={paquete.popular ? 'default' : 'outline'}
                >
                  {loading && selectedPaquete === paquete.id ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Procesando...
                    </>
                  ) : (
                    <>
                      <span>Comprar Ahora</span>
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="mt-8 p-6 bg-primary/5 rounded-xl border border-primary/20">
        <p className="text-sm text-foreground text-center">
          ✅ Pagos seguros con Stripe | 🦎 Los Ajolopesos se acreditarán inmediatamente tras la compra
        </p>
      </div>
    </div>
  );
}