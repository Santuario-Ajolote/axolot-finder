import React, { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Send, Loader2, AlertCircle } from 'lucide-react';
import { toast } from 'sonner';

export default function AjolopesosTransferForm({ userEmail, currentAjolopesos }) {
  const [open, setOpen] = useState(false);
  const [toEmail, setToEmail] = useState('');
  const [amount, setAmount] = useState('');
  const [reason, setReason] = useState('');
  const queryClient = useQueryClient();

  const transferMutation = useMutation({
    mutationFn: async (data) => {
      // Validar saldo suficiente
      if (data.amount > currentAjolopesos) {
        throw new Error('Saldo insuficiente de ajolopesos');
      }

      // Crear registro de transferencia
      await base44.entities.AjolopesosTransfer.create({
        from_user_email: userEmail,
        to_user_email: data.toEmail,
        amount: data.amount,
        reason: data.reason || 'Sin especificar',
        status: 'completed'
      });

      // Obtener perfiles de usuario
      const fromProfiles = await base44.entities.UserProfile.filter({ user_email: userEmail });
      const toProfiles = await base44.asServiceRole.entities.UserProfile.filter({ user_email: data.toEmail });

      if (fromProfiles.length === 0) throw new Error('Tu perfil no existe');
      
      // Actualizar saldo del remitente
      const newFromBalance = (fromProfiles[0].total_ajolopesos || 0) - data.amount;
      await base44.entities.UserProfile.update(fromProfiles[0].id, {
        total_ajolopesos: newFromBalance
      });

      if (toProfiles.length === 0) {
        // Crear perfil del destinatario si no existe
        await base44.asServiceRole.entities.UserProfile.create({
          user_email: data.toEmail,
          total_ajolopesos: data.amount
        });
      } else {
        // Actualizar saldo del destinatario
        const newToBalance = (toProfiles[0].total_ajolopesos || 0) + data.amount;
        await base44.asServiceRole.entities.UserProfile.update(toProfiles[0].id, {
          total_ajolopesos: newToBalance
        });
      }

      return true;
    },
    onSuccess: () => {
      toast.success('Transferencia completada exitosamente');
      queryClient.invalidateQueries({ queryKey: ['userProfile', 'userTransfers'] });
      setOpen(false);
      setToEmail('');
      setAmount('');
      setReason('');
    },
    onError: (error) => {
      toast.error(`Error: ${error.message}`);
    }
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!toEmail || !amount) {
      toast.error('Por favor completa todos los campos requeridos');
      return;
    }

    const numAmount = parseFloat(amount);
    if (isNaN(numAmount) || numAmount <= 0) {
      toast.error('La cantidad debe ser un número positivo');
      return;
    }

    transferMutation.mutate({
      toEmail,
      amount: numAmount,
      reason
    });
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="sm" variant="outline" className="gap-2">
          <Send className="w-4 h-4" />
          Transferir Ajolopesos
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Transferir Ajolopesos</DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          <div className="p-3 bg-accent/10 border border-accent/30 rounded-lg flex gap-2 text-sm">
            <AlertCircle className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
            <p>Tienes <span className="font-bold">{currentAjolopesos.toLocaleString()}</span> ajolopesos disponibles</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-sm font-medium">Email del destinatario</label>
              <Input
                type="email"
                placeholder="usuario@example.com"
                value={toEmail}
                onChange={(e) => setToEmail(e.target.value)}
                disabled={transferMutation.isPending}
              />
            </div>

            <div>
              <label className="text-sm font-medium">Cantidad de ajolopesos</label>
              <Input
                type="number"
                placeholder="1000"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                disabled={transferMutation.isPending}
                min="1"
              />
            </div>

            <div>
              <label className="text-sm font-medium">Razón (opcional)</label>
              <Textarea
                placeholder="Ej: Donación por contribución al proyecto..."
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                disabled={transferMutation.isPending}
                rows={3}
              />
            </div>

            <Button
              type="submit"
              className="w-full"
              disabled={transferMutation.isPending}
            >
              {transferMutation.isPending ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Procesando...
                </>
              ) : (
                <>
                  <Send className="w-4 h-4 mr-2" />
                  Transferir
                </>
              )}
            </Button>
          </form>
        </div>
      </DialogContent>
    </Dialog>
  );
}