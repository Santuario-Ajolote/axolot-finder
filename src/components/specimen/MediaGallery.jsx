import React, { useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { useToast } from "@/components/ui/use-toast";
import { ImageIcon, Video, Upload, Loader2, X, Plus, Play, Trash2 } from 'lucide-react';

export default function MediaGallery({ specimenId }) {
  const [uploading, setUploading] = useState(false);
  const [caption, setCaption] = useState('');
  const [lightbox, setLightbox] = useState(null); // { url, type }
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const { data: media = [] } = useQuery({
    queryKey: ['specimen-media', specimenId],
    queryFn: () => base44.entities.SpecimenMedia.filter({ specimen_id: specimenId }, '-created_date', 50),
  });

  const photos = media.filter(m => m.media_type === 'photo');
  const videos = media.filter(m => m.media_type === 'video');

  const handleUpload = async (e, type) => {
    const file = e.target.files[0];
    if (!file) return;
    setUploading(true);
    const { file_url } = await base44.integrations.Core.UploadFile({ file });
    await base44.entities.SpecimenMedia.create({
      specimen_id: specimenId,
      media_type: type,
      url: file_url,
      caption: caption || '',
    });
    queryClient.invalidateQueries({ queryKey: ['specimen-media', specimenId] });
    toast({ title: type === 'photo' ? 'Foto añadida' : 'Video añadido' });
    setCaption('');
    setUploading(false);
    e.target.value = '';
  };

  const handleDelete = async (id) => {
    await base44.entities.SpecimenMedia.delete(id);
    queryClient.invalidateQueries({ queryKey: ['specimen-media', specimenId] });
  };

  return (
    <>
      <Card className="rounded-2xl border-border/50">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="font-heading text-lg flex items-center gap-2">
              <ImageIcon className="w-5 h-5 text-primary" /> Galería Multimedia
            </CardTitle>
            <span className="text-xs text-muted-foreground">{media.length} archivos</span>
          </div>
        </CardHeader>
        <CardContent className="space-y-5">
          {/* Upload area */}
          <div className="rounded-xl border border-dashed border-border bg-secondary/30 p-4 space-y-3">
            <Input
              placeholder="Descripción opcional..."
              value={caption}
              onChange={e => setCaption(e.target.value)}
              className="rounded-lg text-sm h-9"
            />
            <div className="flex gap-3">
              <label className="flex-1">
                <div className={`flex items-center justify-center gap-2 h-10 rounded-xl border border-border bg-card hover:bg-secondary text-sm font-medium cursor-pointer transition-colors ${uploading ? 'opacity-50 pointer-events-none' : ''}`}>
                  {uploading ? <Loader2 className="w-4 h-4 animate-spin" /> : <><ImageIcon className="w-4 h-4 text-primary" /> Subir foto</>}
                </div>
                <input type="file" accept="image/*" className="hidden" onChange={e => handleUpload(e, 'photo')} disabled={uploading} />
              </label>
              <label className="flex-1">
                <div className={`flex items-center justify-center gap-2 h-10 rounded-xl border border-border bg-card hover:bg-secondary text-sm font-medium cursor-pointer transition-colors ${uploading ? 'opacity-50 pointer-events-none' : ''}`}>
                  {uploading ? <Loader2 className="w-4 h-4 animate-spin" /> : <><Video className="w-4 h-4 text-primary" /> Subir video</>}
                </div>
                <input type="file" accept="video/*" className="hidden" onChange={e => handleUpload(e, 'video')} disabled={uploading} />
              </label>
            </div>
          </div>

          {/* Photos */}
          {photos.length > 0 && (
            <div>
              <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-3">
                Fotos ({photos.length})
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {photos.map((item, i) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.05 }}
                    className="group relative aspect-square rounded-xl overflow-hidden border border-border/50 cursor-pointer"
                    onClick={() => setLightbox({ url: item.url, type: 'photo', caption: item.caption })}
                  >
                    <img src={item.url} alt={item.caption || 'Foto'} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center">
                      <Plus className="w-6 h-6 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                    <button
                      onClick={e => { e.stopPropagation(); handleDelete(item.id); }}
                      className="absolute top-1.5 right-1.5 w-6 h-6 rounded-full bg-destructive text-white opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center"
                    >
                      <X className="w-3 h-3" />
                    </button>
                    {item.caption && (
                      <div className="absolute bottom-0 left-0 right-0 bg-black/50 px-2 py-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <p className="text-white text-xs truncate">{item.caption}</p>
                      </div>
                    )}
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {/* Videos */}
          {videos.length > 0 && (
            <div>
              <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-3">
                Videos ({videos.length})
              </p>
              <div className="space-y-2">
                {videos.map((item, i) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="group flex items-center gap-3 p-3 rounded-xl border border-border/50 hover:border-primary/30 hover:bg-secondary/50 transition-all cursor-pointer"
                    onClick={() => setLightbox({ url: item.url, type: 'video', caption: item.caption })}
                  >
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Play className="w-5 h-5 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{item.caption || 'Video sin descripción'}</p>
                      <p className="text-xs text-muted-foreground">{item.created_date?.split('T')[0]}</p>
                    </div>
                    <button
                      onClick={e => { e.stopPropagation(); handleDelete(item.id); }}
                      className="opacity-0 group-hover:opacity-100 transition-opacity p-1.5 rounded-lg hover:bg-destructive/10"
                    >
                      <Trash2 className="w-4 h-4 text-destructive" />
                    </button>
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {media.length === 0 && (
            <div className="flex flex-col items-center py-8 text-muted-foreground">
              <ImageIcon className="w-8 h-8 mb-2 text-muted-foreground/30" />
              <p className="text-sm">Sin archivos multimedia aún</p>
              <p className="text-xs mt-1">Sube fotos o videos de este ajolote</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Lightbox */}
      <Dialog open={!!lightbox} onOpenChange={() => setLightbox(null)}>
        <DialogContent className="max-w-3xl p-2 bg-black/95 border-none">
          <button
            onClick={() => setLightbox(null)}
            className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
          {lightbox?.type === 'photo' ? (
            <img src={lightbox.url} alt={lightbox.caption} className="w-full max-h-[80vh] object-contain rounded-lg" />
          ) : (
            <video src={lightbox?.url} controls autoPlay className="w-full max-h-[80vh] rounded-lg" />
          )}
          {lightbox?.caption && (
            <p className="text-white/70 text-sm text-center py-2 px-4">{lightbox.caption}</p>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}