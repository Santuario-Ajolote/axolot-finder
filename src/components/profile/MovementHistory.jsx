import React, { useState } from 'react';
import { base44 } from '@/api/base44Client';
import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ShoppingBag, Send, TrendingUp, Loader2 } from 'lucide-react';
import { format } from 'date-fns';

export default function MovementHistory({ userEmail }) {
  const [activeTab, setActiveTab] = useState('all');

  // Obtener compras de Magic Axolotl
  const { data: magicPurchases = [] } = useQuery({
    queryKey: ['magicPurchases', userEmail],
    queryFn: async () => {
      return await base44.entities.MagicAxolotlPurchase.filter({
        user_email: userEmail
      });
    }
  });

  // Obtener transferencias enviadas
  const { data: sentTransfers = [] } = useQuery({
    queryKey: ['sentTransfers', userEmail],
    queryFn: async () => {
      return await base44.entities.AjolopesosTransfer.filter({
        from_user_email: userEmail
      });
    }
  });

  // Obtener transferencias recibidas
  const { data: receivedTransfers = [] } = useQuery({
    queryKey: ['receivedTransfers', userEmail],
    queryFn: async () => {
      return await base44.entities.AjolopesosTransfer.filter({
        to_user_email: userEmail
      });
    }
  });

  // Obtener parcelas del usuario
  const { data: userParcels = [] } = useQuery({
    queryKey: ['userParcels', userEmail],
    queryFn: async () => {
      return await base44.entities.ChinampaParcel.filter({
        owner_email: userEmail
      });
    }
  });

  // Combinar todos los movimientos en una línea de tiempo
  const allMovements = [
    ...magicPurchases.map(p => ({
      type: 'purchase_axolotl',
      date: p.created_date,
      title: 'Compra de Ajolote Mágico',
      description: `Variante: ${p.design_variant}`,
      amount: p.cost_ajolopesos,
      icon: ShoppingBag,
      color: 'text-blue-600',
      badge: 'Compra'
    })),
    ...sentTransfers.map(t => ({
      type: 'transfer_sent',
      date: t.created_date,
      title: `Transferencia a ${t.to_user_email.split('@')[0]}`,
      description: t.reason || 'Sin descripción',
      amount: -t.amount,
      icon: Send,
      color: 'text-orange-600',
      badge: 'Enviada'
    })),
    ...receivedTransfers.map(t => ({
      type: 'transfer_received',
      date: t.created_date,
      title: `Recibido de ${t.from_user_email.split('@')[0]}`,
      description: t.reason || 'Sin descripción',
      amount: t.amount,
      icon: Send,
      color: 'text-green-600',
      badge: 'Recibida'
    })),
    ...userParcels.flatMap(parcel =>
      (parcel.price_history || []).map(h => ({
        type: 'price_change',
        date: h.date || parcel.acquisition_date,
        title: `Cambio de precio - Parcela ${parcel.parcel_id}`,
        description: `De ${h.old_price || parcel.base_price} a ${h.new_price || parcel.current_price} ajolopesos`,
        amount: (h.new_price || parcel.current_price) - (h.old_price || parcel.base_price),
        icon: TrendingUp,
        color: h.new_price > (h.old_price || parcel.base_price) ? 'text-green-600' : 'text-red-600',
        badge: h.new_price > (h.old_price || parcel.base_price) ? 'Aumento' : 'Reducción'
      }))
    )
  ].sort((a, b) => new Date(b.date) - new Date(a.date));

  const filteredMovements = allMovements.filter(m => {
    if (activeTab === 'all') return true;
    return m.type.startsWith(activeTab);
  });

  const isLoading = !magicPurchases || !sentTransfers || !receivedTransfers || !userParcels;

  return (
    <Card className="mt-8">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          📊 Registro de Movimientos
        </CardTitle>
        <CardDescription>
          Historial completo de compras, transferencias y cambios de precios
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="all">Todo</TabsTrigger>
            <TabsTrigger value="purchase">Compras</TabsTrigger>
            <TabsTrigger value="transfer">Transferencias</TabsTrigger>
            <TabsTrigger value="price">Precios</TabsTrigger>
          </TabsList>

          <TabsContent value={activeTab} className="mt-6">
            {isLoading ? (
              <div className="flex justify-center py-8">
                <Loader2 className="w-6 h-6 animate-spin text-primary" />
              </div>
            ) : filteredMovements.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                <p>No hay movimientos para mostrar</p>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredMovements.map((movement, idx) => {
                  const Icon = movement.icon;
                  return (
                    <div
                      key={idx}
                      className="flex gap-4 p-4 border border-border/50 rounded-lg hover:bg-accent/5 transition-colors"
                    >
                      {/* Icon */}
                      <div className={`flex-shrink-0 w-10 h-10 rounded-lg bg-opacity-10 flex items-center justify-center ${movement.color.replace('text-', 'bg-')}`}>
                        <Icon className={`w-5 h-5 ${movement.color}`} />
                      </div>

                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2 mb-1">
                          <div>
                            <p className="font-semibold text-foreground">{movement.title}</p>
                            <p className="text-sm text-muted-foreground">{movement.description}</p>
                          </div>
                          <Badge variant="outline" className="whitespace-nowrap">
                            {movement.badge}
                          </Badge>
                        </div>
                        <p className="text-xs text-muted-foreground">
                          {format(new Date(movement.date), 'dd MMM yyyy - HH:mm')}
                        </p>
                      </div>

                      {/* Amount */}
                      {movement.amount && (
                        <div className="flex-shrink-0 text-right">
                          <p className={`font-bold text-lg ${movement.amount > 0 ? 'text-green-600' : movement.amount < 0 ? 'text-red-600' : 'text-foreground'}`}>
                            {movement.amount > 0 ? '+' : ''}{movement.amount}
                          </p>
                          <p className="text-xs text-muted-foreground">ajolopesos</p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </TabsContent>
        </Tabs>

        {/* Summary Stats */}
        {!isLoading && (
          <div className="grid grid-cols-3 gap-4 mt-8 pt-6 border-t border-border">
            <div className="text-center">
              <p className="text-2xl font-bold text-blue-600">{magicPurchases.length}</p>
              <p className="text-xs text-muted-foreground">Ajolotes Comprados</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-orange-600">{sentTransfers.length + receivedTransfers.length}</p>
              <p className="text-xs text-muted-foreground">Transferencias</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-purple-600">{userParcels.length}</p>
              <p className="text-xs text-muted-foreground">Parcelas Activas</p>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}