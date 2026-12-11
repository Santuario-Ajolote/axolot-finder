import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Coins, Calendar, MapPin, Fish, Loader2, Upload, MessageSquare, Heart, AlertTriangle, Send, TrendingUp, TrendingDown, Share2, Copy, LogOut, Shield, Video, ImageIcon, Leaf, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import { useNavigate } from 'react-router-dom';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import AjolopesosTransferForm from '@/components/ajolopesos/AjolopesosTransferForm';
import MisColeccionables from '@/components/profile/MisColeccionables';
import MovementHistory from '@/components/profile/MovementHistory';
import ChinampaMapViewer from '@/components/chinampas/ChinampaMapViewer';
import { useLang } from '@/lib/LanguageContext';
import PageMeta from '@/components/SEO/PageMeta';
import { getPageSeo } from '@/lib/seoConfig';

export default function UserProfile() {
  const { lang } = useLang();
  const lng = lang === 'en' ? 'en' : 'es';
  const seo = getPageSeo('userProfile', lng);
  const [showMessageDialog, setShowMessageDialog] = useState(false);
  const [messageContent, setMessageContent] = useState('');
  const [recipientEmail, setRecipientEmail] = useState('');
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const { data: user, isLoading: userLoading } = useQuery({
    queryKey: ['user'],
    queryFn: () => base44.auth.me(),
  });

  const { data: profile, isLoading: profileLoading } = useQuery({
    queryKey: ['userProfile', user?.email],
    queryFn: async () => {
      if (!user?.email) return null;
      const results = await base44.entities.UserProfile.filter({ user_email: user.email });
      return results.length > 0 ? results[0] : null;
    },
    enabled: !!user?.email,
  });

  const { data: rewards, isLoading: rewardsLoading } = useQuery({
    queryKey: ['userRewards', user?.email],
    queryFn: async () => {
      if (!user?.email) return null;
      const results = await base44.entities.UserRewards.filter({ user_email: user.email });
      return results.length > 0 ? results[0] : null;
    },
    enabled: !!user?.email,
  });

  const { data: donations = [], isLoading: donationsLoading } = useQuery({
    queryKey: ['userDonations', user?.email],
    queryFn: async () => {
      if (!user?.email) return [];
      return base44.entities.Donation.filter({ email: user.email }, '-created_date', 50);
    },
    enabled: !!user?.email,
  });

  const { data: sightings = [], isLoading: sightingsLoading } = useQuery({
    queryKey: ['userSightings', user?.email],
    queryFn: async () => {
      if (!user?.email) return [];
      return base44.entities.Sighting.filter({ created_by: user.email }, '-date_observed', 100);
    },
    enabled: !!user?.email,
  });

  const { data: reports = [], isLoading: reportsLoading } = useQuery({
    queryKey: ['userReports', user?.email],
    queryFn: async () => {
      if (!user?.email) return [];
      return base44.entities.EnvironmentalReport.filter({ created_by: user.email }, '-date_reported', 50);
    },
    enabled: !!user?.email,
  });

  const { data: messages = [], isLoading: messagesLoading } = useQuery({
    queryKey: ['userMessages', user?.email],
    queryFn: async () => {
      if (!user?.email) return [];
      return base44.entities.UserMessage.filter({ to_user_email: user.email, is_read: false }, '-created_date', 50);
    },
    enabled: !!user?.email,
  });

  const { data: transfers = [], isLoading: transfersLoading } = useQuery({
    queryKey: ['userTransfers', user?.email],
    queryFn: async () => {
      if (!user?.email) return [];
      const sent = await base44.entities.AjolopesosTransfer.filter({ from_user_email: user.email }, '-created_date', 100);
      const received = await base44.entities.AjolopesosTransfer.filter({ to_user_email: user.email }, '-created_date', 100);
      return [...sent.map(t => ({ ...t, type: 'sent' })), ...received.map(t => ({ ...t, type: 'received' }))].sort((a, b) => new Date(b.created_date) - new Date(a.created_date));
    },
    enabled: !!user?.email,
  });

  const { data: userParcels = [], isLoading: parcelsLoading } = useQuery({
    queryKey: ['userParcels', user?.email],
    queryFn: async () => {
      if (!user?.email) return [];
      return base44.entities.ChinampaParcel.filter({ owner_email: user.email }, '-created_date', 100);
    },
    enabled: !!user?.email,
  });

  const { data: project } = useQuery({
    queryKey: ['chinampaProject'],
    queryFn: async () => {
      const projects = await base44.entities.ChinampaProject.list();
      return projects && projects.length > 0 ? projects[0] : null;
    },
  });

  const sendMessageMutation = useMutation({
    mutationFn: async (data) => {
      return base44.entities.UserMessage.create({
        from_user_email: user.email,
        to_user_email: recipientEmail,
        subject: 'Mensaje de ' + user.full_name,
        content: messageContent,
        conversation_thread: `${user.email}-${recipientEmail}`,
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['userMessages'] });
      setMessageContent('');
      setRecipientEmail('');
      setShowMessageDialog(false);
    },
  });

  const uploadProfilePhoto = async (file) => {
    if (!file) return;
    try {
      const res = await base44.integrations.Core.UploadFile({ file });
      const profileData = profile ? 
        await base44.entities.UserProfile.update(profile.id, { profile_photo_url: res.file_url }) :
        await base44.entities.UserProfile.create({ user_email: user.email, profile_photo_url: res.file_url });
      queryClient.invalidateQueries({ queryKey: ['userProfile'] });
    } catch (err) {
      console.error('Error uploading photo:', err);
    }
  };

  const handleDeleteAccount = async () => {
    setDeleting(true);
    try {
      await base44.functions.invoke('requestAccountDeletion', { email: user.email });
      setShowDeleteDialog(false);
      toast.success(lang === 'es'
        ? 'Solicitud enviada. Te contactaremos para confirmar la eliminación.'
        : 'Request sent. We will contact you to confirm the deletion.');
    } catch (err) {
      toast.error(lang === 'es'
        ? 'No pudimos procesar la solicitud. Intenta de nuevo.'
        : 'We could not process the request. Please try again.');
    } finally {
      setDeleting(false);
    }
  };

  if (userLoading || rewardsLoading || sightingsLoading || profileLoading || parcelsLoading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-8 flex items-center justify-center min-h-96">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
          <p className="text-muted-foreground">Cargando perfil...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-8">
        <p className="text-center text-muted-foreground">Por favor inicia sesión.</p>
      </div>
    );
  }

  const ajolopesos = Math.max(rewards?.ajolopesos || 0, profile?.total_ajolopesos || 0);
  const sightingsCount = rewards?.sightings_registered || 0;
  const totalDonated = donations.filter(d => d.status === 'completed').reduce((sum, d) => sum + (d.amount || 0), 0);
  const unreadMessages = messages.length;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <PageMeta {...seo} />
      {/* Header con Foto de Perfil */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 bg-gradient-to-r from-primary/5 to-accent/5 rounded-2xl p-6 border border-border/50">
          <div className="relative">
            <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-2xl bg-primary/10 border-2 border-primary/20 flex items-center justify-center overflow-hidden flex-shrink-0">
              {profile?.profile_photo_url ? (
                <img src={profile.profile_photo_url} alt={user.full_name} className="w-full h-full object-cover" />
              ) : (
                <span className="text-4xl">🦎</span>
              )}
            </div>
            <label className="absolute bottom-0 right-0 bg-primary rounded-lg p-2 cursor-pointer hover:bg-primary/90 transition">
              <Upload className="w-4 h-4 text-white" />
              <input
                type="file"
                accept="image/*"
                onChange={(e) => e.target.files?.[0] && uploadProfilePhoto(e.target.files[0])}
                className="hidden"
              />
            </label>
          </div>
          
          <div className="flex-1">
            <h1 className="font-heading text-3xl font-bold flex items-center gap-2">{user.full_name} 🦎</h1>
            <p className="text-muted-foreground text-sm mt-1">{user.email}</p>
            {profile?.conservation_role && (
              <Badge className="mt-2">{profile.conservation_role}</Badge>
            )}
            {profile?.bio && (
              <p className="text-sm mt-3 text-foreground">{profile.bio}</p>
            )}
            <div className="flex gap-3 mt-4 flex-wrap">
               <Button
                 variant="outline"
                 className="gap-2 border-emerald-400 text-emerald-700 hover:bg-emerald-50"
                 onClick={() => navigate('/chinampas')}
               >
                 <Leaf className="w-4 h-4" />
                 🌿 Chinampas Virtuales
               </Button>

               <Button
                 variant="outline"
                 className="gap-2 border-purple-300 text-purple-700 hover:bg-purple-50"
                 onClick={() => navigate('/video-galeria')}
               >
                 <Video className="w-4 h-4" />
                 🎬 Galería de Videos IA
               </Button>
               <Button
                 variant="outline"
                 className="gap-2 border-teal-400 text-teal-700 hover:bg-teal-50"
                 onClick={() => navigate('/infografia-ai')}
               >
                 <ImageIcon className="w-4 h-4" />
                 🖼️ Infografías AI
               </Button>
               <AjolopesosTransferForm userEmail={user.email} currentAjolopesos={profile?.total_ajolopesos || 0} />
               <Button
                 variant="outline"
                 className="gap-2"
                 onClick={() => {
                   const publicUrl = `${window.location.origin}/quienes-somos`;
                   navigator.clipboard.writeText(publicUrl);
                   toast.success(lang === 'es' ? 'Enlace copiado' : 'Link copied');
                 }}
               >
                 <Copy className="w-4 h-4" />
                 {lang === 'es' ? 'Compartir' : 'Share'}
               </Button>
               {user?.role === 'admin' && (
                 <Button 
                   variant="outline" 
                   className="gap-2 border-destructive/20 text-destructive hover:bg-destructive/10"
                   onClick={() => navigate('/moderation')}
                 >
                   <Shield className="w-4 h-4" />
                   Panel de Validación
                 </Button>
               )}
               <Button 
                 variant="destructive" 
                 className="gap-2"
                 onClick={() => base44.auth.logout()}
               >
                 <LogOut className="w-4 h-4" />
                 Salir de Cuenta
               </Button>
               <Dialog open={showMessageDialog} onOpenChange={setShowMessageDialog}>
                <DialogTrigger asChild>
                  <Button variant="outline" className="gap-2">
                    <MessageSquare className="w-4 h-4" />
                    Enviar Mensaje
                    {unreadMessages > 0 && <Badge className="ml-1">{unreadMessages}</Badge>}
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-md">
                  <DialogHeader>
                    <DialogTitle>Enviar Mensaje</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div>
                      <label className="text-sm font-medium">Para</label>
                      <Input
                        placeholder="Email del destinatario"
                        value={recipientEmail}
                        onChange={(e) => setRecipientEmail(e.target.value)}
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium">Mensaje</label>
                      <Textarea
                        placeholder="Escribe tu mensaje..."
                        value={messageContent}
                        onChange={(e) => setMessageContent(e.target.value)}
                        rows={4}
                      />
                    </div>
                    <Button 
                      onClick={() => sendMessageMutation.mutate()}
                      className="w-full gap-2"
                      disabled={!recipientEmail || !messageContent || sendMessageMutation.isPending}
                    >
                      <Send className="w-4 h-4" />
                      Enviar
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Ajolopesos */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}>
          <Card className="rounded-xl border-border/50 bg-gradient-to-br from-primary/5 to-transparent">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-2xl">🪙</span>
              <Coins className="w-4 h-4 text-primary" />
            </div>
            <p className="text-muted-foreground text-xs uppercase tracking-wide mb-1">Ajolopesos</p>
            <p className="font-heading text-3xl font-bold text-primary">{ajolopesos.toLocaleString()}</p>
          </CardContent>
          </Card>
          </motion.div>

        {/* Donaciones */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <Card className="rounded-xl border-border/50 bg-gradient-to-br from-accent/5 to-transparent">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-2xl">❤️</span>
                <Heart className="w-4 h-4 text-accent" />
              </div>
              <p className="text-muted-foreground text-xs uppercase tracking-wide mb-1">Donaciones</p>
              <p className="font-heading text-3xl font-bold text-accent">${totalDonated}</p>
            </CardContent>
          </Card>
        </motion.div>

        {/* Avistamientos */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
          <Card className="rounded-xl border-border/50 bg-gradient-to-br from-emerald-100/10 to-transparent">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-2xl">🔍</span>
                <Fish className="w-4 h-4 text-emerald-600" />
              </div>
              <p className="text-muted-foreground text-xs uppercase tracking-wide mb-1">Avistamientos</p>
              <p className="font-heading text-3xl font-bold text-emerald-700">{sightings.length}</p>
            </CardContent>
          </Card>
        </motion.div>

        {/* Reportes */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <Card className="rounded-xl border-border/50 bg-gradient-to-br from-destructive/5 to-transparent">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-2xl">⚠️</span>
                <AlertTriangle className="w-4 h-4 text-destructive" />
              </div>
              <p className="text-muted-foreground text-xs uppercase tracking-wide mb-1">Reportes</p>
              <p className="font-heading text-3xl font-bold text-destructive">{reports.length}</p>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Accesos rápidos */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.22 }}>
        <h2 className="font-heading text-xl font-bold mb-3">Mis Espacios</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {/* Chinampas Virtuales */}
          <button onClick={() => navigate('/chinampas')}
            className="group rounded-2xl border border-emerald-200 bg-gradient-to-br from-emerald-50 to-emerald-100/50 hover:shadow-lg hover:border-emerald-400 transition-all p-5 text-left">
            <div className="text-3xl mb-2">🌿</div>
            <h3 className="font-bold text-emerald-800 group-hover:text-emerald-600 transition-colors">Chinampas Virtuales</h3>
            <p className="text-xs text-emerald-600 mt-1">{userParcels.length > 0 ? `${userParcels.length} parcela(s) tuya(s)` : 'Adopta una chinampa'}</p>
            <div className="mt-3 text-xs font-semibold text-emerald-700 flex items-center gap-1">Entrar →</div>
          </button>

        </div>
      </motion.div>

      {/* Historial de Transferencias de Ajolopesos */}
      {transfers.length > 0 && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}>
          <div>
            <h2 className="font-heading text-2xl font-bold mb-4 flex items-center gap-2">
              <Coins className="w-5 h-5 text-primary" />
              Historial de Ajolopesos ({transfers.length})
            </h2>
            <div className="space-y-3">
              {transfers.map((transfer, idx) => (
                <motion.div
                  key={transfer.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.03 }}
                >
                  <Card className="rounded-xl border-border/50 hover:border-primary/20 hover:shadow-md transition-all">
                    <CardContent className="py-4">
                      <div className="flex items-center justify-between gap-4">
                        <div className="flex items-center gap-3 flex-1">
                          <div className={`p-2 rounded-lg ${transfer.type === 'sent' ? 'bg-destructive/10' : 'bg-emerald-100/20'}`}>
                            {transfer.type === 'sent' ? (
                              <TrendingUp className="w-4 h-4 text-destructive" />
                            ) : (
                              <TrendingDown className="w-4 h-4 text-emerald-600" />
                            )}
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <p className="font-medium">
                                {transfer.type === 'sent' ? 'Enviaste' : 'Recibiste'} {transfer.amount.toLocaleString()} 🪙
                              </p>
                              {transfer.status === 'completed' && (
                                <Badge className="bg-emerald-100 text-emerald-800 text-xs">Completado</Badge>
                              )}
                            </div>
                            <p className="text-xs text-muted-foreground">
                              {transfer.type === 'sent' ? `Para: ${transfer.to_user_email}` : `De: ${transfer.from_user_email}`}
                            </p>
                            {transfer.reason && transfer.reason !== 'Sin especificar' && (
                              <p className="text-xs text-foreground mt-1 italic">"{transfer.reason}"</p>
                            )}
                          </div>
                        </div>
                        <div className="text-right flex-shrink-0">
                          <p className="text-xs text-muted-foreground">
                            {format(new Date(transfer.created_date), 'd MMM', { locale: es })}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {format(new Date(transfer.created_date), 'HH:mm', { locale: es })}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      )}

      {/* Historial de Donaciones */}
      {donations.length > 0 && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          <div>
            <h2 className="font-heading text-2xl font-bold mb-4 flex items-center gap-2">
              <span className="text-2xl">❤️</span>
              Mis Donaciones ({donations.length})
            </h2>
            <div className="space-y-3">
              {donations.map((donation, idx) => (
                <motion.div
                  key={donation.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                >
                  <Card className="rounded-xl border-border/50 hover:border-primary/20 hover:shadow-md transition-all">
                    <CardContent className="py-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium">${donation.amount} USD</p>
                          <p className="text-xs text-muted-foreground mt-1">
                            {format(new Date(donation.created_date), 'd MMM yyyy', { locale: es })}
                          </p>
                          {donation.comments && <p className="text-sm text-foreground mt-2">"{donation.comments}"</p>}
                        </div>
                        <Badge className={donation.status === 'completed' ? 'bg-emerald-100 text-emerald-800' : 'variant-outline'}>
                          {donation.status}
                        </Badge>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      )}

      {/* Registro de Movimientos */}
      {user?.email && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}>
          <MovementHistory userEmail={user.email} />
        </motion.div>
      )}

      {/* Mis Coleccionables */}
      {user?.email && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          <MisColeccionables userEmail={user.email} />
        </motion.div>
      )}

      {/* Mapa de Parcelas */}
      {userParcels.length > 0 && project && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}>
          <ChinampaMapViewer project={project} parcels={userParcels} />
        </motion.div>
      )}

      {/* Galería Infografías AI */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.32 }}>
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-heading text-2xl font-bold flex items-center gap-2">
              <ImageIcon className="w-5 h-5 text-teal-600" />
              Infografías AI · AxolotFinder (16)
            </h2>
            <Button variant="outline" size="sm" className="gap-2 border-teal-400 text-teal-700 hover:bg-teal-50" onClick={() => navigate('/infografia-ai')}>
              Ver galería completa →
            </Button>
          </div>
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
            {[
              { url: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/cc4f1b89d_generated_image.png', label: 'Especies I · A. mexicanum · velasci · altamirani', dark: true },
              { url: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/5117804c1_generated_image.png', label: 'Especies II · A. taylori · dumerilii · granulosum', dark: true },
              { url: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/f16042e9c_generated_image.png', label: 'Especies III · A. ordinarium · silvense · amblycephalum', dark: true },
              { url: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/0060dd228_generated_image.png', label: 'Especies IV · A. leorae · rivulare · tigrinum', dark: true },
              { url: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/694e2560b_generated_image.png', label: 'Colección — Las 17 Especies de México', dark: true },
              { url: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/ede629306_generated_image.png', label: 'Wild Type · Leucístico · Albino · Melanístico', dark: true },
              { url: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/bb7010569_generated_image.png', label: 'Dorado · Cobre · Quimera · Starburst', dark: true },
              { url: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/a14a37899_generated_image.png', label: 'Firefly · Piebald · Mosaico · Silver Dalmatian', dark: true },
              { url: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/a98c34b2d_generated_image.png', label: 'Lavanda · Axántico · Enigma', dark: true },
              { url: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/322266496_generated_image.png', label: 'Colección Completa', dark: true },
              { url: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/f0941f5b5_generated_image.png', label: 'Crisis Extinción' },
              { url: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/0a77cea55_generated_image.png', label: 'Crímenes Ambientales' },
              { url: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/ded3ed956_generated_image.png', label: 'Mapa de Actores' },
              { url: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/95d9acafc_generated_image.png', label: 'ANP Pérdida Territorial' },
              { url: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/c6986ff1e_generated_image.png', label: 'Zonas Ecológicas' },
              { url: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/2959aafbd_generated_image.png', label: 'Línea del Tiempo' },
            ].map((img, i) => (
              <button key={i} onClick={() => navigate('/infografia-ai')} className="group relative rounded-xl overflow-hidden aspect-square border border-border/50 hover:shadow-lg transition-all">
                <img src={img.url} alt={img.label} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-end justify-center p-1">
                  <span className="text-white text-[9px] font-medium opacity-0 group-hover:opacity-100 transition-opacity text-center leading-tight">{img.label}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Sightings History */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}>
        <div>
          <h2 className="font-heading text-2xl font-bold mb-4 flex items-center gap-2">
            <Fish className="w-5 h-5 text-primary" />
            Mis Avistamientos ({sightings.length})
          </h2>

          {sightings.length === 0 ? (
            <Card className="rounded-2xl border-border/50">
              <CardContent className="py-12 text-center">
                <p className="text-muted-foreground">No has registrado avistamientos aún.</p>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-3">
              {sightings.map((sighting, idx) => (
                <motion.div
                  key={sighting.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                >
                  <Card className="rounded-xl border-border/50 hover:border-primary/20 hover:shadow-md transition-all">
                    <CardContent className="py-4">
                      <div className="space-y-3">
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex-1">
                            <h3 className="font-medium text-foreground">{sighting.title}</h3>
                            <p className="text-sm text-muted-foreground mt-1 line-clamp-2">{sighting.description}</p>
                          </div>
                          <div className="flex-shrink-0">
                            {sighting.status === 'verified' && (
                              <Badge className="bg-emerald-100 text-emerald-800">Verificado</Badge>
                            )}
                            {sighting.status === 'pending' && (
                              <Badge variant="outline">Por verificar</Badge>
                            )}
                            {sighting.status === 'rejected' && (
                              <Badge className="bg-destructive/10 text-destructive">Rechazado</Badge>
                            )}
                          </div>
                        </div>

                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                          <div>
                            <p className="text-muted-foreground mb-0.5">Fecha</p>
                            <p className="font-medium flex items-center gap-1">
                              <Calendar className="w-3 h-3" />
                              {sighting.date_observed ? format(new Date(sighting.date_observed), 'd MMM yyyy', { locale: es }) : '-'}
                            </p>
                          </div>
                          <div>
                            <p className="text-muted-foreground mb-0.5">Ubicación</p>
                            <p className="font-medium flex items-center gap-1">
                              <MapPin className="w-3 h-3" />
                              {sighting.location_name || '-'}
                            </p>
                          </div>
                          <div>
                            <p className="text-muted-foreground mb-0.5">Especie</p>
                            <p className="font-medium">{sighting.species || '-'}</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground mb-0.5">Cantidad</p>
                            <p className="font-medium">{sighting.specimen_count || 1}</p>
                          </div>
                        </div>

                        <div className="flex flex-wrap gap-2 pt-2">
                          {sighting.habitat_type && (
                            <Badge variant="outline" className="text-xs">{sighting.habitat_type}</Badge>
                          )}
                          {sighting.color_morph && (
                            <Badge variant="outline" className="text-xs">{sighting.color_morph}</Badge>
                          )}
                          {sighting.health_status && (
                            <Badge variant="outline" className="text-xs">{sighting.health_status}</Badge>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </motion.div>

      {/* Zona de peligro — eliminar cuenta */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <Card className="rounded-2xl border-destructive/30">
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2 text-destructive">
              <AlertTriangle className="w-4 h-4" />
              {lang === 'es' ? 'Eliminar mi cuenta' : 'Delete my account'}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <p className="text-sm text-muted-foreground">
              {lang === 'es'
                ? 'Solicita la eliminación de tu cuenta y de los datos personales asociados. Esta acción no se puede deshacer.'
                : 'Request deletion of your account and associated personal data. This action cannot be undone.'}
            </p>
            <Dialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
              <DialogTrigger asChild>
                <Button variant="outline" className="gap-2 border-destructive/40 text-destructive hover:bg-destructive/10">
                  <Trash2 className="w-4 h-4" />
                  {lang === 'es' ? 'Eliminar cuenta' : 'Delete account'}
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-md">
                <DialogHeader>
                  <DialogTitle>{lang === 'es' ? '¿Eliminar tu cuenta?' : 'Delete your account?'}</DialogTitle>
                </DialogHeader>
                <div className="space-y-4">
                  <p className="text-sm text-muted-foreground">
                    {lang === 'es'
                      ? 'Confirmaremos tu solicitud y eliminaremos tu cuenta y tus datos personales. No podrás recuperarla después.'
                      : 'We will confirm your request and delete your account and personal data. You will not be able to recover it afterwards.'}
                  </p>
                  <div className="flex flex-col sm:flex-row gap-2">
                    <Button
                      variant="outline"
                      className="flex-1"
                      onClick={() => setShowDeleteDialog(false)}
                      disabled={deleting}
                    >
                      {lang === 'es' ? 'Cancelar' : 'Cancel'}
                    </Button>
                    <Button
                      variant="destructive"
                      className="flex-1 gap-2"
                      onClick={handleDeleteAccount}
                      disabled={deleting}
                    >
                      {deleting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Trash2 className="w-4 h-4" />}
                      {lang === 'es' ? 'Sí, eliminar' : 'Yes, delete'}
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}