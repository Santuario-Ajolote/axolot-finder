import React, { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { ShoppingCart, Leaf, Check, AlertCircle } from 'lucide-react';
import { toast } from 'sonner';

export default function ParcelMarketplace({ project, parcels, userEmail, onPurchaseSuccess }) {
  const [selectedParcel, setSelectedParcel] = useState(null);
  const [confirmPurchase, setConfirmPurchase] = useState(false);
  const queryClient = useQueryClient();

  const availableParcels = parcels.filter(p => p.status === 'available').slice(0, 20);

  const purchaseMutation = useMutation({
    mutationFn: async (parcelId) => {
      const response = await base44.functions.invoke('purchaseChinampaParcel', {
        parcel_id: parcelId
      });
      return response.data;
    },
    onSuccess: (data) => {
      toast.success('Parcela adquirida exitosamente');
      setConfirmPurchase(false);
      setSelectedParcel(null);
      onPurchaseSuccess();
      queryClient.invalidateQueries({ queryKey: ['chinampaParcels'] });
    },
    onError: (error) => {
      toast.error(error.message || 'Error en la compra');
    }
  });

  if (!userEmail) {
    return (
      <Card className="border-destructive bg-destructive/5">
        <CardContent className="pt-6">
          <p className="text-center text-destructive">Debes iniciar sesión para comprar parcelas</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      {/* Marketplace Info */}
      <Card className="border-primary/20 bg-gradient-to-r from-primary/5 to-accent/5">
        <CardContent className="pt-6">
          <div className="flex gap-4 items-start">
            <ShoppingCart className="w-8 h-8 text-primary flex-shrink-0" />
            <div>
              <h3 className="font-semibold mb-2">Marketplace de Parcelas de Conservación</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Adquiere parcelas virtuales de 9 m² (3×3 metros) para proteger directamente el hábitat del ajolote 
                en Xochimilco. Tu inversión financia restauración ecológica, biofiltros y monitoreo ambiental.
              </p>
              <div className="flex gap-4 text-sm">
                <div>
                  <strong>{availableParcels.length}</strong> parcelas disponibles
                </div>
                <div>
                  <strong>Precio base:</strong> {project.base_price.toLocaleString()} 🫧
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Available Parcels Grid */}
      <div>
        <h3 className="text-lg font-semibold mb-4">Parcelas Disponibles</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {availableParcels.length > 0 ? (
            availableParcels.map((parcel) => (
              <Card key={parcel.id} className="hover:border-primary/50 transition cursor-pointer" onClick={() => setSelectedParcel(parcel)}>
                <CardContent className="pt-6">
                  <div className="space-y-4">
                    <div>
                      <Badge className="bg-emerald-100 text-emerald-800 mb-3">
                        <Leaf className="w-3 h-3 mr-1" />
                        Disponible
                      </Badge>
                      <h4 className="font-semibold text-lg mb-1">{parcel.parcel_id}</h4>
                      <p className="text-sm text-muted-foreground">Parcela de conservación</p>
                    </div>

                    <div className="grid grid-cols-2 gap-4 p-4 bg-secondary/30 rounded-lg">
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">Tamaño</p>
                        <p className="font-semibold text-primary">{parcel.size_sqm} m²</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">Dimensión</p>
                        <p className="font-semibold text-primary">3×3 m</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">Precio Actual</p>
                        <p className="font-bold text-accent text-lg">{parcel.current_price.toLocaleString()}</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">Unidad</p>
                        <p className="font-semibold">Ajolopesos</p>
                      </div>
                    </div>

                    <div className="p-4 bg-primary/5 rounded-lg border border-primary/20">
                      <p className="text-xs font-semibold text-muted-foreground mb-2">CRECIMIENTO PROYECTADO</p>
                      <div className="grid grid-cols-3 gap-2 text-xs">
                        <div>
                          <p className="text-muted-foreground">3 meses</p>
                          <p className="font-bold text-primary">
                            {Math.round(parcel.current_price * Math.pow(1.03, 3)).toLocaleString()}
                          </p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">6 meses</p>
                          <p className="font-bold text-primary">
                            {Math.round(parcel.current_price * Math.pow(1.03, 6)).toLocaleString()}
                          </p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">12 meses</p>
                          <p className="font-bold text-primary">
                            {Math.round(parcel.current_price * Math.pow(1.03, 12)).toLocaleString()}
                          </p>
                        </div>
                      </div>
                    </div>

                    <Button 
                      className="w-full bg-primary hover:bg-primary/90"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedParcel(parcel);
                      }}
                    >
                      <ShoppingCart className="w-4 h-4 mr-2" />
                      Adquirir Parcela
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))
          ) : (
            <Card className="col-span-full border-amber-500/20 bg-amber-50 dark:bg-amber-950/20">
              <CardContent className="pt-6">
                <div className="flex items-center gap-4">
                  <AlertCircle className="w-8 h-8 text-amber-600 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-amber-900 dark:text-amber-100">No hay parcelas disponibles</p>
                    <p className="text-sm text-amber-800 dark:text-amber-200">
                      Todas las parcelas de esta etapa han sido vendidas. Pronto estarán disponibles nuevas áreas de conservación.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>

      {/* Purchase Confirmation Dialog */}
      {selectedParcel && (
        <Dialog open={!!selectedParcel} onOpenChange={() => setSelectedParcel(null)}>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Leaf className="w-5 h-5 text-emerald-600" />
                Confirmar Adquisición de Parcela
              </DialogTitle>
            </DialogHeader>

            <div className="space-y-6">
              {/* Parcel Summary */}
              <div className="p-4 border border-border/50 rounded-lg space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Parcela ID:</span>
                  <strong>{selectedParcel.parcel_id}</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Superficie:</span>
                  <strong>{selectedParcel.size_sqm} m² (3×3 m)</strong>
                </div>
                <div className="flex justify-between border-t pt-3">
                  <span className="text-sm text-muted-foreground">Precio:</span>
                  <strong className="text-lg text-primary">
                    {selectedParcel.current_price.toLocaleString()} 🫧
                  </strong>
                </div>
              </div>

              {/* Contract Info */}
              <div className="p-4 bg-primary/5 rounded-lg border border-primary/20">
                <h4 className="font-semibold text-sm mb-3">Lo que recibirás:</h4>
                <ul className="space-y-2 text-sm">
                  <li className="flex gap-2">
                    <Check className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                    <span>Activo digital de conservación transferible</span>
                  </li>
                  <li className="flex gap-2">
                    <Check className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                    <span>Certificado digital de propiedad</span>
                  </li>
                  <li className="flex gap-2">
                    <Check className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                    <span>Contrato electrónico de compra-venta</span>
                  </li>
                  <li className="flex gap-2">
                    <Check className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                    <span>Participación en conservación del hábitat del ajolote</span>
                  </li>
                  <li className="flex gap-2">
                    <Check className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                    <span>Acceso a datos ecológicos y monitoreo</span>
                  </li>
                </ul>
              </div>

              {/* Legal Notice */}
              <div className="p-3 bg-secondary/30 rounded-lg border border-border/50">
                <p className="text-xs text-muted-foreground">
                  <strong>Nota Legal:</strong> Esta parcela virtual representa participación simbólica y ecológica en 
                  la conservación del humedal. No otorga propiedad legal sobre la tierra real, conforme a la legislación mexicana.
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3">
                <Button 
                  variant="outline" 
                  className="flex-1"
                  onClick={() => setSelectedParcel(null)}
                >
                  Cancelar
                </Button>
                <Button 
                  className="flex-1 bg-primary hover:bg-primary/90"
                  onClick={() => {
                    purchaseMutation.mutate(selectedParcel.id);
                  }}
                  disabled={purchaseMutation.isPending}
                >
                  {purchaseMutation.isPending ? 'Procesando...' : 'Adquirir Parcela'}
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}