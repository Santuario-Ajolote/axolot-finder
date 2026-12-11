import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Leaf, ShoppingCart, Loader2, AlertCircle } from 'lucide-react';
import { toast } from 'sonner';

export default function ChinampaCompactMap() {
  const [selectedParcel, setSelectedParcel] = useState(null);
  const [showPurchaseDialog, setShowPurchaseDialog] = useState(false);
  const queryClient = useQueryClient();

  const { data: project } = useQuery({
    queryKey: ['chinampaProject'],
    queryFn: async () => {
      const projects = await base44.entities.ChinampaProject.list();
      return projects && projects.length > 0 ? projects[0] : null;
    }
  });

  const { data: parcels = [] } = useQuery({
    queryKey: ['chinampaParcels'],
    queryFn: () => base44.entities.ChinampaParcel.list(),
  });

  const { data: userProfile } = useQuery({
    queryKey: ['userProfile'],
    queryFn: async () => {
      const user = await base44.auth.me();
      if (!user) return null;
      const profiles = await base44.entities.UserProfile.filter({ user_email: user.email });
      return profiles[0] || null;
    }
  });

  const purchaseMutation = useMutation({
    mutationFn: async (parcelId) => {
      const response = await base44.functions.invoke('purchaseChinampaParcel', { parcelId });
      return response.data;
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['chinampaParcels', 'userProfile', 'userParcels'] });
      setShowPurchaseDialog(false);
      setSelectedParcel(null);
      toast.success('🎉 ¡Parcela comprada! Tu propiedad ha sido registrada en Mis Coleccionables');
    },
    onError: (error) => {
      toast.error(error.response?.data?.error || 'Error al comprar parcela');
    }
  });

  if (!project) return null;

  // Grid reducido 9x7 = 63 parcelas para visualizar
  const cols = 9;
  const rows = 7;
  const grid = [];

  for (let i = 0; i < rows; i++) {
    for (let j = 0; j < cols; j++) {
      const parcelNumber = i * cols + j + 1;
      const existing = parcels.find(p => p.parcel_id === `CHINAMPA-${String(parcelNumber).padStart(3, '0')}`);

      grid.push({
        id: `CHINAMPA-${String(parcelNumber).padStart(3, '0')}`,
        status: existing?.status || 'available',
        price: existing?.current_price || project?.base_price,
      });
    }
  }

  const availableParcels = grid.filter(p => p.status === 'available').length;

  return (
    <Card className="border-emerald-200/50">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2 text-lg">
            <Leaf className="w-4 h-4 text-emerald-600" />
            Selecciona tu Parcela en Xochimilco
          </CardTitle>
          <Badge variant="outline" className="text-xs">{availableParcels} disponibles</Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Mini Grid */}
        <div className="flex justify-center overflow-x-auto pb-2">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(9, 48px)',
              gap: '3px',
              padding: '1.5rem',
              backgroundColor: '#f0fdf4',
              borderRadius: '0.75rem',
              border: '2px solid #d1fae5'
            }}
          >
            {grid.map((parcel) => (
              <motion.button
                key={parcel.id}
                onClick={() => {
                  setSelectedParcel(parcel);
                  if (parcel.status === 'available') {
                    setShowPurchaseDialog(true);
                  }
                }}
                whileHover={{ scale: 1.15 }}
                whileTap={{ scale: 0.95 }}
                className={`
                  aspect-square rounded-md border-2 transition-all relative
                  ${parcel.status === 'available' ? 'bg-emerald-100 border-emerald-400 hover:bg-emerald-200 hover:shadow-lg hover:shadow-emerald-300 cursor-pointer' : 'bg-primary/25 border-primary/40 cursor-default'}
                `}
                title={`${parcel.id}`}
              >
                {parcel.status === 'available' ? (
                  <span className="text-sm text-emerald-700 font-bold">+</span>
                ) : (
                  <span className="text-sm text-primary font-bold">✓</span>
                )}
              </motion.button>
            ))}
          </div>
        </div>

        {/* Purchase Dialog */}
        <Dialog open={showPurchaseDialog} onOpenChange={setShowPurchaseDialog}>
          <DialogContent className="max-w-sm">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Leaf className="w-5 h-5 text-emerald-600" />
                Confirmar Compra de Parcela
              </DialogTitle>
            </DialogHeader>

            {selectedParcel && userProfile && (
              <div className="space-y-4">
                {/* Parcel Details */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-emerald-50 p-4 rounded-lg border border-emerald-200">
                    <p className="text-xs text-muted-foreground font-semibold">PARCELA ID</p>
                    <p className="font-bold text-emerald-700 text-sm">{selectedParcel.id}</p>
                    <p className="text-xs text-emerald-600 mt-1">Área: 9 m²</p>
                  </div>
                  <div className="bg-primary/5 p-4 rounded-lg border border-primary/20">
                    <p className="text-xs text-muted-foreground font-semibold">PRECIO</p>
                    <p className="font-bold text-primary text-lg">${(selectedParcel.price || 0).toLocaleString()}</p>
                    <p className="text-xs text-primary/60 mt-1">Ajolopesos</p>
                  </div>
                </div>

                {/* Balance Check */}
                <div className={`p-4 rounded-lg border-2 ${userProfile.total_ajolopesos >= selectedParcel.price ? 'bg-emerald-50 border-emerald-200' : 'bg-destructive/10 border-destructive/20'}`}>
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-xs font-semibold text-muted-foreground">TU BALANCE</p>
                    <p className={`font-bold ${userProfile.total_ajolopesos >= selectedParcel.price ? 'text-emerald-700' : 'text-destructive'}`}>
                      ${userProfile.total_ajolopesos.toLocaleString()}
                    </p>
                  </div>
                  {userProfile.total_ajolopesos < selectedParcel.price && (
                    <p className="text-xs text-destructive">
                      Te faltan ${(selectedParcel.price - userProfile.total_ajolopesos).toLocaleString()} Ajolopesos
                    </p>
                  )}
                </div>

                {/* Contract Info */}
                <div className="bg-blue-50 p-4 rounded-lg border border-blue-200 space-y-2">
                  <p className="font-semibold text-blue-900 text-sm">📜 Términos del Contrato</p>
                  <ul className="space-y-1 text-xs text-blue-800">
                    <li>✓ Duración: 1 año renovable</li>
                    <li>✓ Valor acumulado en Ajolopesos</li>
                    <li>✓ Certificado de propiedad digital</li>
                    <li>✓ Opciones: Renovar, vender o canjear</li>
                  </ul>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-2 pt-2">
                  <Button
                    variant="outline"
                    onClick={() => {
                      setShowPurchaseDialog(false);
                      setSelectedParcel(null);
                    }}
                    className="flex-1 h-10"
                    disabled={purchaseMutation.isPending}
                  >
                    Cancelar
                  </Button>
                  <Button
                    onClick={() => {
                      if (userProfile.total_ajolopesos >= selectedParcel.price) {
                        purchaseMutation.mutate(selectedParcel.id);
                      }
                    }}
                    disabled={purchaseMutation.isPending || userProfile.total_ajolopesos < selectedParcel.price}
                    className="flex-1 bg-emerald-600 hover:bg-emerald-700 h-10 gap-2"
                  >
                    {purchaseMutation.isPending ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Comprando...
                      </>
                    ) : (
                      <>
                        <ShoppingCart className="w-4 h-4" />
                        Confirmar Compra
                      </>
                    )}
                  </Button>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </CardContent>
    </Card>
  );
}