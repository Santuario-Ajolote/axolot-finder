import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { MapPin, Leaf, DollarSign, TrendingUp, Users, Droplet, AlertCircle, Check, Sparkles } from 'lucide-react';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import ChinampaMapViewer from '@/components/chinampas/ChinampaMapViewer';
import ChinampaStatsPanel from '@/components/chinampas/ChinampaStatsPanel';
import ParcelMarketplace from '@/components/chinampas/ParcelMarketplace';
import UserParcelsInventory from '@/components/chinampas/UserParcelsInventory';
import ChinampaDetailedSection from '@/components/chinampas/ChinampaDetailedSection';
import AjolopesoShop from '@/components/shop/AjolopesoShop';
import PageMeta from '@/components/SEO/PageMeta';
import { getPageSeo } from '@/lib/seoConfig';

export default function ChinampasVirtuales() {
   const [selectedParcel, setSelectedParcel] = useState(null);
   const [activeTab, setActiveTab] = useState('chinampas'); // chinampas, map, marketplace, inventory, ia
   const queryClient = useQueryClient();
   const seo = getPageSeo('chinampas', 'es');

  // Fetch chinampa project data
  const { data: chinampaProject, isLoading: projectLoading } = useQuery({
    queryKey: ['chinampaProject'],
    queryFn: async () => {
      const projects = await base44.entities.ChinampaProject.filter({ name: 'Xochimilco 3000m²' });
      return projects[0] || null;
    }
  });

  // Fetch all parcels
  const { data: parcels = [], isLoading: parcelsLoading } = useQuery({
    queryKey: ['chinampaParcels'],
    queryFn: async () => {
      return base44.entities.ChinampaParcel.list('-created_date', 500);
    },
    refetchInterval: 10000
  });

  // Fetch current user
  const { data: user } = useQuery({
    queryKey: ['currentUser'],
    queryFn: async () => {
      try {
        return await base44.auth.me();
      } catch {
        return null;
      }
    }
  });

  // Fetch user's parcels
  const { data: userParcels = [] } = useQuery({
    queryKey: ['userChinampaParcels', user?.email],
    queryFn: async () => {
      if (!user?.email) return [];
      return base44.entities.ChinampaParcel.filter({ owner_email: user.email });
    },
    enabled: !!user?.email,
    refetchInterval: 5000
  });

  // Calculate project statistics
  const stats = useMemo(() => {
    if (!chinampaProject) return null;
    
    const parcelsOwned = parcels.filter(p => p.status === 'owned').length;
    const parcelsAvailable = parcels.filter(p => p.status === 'available').length;
    const totalRevenue = chinampaProject.total_revenue || 0;
    const completionPercentage = (parcelsOwned / chinampaProject.total_parcels) * 100;
    
    return {
      parcelsOwned,
      parcelsAvailable,
      totalRevenue,
      completionPercentage,
      protectedArea: chinampaProject.total_area_sqm
    };
  }, [chinampaProject, parcels]);

  if (projectLoading || parcelsLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin mb-4">
            <Leaf className="w-12 h-12 text-primary mx-auto" />
          </div>
          <p className="text-muted-foreground">Cargando Chinampas Virtuales...</p>
        </div>
      </div>
    );
  }

  if (!chinampaProject) {
    return (
      <div className="min-h-screen bg-background p-6">
        <Card className="border-destructive bg-destructive/5">
          <CardContent className="pt-6">
            <p className="text-destructive">El proyecto de Chinampas Virtuales aún no ha sido inicializado.</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-secondary/20 to-accent/10 p-6">
      <PageMeta {...seo} />
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Hero Section */}
        <div className="relative overflow-hidden rounded-2xl border border-primary/20 bg-gradient-to-r from-primary/5 via-accent/5 to-primary/5 p-8">
          <div className="absolute inset-0 opacity-5">
            <div className="absolute inset-0" style={{
              backgroundImage: 'radial-gradient(circle at 20% 50%, #1a6e48 0%, transparent 50%)',
            }}></div>
          </div>
          
          <div className="relative z-10">
            <div className="flex items-start justify-between mb-6">
              <div>
                <h1 className="text-4xl font-bold font-heading text-primary mb-2">
                  Chinampas Virtuales 🫧
                </h1>
                <p className="text-lg text-muted-foreground">
                  Conservación Digital del Humedal de Xochimilco
                </p>
              </div>
              <Badge className="bg-emerald-100 text-emerald-800 text-lg px-4 py-2">
                <Leaf className="w-4 h-4 mr-2 inline" />
                {chinampaProject.status === 'active' ? 'Proyecto Activo' : chinampaProject.status}
              </Badge>
            </div>

            <p className="text-sm text-muted-foreground max-w-2xl leading-relaxed mb-6">
              Protege un fragmento del humedal. Conserva la vida del ajolote. Construye el futuro de Xochimilco.
              Adquiere parcelas virtuales de conservación y sé parte de la red digital de protección ambiental.
            </p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-white/50 backdrop-blur rounded-lg p-4">
                <div className="text-sm text-muted-foreground mb-1">Superficie Total</div>
                <div className="text-2xl font-bold text-primary">{chinampaProject.total_area_sqm.toLocaleString()}</div>
                <div className="text-xs text-muted-foreground">m²</div>
              </div>
              <div className="bg-white/50 backdrop-blur rounded-lg p-4">
                <div className="text-sm text-muted-foreground mb-1">Parcelas Totales</div>
                <div className="text-2xl font-bold text-accent">{chinampaProject.total_parcels}</div>
                <div className="text-xs text-muted-foreground">de 9 m² cada una</div>
              </div>
              <div className="bg-white/50 backdrop-blur rounded-lg p-4">
                <div className="text-sm text-muted-foreground mb-1">Vendidas</div>
                <div className="text-2xl font-bold text-emerald-600">{stats.parcelsOwned}</div>
                <div className="text-xs text-muted-foreground">{Math.round(stats.completionPercentage)}% completado</div>
              </div>
              <div className="bg-white/50 backdrop-blur rounded-lg p-4">
                <div className="text-sm text-muted-foreground mb-1">Recaudado</div>
                <div className="text-2xl font-bold text-primary">{stats.totalRevenue.toLocaleString()}</div>
                <div className="text-xs text-muted-foreground">Ajolopesos</div>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
         <div className="flex gap-2 border-b border-border">
           {[
             { id: 'chinampas', label: 'Chinampas Virtuales', icon: Leaf },
             { id: 'map', label: 'Mapa Interactivo', icon: MapPin },
             { id: 'marketplace', label: 'Marketplace', icon: DollarSign },
             { id: 'inventory', label: 'Mis Parcelas', icon: Users },
             { id: 'ia', label: '✨ IA Ajolote', icon: Sparkles }
           ].map(tab => {
             const TabIcon = tab.icon;
             return (
               <button
                 key={tab.id}
                 onClick={() => setActiveTab(tab.id)}
                 className={`flex items-center gap-2 px-6 py-3 font-medium transition-colors border-b-2 ${
                   activeTab === tab.id
                     ? 'border-primary text-primary'
                     : 'border-transparent text-muted-foreground hover:text-foreground'
                 }`}
               >
                 <TabIcon className="w-4 h-4" />
                 {tab.label}
               </button>
             );
           })}
         </div>

         {/* Content Sections */}
         {activeTab === 'chinampas' && (
           <ChinampaDetailedSection />
         )}

        {activeTab === 'map' && (
          <ChinampaMapViewer project={chinampaProject} parcels={parcels} onSelectParcel={setSelectedParcel} />
        )}

        {activeTab === 'marketplace' && (
          <ParcelMarketplace 
            project={chinampaProject}
            parcels={parcels}
            userEmail={user?.email}
            onPurchaseSuccess={() => queryClient.invalidateQueries({ queryKey: ['chinampaParcels'] })}
          />
        )}

        {activeTab === 'inventory' && user ? (
          <UserParcelsInventory userParcels={userParcels} user={user} />
        ) : (
          <Card>
            <CardContent className="pt-6">
              <p className="text-center text-muted-foreground">Inicia sesión para ver tus parcelas</p>
            </CardContent>
          </Card>
        )}

        {/* Ajolopesos Shop */}
        {activeTab === 'marketplace' && (
          <div className="mt-12 border-t border-border pt-8">
            <AjolopesoShop />
          </div>
        )}

        {/* Parcel Detail Modal */}
         {selectedParcel && (
          <Dialog open={!!selectedParcel} onOpenChange={() => setSelectedParcel(null)}>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>{selectedParcel.parcel_id}</DialogTitle>
                <DialogDescription>
                  Parcela de conservación de {selectedParcel.size_sqm} m²
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Estado</p>
                    <Badge className={selectedParcel.status === 'available' ? 'bg-emerald-100 text-emerald-800' : ''}>
                      {selectedParcel.status === 'available' ? 'Disponible' : 'Vendida'}
                    </Badge>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Precio Actual</p>
                    <p className="text-2xl font-bold text-primary">{selectedParcel.current_price?.toLocaleString() || 'N/A'}</p>
                  </div>
                </div>
                
                {selectedParcel.owner_email && (
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Propietario</p>
                    <p className="font-mono text-sm">{selectedParcel.owner_email}</p>
                  </div>
                )}

                {selectedParcel.acquisition_date && (
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Fecha de Adquisición</p>
                    <p className="text-sm">{format(new Date(selectedParcel.acquisition_date), 'PPP', { locale: es })}</p>
                  </div>
                )}

                {selectedParcel.status === 'available' && user && (
                  <Button className="w-full bg-primary hover:bg-primary/90">
                    Comprar Parcela
                  </Button>
                )}
              </div>
            </DialogContent>
          </Dialog>
        )}
      </div>
    </div>
  );
}