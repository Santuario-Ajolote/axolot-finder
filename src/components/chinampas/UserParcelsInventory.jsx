import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Leaf, TrendingUp, Calendar, Download, Share2, Loader2 } from 'lucide-react';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import { toast } from 'sonner';
import { base44 } from '@/api/base44Client';
import { useState } from 'react';

export default function UserParcelsInventory({ userParcels, user }) {
  const [downloadingId, setDownloadingId] = useState(null);

  const handleDownloadCertificate = async (parcel) => {
    setDownloadingId(parcel.id);
    try {
      const response = await base44.functions.invoke('downloadChinampaParcelCertificate', {
        parcelId: parcel.id
      });

      // Crear descarga desde blob
      const blob = new Blob([response.data], { type: 'application/pdf' });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `certificado-${parcel.parcel_id}.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
      
      toast.success('Certificado PDF descargado');
    } catch (error) {
      console.error('Error descargando certificado:', error);
      toast.error('Error al descargar el certificado');
    } finally {
      setDownloadingId(null);
    }
  };

  const handleShareParcel = (parcel) => {
    const text = `Soy propietario de la parcela ${parcel.parcel_id} en Chinampas Virtuales. Protejo el hábitat del ajolote mexicano con Santuario Ajolote. ¡Únete a la conservación digital!`;
    
    if (navigator.share) {
      navigator.share({
        title: 'Mi Parcela de Conservación',
        text: text,
        url: window.location.href
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(text);
      toast.success('Texto copiado al portapapeles');
    }
  };

  const calculateGrowth = (parcel) => {
    const growth = parcel.current_price - parcel.base_price;
    const percentage = (growth / parcel.base_price) * 100;
    return { growth, percentage };
  };

  const totalValue = userParcels.reduce((sum, p) => sum + (p.current_price || 0), 0);
  const totalInvestment = userParcels.reduce((sum, p) => sum + (p.base_price || 0), 0);
  const totalGains = totalValue - totalInvestment;

  return (
    <div className="space-y-6">
      {/* Portfolio Summary */}
      {userParcels.length > 0 && (
        <div className="grid md:grid-cols-3 gap-4">
          <Card className="border-primary/20">
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="text-sm text-muted-foreground mb-2">MIS PARCELAS</p>
                <div className="text-3xl font-bold text-primary mb-1">{userParcels.length}</div>
                <p className="text-xs text-muted-foreground">{userParcels.length * 9} m² protegidos</p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-accent/20">
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="text-sm text-muted-foreground mb-2">INVERSIÓN TOTAL</p>
                <div className="text-3xl font-bold text-accent mb-1">{totalInvestment.toLocaleString()}</div>
                <p className="text-xs text-muted-foreground">Ajolopesos invertidos</p>
              </div>
            </CardContent>
          </Card>

          <Card className={totalGains >= 0 ? 'border-emerald-600/20' : 'border-red-600/20'}>
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="text-sm text-muted-foreground mb-2">GANANCIA</p>
                <div className={`text-3xl font-bold mb-1 ${totalGains >= 0 ? 'text-emerald-600' : 'text-red-600'}`}>
                  {totalGains >= 0 ? '+' : ''}{totalGains.toLocaleString()}
                </div>
                <p className="text-xs text-muted-foreground">Crecimiento acumulado</p>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Parcels List */}
      {userParcels.length > 0 ? (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold">Mis Parcelas de Conservación</h3>
          {userParcels.map((parcel) => {
            const { growth, percentage } = calculateGrowth(parcel);
            const monthsOwned = parcel.acquisition_date ? 
              Math.floor((new Date() - new Date(parcel.acquisition_date)) / (1000 * 60 * 60 * 24 * 30)) : 0;

            return (
              <Card key={parcel.id} className="hover:border-primary/50 transition">
                <CardContent className="pt-6">
                  <div className="space-y-4">
                    {/* Header */}
                    <div className="flex items-start justify-between">
                      <div>
                        <h4 className="text-lg font-semibold flex items-center gap-2">
                          <Leaf className="w-5 h-5 text-emerald-600" />
                          {parcel.parcel_id}
                        </h4>
                        <p className="text-sm text-muted-foreground">Parcela de conservación digital</p>
                      </div>
                      <Badge className="bg-emerald-100 text-emerald-800">
                        Activa
                      </Badge>
                    </div>

                    {/* Grid Info */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4 bg-secondary/20 rounded-lg">
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">DIMENSIÓN</p>
                        <p className="font-semibold">3×3 m</p>
                        <p className="text-xs text-muted-foreground">{parcel.size_sqm} m²</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">COMPRADA EN</p>
                        <p className="font-semibold">{parcel.base_price.toLocaleString()}</p>
                        <p className="text-xs text-muted-foreground">Ajolopesos</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">VALOR ACTUAL</p>
                        <p className="font-bold text-primary text-lg">{parcel.current_price.toLocaleString()}</p>
                        <p className="text-xs text-muted-foreground">Ajolopesos</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">GANANCIA</p>
                        <p className={`font-bold text-lg ${growth >= 0 ? 'text-emerald-600' : 'text-red-600'}`}>
                          {growth >= 0 ? '+' : ''}{growth.toLocaleString()}
                        </p>
                        <p className={`text-xs ${growth >= 0 ? 'text-emerald-600' : 'text-red-600'}`}>
                          {growth >= 0 ? '+' : ''}{percentage.toFixed(1)}%
                        </p>
                      </div>
                    </div>

                    {/* Timeline */}
                    <div className="grid grid-cols-2 gap-4 p-4 bg-primary/5 rounded-lg border border-primary/20">
                      <div className="flex items-start gap-3">
                        <Calendar className="w-4 h-4 text-primary flex-shrink-0 mt-1" />
                        <div>
                          <p className="text-xs text-muted-foreground mb-1">FECHA DE ADQUISICIÓN</p>
                          <p className="font-semibold text-sm">
                            {parcel.acquisition_date ? 
                              format(new Date(parcel.acquisition_date), 'PPP', { locale: es }) : 
                              'N/A'}
                          </p>
                          <p className="text-xs text-muted-foreground mt-1">
                            Hace {monthsOwned} meses
                          </p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <TrendingUp className="w-4 h-4 text-accent flex-shrink-0 mt-1" />
                        <div>
                          <p className="text-xs text-muted-foreground mb-1">RENOVACIÓN REQUERIDA</p>
                          <p className="font-semibold text-sm">
                            {parcel.renewal_date ? 
                              format(new Date(parcel.renewal_date), 'PPP', { locale: es }) : 
                              'Próximamente'}
                          </p>
                          <p className="text-xs text-muted-foreground mt-1">
                            Renovación anual
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        className="flex-1 gap-2"
                        onClick={() => handleDownloadCertificate(parcel)}
                        disabled={downloadingId === parcel.id}
                      >
                        {downloadingId === parcel.id ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            Generando...
                          </>
                        ) : (
                          <>
                            <Download className="w-4 h-4" />
                            Certificado PDF
                          </>
                        )}
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className="flex-1 gap-2"
                        onClick={() => handleShareParcel(parcel)}
                      >
                        <Share2 className="w-4 h-4" />
                        Compartir
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      ) : (
        <Card className="border-border/50">
          <CardContent className="pt-12 pb-12">
            <div className="text-center space-y-4">
              <Leaf className="w-16 h-16 text-muted-foreground/50 mx-auto" />
              <h3 className="text-lg font-semibold">No tienes parcelas de conservación</h3>
              <p className="text-sm text-muted-foreground max-w-md mx-auto">
                Adquiere tu primera parcela virtual en el Marketplace para comenzar a proteger 
                el hábitat del ajolote mexicano en Xochimilco.
              </p>
              <Button className="bg-primary hover:bg-primary/90 mt-4">
                Ir al Marketplace
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}