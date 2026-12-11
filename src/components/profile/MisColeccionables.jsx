import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Download, FileText, Calendar, Package, ExternalLink } from 'lucide-react';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import { toast } from 'sonner';
import JSZip from 'jszip';
import { Link } from 'react-router-dom';

export default function MisColeccionables({ userEmail }) {
  const { data: purchases = [], isLoading } = useQuery({
    queryKey: ['purchases', userEmail],
    queryFn: async () => {
      const result = await base44.entities.MagicAxolotlPurchase.filter({
        user_email: userEmail
      });
      return result.sort((a, b) => new Date(b.created_date) - new Date(a.created_date));
    },
    enabled: !!userEmail
  });

  const handleDownloadZip = async (purchase) => {
    try {
      if (!purchase.contract_data) {
        toast.error('Contrato no disponible');
        return;
      }

      const zip = new JSZip();
      
      // Descargar imagen
      const imageResponse = await fetch(purchase.image_url);
      const imageBlob = await imageResponse.blob();
      zip.file(`Ajolote-${purchase.design_variant || purchase.magic_axolotl_id}.png`, imageBlob);
      
      // Crear contrato JSON
      const contractJson = JSON.stringify(purchase.contract_data, null, 2);
      zip.file(`Contrato-${purchase.contract_data.contractId}.json`, contractJson);
      
      // Crear archivo de lectura
      const readmeText = `CERTIFICADO NFT - AJOLOTE MÁGICO SANTUARIO
═══════════════════════════════════════════

ID de Contrato: ${purchase.contract_data.contractId}
Comprador: ${purchase.contract_data.buyerName}
Email: ${purchase.contract_data.buyerEmail}
Fecha de Compra: ${new Date(purchase.contract_data.purchaseDate).toLocaleDateString('es-MX')}

CONTENIDO DEL PAQUETE:
═════════════════════
1. Ajolote-*.png - Imagen descargada del Ajolote Mágico
2. Contrato-*.json - Certificado digital en formato JSON

DETALLES DEL ACTIVO:
═══════════════════
ID del Activo: ${purchase.contract_data.assetId}
Variante: ${purchase.contract_data.designVariant}
Costo: ${purchase.contract_data.cost} ${purchase.contract_data.currency}
Hash único: ${purchase.contract_data.hash}

TÉRMINOS Y CONDICIONES:
═════════════════════
${purchase.contract_data.terms}

Garantía: ${purchase.contract_data.warranty}
Organización: ${purchase.contract_data.organization}

METADATOS:
═════════
Edición: ${purchase.contract_data.metadata.edition}
Conservación: ${purchase.contract_data.metadata.conservation}
Watermark: ${purchase.contract_data.metadata.watermark}

═══════════════════════════════════════════
Este paquete verifica la propiedad digital del Ajolote Mágico.
Conserva estos archivos en un lugar seguro.`;
      
      zip.file('README.txt', readmeText);
      
      // Generar y descargar ZIP
      const content = await zip.generateAsync({ type: 'blob' });
      const url = window.URL.createObjectURL(content);
      const a = document.createElement('a');
      a.href = url;
      a.download = `Ajolote-Certificado-${purchase.contract_data.contractId}.zip`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
      toast.success('Paquete descargado con imagen y contrato');
    } catch (error) {
      console.error('Error:', error);
      toast.error('Error al descargar paquete');
    }
  };

  if (isLoading) {
    return <div className="text-center py-8">Cargando coleccionables...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between gap-4">
         <div>
           <h2 className="text-2xl font-bold text-foreground mb-2">Mis Coleccionables</h2>
           <p className="text-muted-foreground">
             {purchases.length === 0 
               ? 'No tienes coleccionables aún. ¡Compra tu primer Ajolote Mágico!' 
               : `Tienes ${purchases.length} ${purchases.length === 1 ? 'coleccionable' : 'coleccionables'}`}
           </p>
         </div>
         <Link to="/mi-galeria">
           <Button variant="outline" size="sm" className="gap-2">
             <ExternalLink className="w-4 h-4" />
             Ver Galería Completa
           </Button>
         </Link>
       </div>

      {purchases.length === 0 ? (
        <Card className="text-center py-12">
          <p className="text-muted-foreground">Aún no has adquirido ningún Ajolote Mágico</p>
        </Card>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {purchases.map((purchase) => (
            <Card key={purchase.id} className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="relative">
                <img
                  src={purchase.image_url}
                  alt={`Ajolote ${purchase.design_variant}`}
                  className="w-full h-48 object-cover"
                />
                <Badge className="absolute top-3 right-3 bg-primary/90">
                  {purchase.cost_ajolopesos} 🫧
                </Badge>
              </div>

              <CardHeader className="pb-3">
                <CardTitle className="text-base">
                  {purchase.design_variant || 'Ajolote Mágico'}
                </CardTitle>
              </CardHeader>

              <CardContent className="space-y-3">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Calendar className="w-4 h-4" />
                  {format(new Date(purchase.created_date), 'd MMMM yyyy', { locale: es })}
                </div>

                {purchase.contract_data && (
                  <div className="bg-accent/10 p-3 rounded-lg">
                    <p className="text-xs font-mono text-muted-foreground mb-2">
                      ID: {purchase.contract_data.contractId}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {purchase.contract_data.terms}
                    </p>
                  </div>
                )}

                <Button
                  size="sm"
                  className="w-full gap-2 bg-primary hover:bg-primary/90"
                  onClick={() => handleDownloadZip(purchase)}
                  disabled={!purchase.contract_data}
                >
                  <Package className="w-4 h-4" />
                  Descargar Certificado Completo
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}