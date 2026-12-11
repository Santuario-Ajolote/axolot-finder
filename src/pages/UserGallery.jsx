import React, { useState } from 'react';
import { base44 } from '@/api/base44Client';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Trash2, Download, AlertCircle, Lock } from 'lucide-react';
import { toast } from 'sonner';
import PageMeta from '@/components/SEO/PageMeta';
import { getPageSeo } from '@/lib/seoConfig';

export default function UserGallery() {
  const queryClient = useQueryClient();
  const seo = getPageSeo('userGallery', 'es');

  // Obtener usuario actual
  const { data: user, isLoading: loadingUser } = useQuery({
    queryKey: ['currentUser'],
    queryFn: async () => {
      try {
        return await base44.auth.me();
      } catch {
        return null;
      }
    }
  });

  // Obtener galería del usuario
  const { data: galleryItems = [], isLoading } = useQuery({
    queryKey: ['userGallery', user?.email],
    queryFn: async () => {
      if (!user?.email) return [];
      return await base44.entities.UserGallery.filter({
        user_email: user.email
      });
    },
    enabled: !!user?.email
  });

  // Obtener compras del usuario para marcar cuáles posee
  const { data: purchases = [] } = useQuery({
    queryKey: ['userPurchases', user?.email],
    queryFn: async () => {
      if (!user?.email) return [];
      return await base44.entities.MagicAxolotlPurchase.filter({
        user_email: user.email
      });
    },
    enabled: !!user?.email
  });

  // Eliminar de galería
  const deleteMutation = useMutation({
    mutationFn: async (galleryId) => {
      await base44.entities.UserGallery.delete(galleryId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['userGallery'] });
      toast.success('Imagen eliminada de la galería');
    },
    onError: () => {
      toast.error('Error al eliminar la imagen');
    }
  });

  const handleDelete = (galleryId) => {
    if (confirm('¿Eliminar esta imagen de tu galería?')) {
      deleteMutation.mutate(galleryId);
    }
  };

  const isPurchased = (magicAxolotlId) => {
    return purchases.some(p => p.magic_axolotl_id === magicAxolotlId);
  };

  if (loadingUser) {
    return (
      <div className="min-h-screen bg-background p-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-center h-64">
            <div className="text-center">
              <div className="w-8 h-8 border-4 border-primary/20 border-t-primary rounded-full animate-spin mx-auto mb-3"></div>
              <p className="text-muted-foreground">Cargando tu galería...</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!user?.email) {
    return (
      <div className="min-h-screen bg-background p-6">
        <div className="max-w-6xl mx-auto">
          <Card className="mt-12 border-2 border-destructive/20">
            <CardContent className="p-8">
              <div className="flex items-center gap-4">
                <Lock className="w-8 h-8 text-destructive flex-shrink-0" />
                <div>
                  <h3 className="font-bold text-lg mb-1">Autenticación requerida</h3>
                  <p className="text-muted-foreground">
                    Necesitas autenticarte para ver tu galería personal
                  </p>
                </div>
              </div>
              <Button className="mt-4" onClick={() => base44.auth.redirectToLogin()}>
                Iniciar sesión
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-primary/5 to-background p-6">
      <PageMeta {...seo} />
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-4xl">🖼️</span>
            <h1 className="text-4xl font-heading font-bold text-primary">Mi Galería</h1>
          </div>
          <p className="text-muted-foreground text-lg">
            Colección privada de Ajolotes Mágicos guardados
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-2">
                  {galleryItems.length}
                </div>
                <p className="text-sm text-muted-foreground">Imágenes guardadas</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-accent mb-2">
                  {purchases.length}
                </div>
                <p className="text-sm text-muted-foreground">Compradas</p>
              </div>
            </CardContent>
          </Card>
          <Card className="hidden md:block">
            <CardContent className="pt-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-secondary mb-2">
                  {galleryItems.length - purchases.length}
                </div>
                <p className="text-sm text-muted-foreground">Favoritos</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Gallery Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className="aspect-square bg-muted rounded-xl animate-pulse"
              />
            ))}
          </div>
        ) : galleryItems.length === 0 ? (
          <Card className="border-2 border-primary/20">
            <CardContent className="p-12">
              <div className="text-center">
                <AlertCircle className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
                <h3 className="font-bold text-lg mb-2">Tu galería está vacía</h3>
                <p className="text-muted-foreground mb-6">
                  Explora los Ajolotes Mágicos disponibles y guarda tus favoritos
                </p>

              </div>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryItems.map((item) => {
              const purchased = isPurchased(item.magic_axolotl_id);
              return (
                <Card
                  key={item.id}
                  className="overflow-hidden hover:shadow-lg transition-shadow duration-300 border-2 border-primary/10 hover:border-accent/30"
                >
                  {/* Imagen */}
                  <div className="relative aspect-square overflow-hidden bg-muted">
                    <img
                      src={item.image_url}
                      alt={item.design_variant}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                    />

                    {/* Badge de compra */}
                    {purchased && (
                      <div className="absolute top-3 right-3">
                        <Badge className="bg-accent text-accent-foreground">
                          ✓ Comprada
                        </Badge>
                      </div>
                    )}

                    {/* Overlay con acciones */}
                    <div className="absolute inset-0 bg-black/40 opacity-0 hover:opacity-100 transition-opacity duration-300 flex items-end p-4 gap-2">
                      {purchased && (
                        <Button
                          size="sm"
                          variant="secondary"
                          className="flex-1 h-9"
                          onClick={() => {
                            const link = document.createElement('a');
                            link.href = item.image_url;
                            link.download = `ajolote-${item.magic_axolotl_id}.png`;
                            link.click();
                            toast.success('Descargando imagen...');
                          }}
                        >
                          <Download className="w-4 h-4 mr-2" />
                          Descargar
                        </Button>
                      )}
                      <Button
                        size="sm"
                        variant="destructive"
                        className="h-9"
                        onClick={() => handleDelete(item.id)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>

                  {/* Info */}
                  <CardContent className="p-4">
                    <div className="mb-3">
                      <p className="text-sm font-semibold text-primary mb-1">
                        {item.design_variant}
                      </p>
                      {item.notes && (
                        <p className="text-xs text-muted-foreground">{item.notes}</p>
                      )}
                    </div>

                    <div className="text-xs text-muted-foreground space-y-1">
                      <p>
                        ID: <span className="font-mono text-xs">{item.magic_axolotl_id.substring(0, 8)}...</span>
                      </p>
                      <p>
                        Guardada:{' '}
                        {new Date(item.created_date).toLocaleDateString('es-MX')}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}