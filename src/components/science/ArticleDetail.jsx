import React, { useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { motion, AnimatePresence } from 'framer-motion';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, MessageSquare, Send, X, User, Calendar, ChevronDown, ChevronUp } from 'lucide-react';
import { useToast } from "@/components/ui/use-toast";

const TAG_COLORS = {
  'Regeneración': 'bg-primary/10 text-primary', 'Blastema': 'bg-emerald-100 text-emerald-800',
  'Conservación': 'bg-amber-100 text-amber-800', 'eDNA': 'bg-teal-100 text-teal-800',
  'ADN': 'bg-blue-100 text-blue-800', 'Genómica': 'bg-blue-100 text-blue-800',
  'Medicina': 'bg-rose-100 text-rose-800', 'CRISPR': 'bg-violet-100 text-violet-800',
  'Neurobiología': 'bg-purple-100 text-purple-800', 'Evolución': 'bg-cyan-100 text-cyan-800',
  'Historia': 'bg-amber-100 text-amber-800', 'Señalización': 'bg-green-100 text-green-800',
};

function formatDate(d) {
  if (!d) return '';
  return new Date(d).toLocaleDateString('es-MX', { year: 'numeric', month: 'short', day: 'numeric' });
}

export default function ArticleDetail({ paper, open, onOpenChange }) {
  const [name, setName] = useState('');
  const [comment, setComment] = useState('');
  const [saving, setSaving] = useState(false);
  const [showFull, setShowFull] = useState(false);
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const articleKey = paper ? `article-${paper.title.replace(/\s+/g, '-').toLowerCase().slice(0, 40)}` : null;

  const { data: comments = [] } = useQuery({
    queryKey: ['article-comments', articleKey],
    queryFn: () => articleKey ? base44.entities.ForumPost.filter({ parent_id: articleKey }, '-created_date', 50) : Promise.resolve([]),
    enabled: !!paper && open,
  });

  const handleComment = async (e) => {
    e.preventDefault();
    if (!comment.trim()) return;
    setSaving(true);
    await base44.entities.ForumPost.create({
      title: `Comentario en: ${paper.title.slice(0, 60)}`,
      content: comment,
      author_name: name || 'Anónimo',
      parent_id: articleKey,
      category: 'ciencia',
    });
    queryClient.invalidateQueries({ queryKey: ['article-comments', articleKey] });
    toast({ title: 'Comentario publicado' });
    setComment('');
    setName('');
    setSaving(false);
  };

  if (!paper) return null;

  const summaryText = paper.summary || paper.topic;
  const fullText = paper.fullContent || paper.topic;
  const hasMore = paper.fullContent && paper.fullContent.length > 200;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-start justify-between gap-3 pr-6">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2 flex-wrap">
                <span className="text-base">{paper.flag || '🌍'}</span>
                <Badge variant="outline" className="text-xs">{paper.country}</Badge>
                {paper.tags?.map(tag => (
                  <span key={tag} className={`text-xs px-2 py-0.5 rounded-full font-medium ${TAG_COLORS[tag] || 'bg-secondary text-secondary-foreground'}`}>{tag}</span>
                ))}
              </div>
              <DialogTitle className="font-heading text-lg leading-snug">{paper.title}</DialogTitle>
              <p className="text-xs text-muted-foreground mt-1">{paper.institution}</p>
            </div>
          </div>
        </DialogHeader>

        <div className="space-y-5">
          {/* Article content */}
          <div className="rounded-xl bg-secondary/40 p-4 space-y-3">
            <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">Resumen</p>
            <div className={`text-sm leading-relaxed text-foreground ${!showFull && hasMore ? 'line-clamp-6' : ''}`}>
              {fullText.split('\n').map((line, i) => (
                <p key={i} className="mb-2">{line}</p>
              ))}
            </div>
            {hasMore && (
              <button onClick={() => setShowFull(!showFull)} className="flex items-center gap-1 text-xs text-primary hover:underline font-medium">
                {showFull ? <><ChevronUp className="w-3 h-3" /> Leer menos</> : <><ChevronDown className="w-3 h-3" /> Leer artículo completo</>}
              </button>
            )}
          </div>

          {/* External link */}
          {paper.url && (
            <a href={paper.url} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-primary border border-primary/30 rounded-xl px-4 py-2 hover:bg-primary/5 transition-colors font-medium">
              <ExternalLink className="w-4 h-4" /> Ver publicación original
            </a>
          )}

          {/* Comments */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <MessageSquare className="w-4 h-4 text-muted-foreground" />
              <p className="font-heading font-semibold text-base">Comentarios ({comments.length})</p>
            </div>

            {comments.length > 0 && (
              <div className="space-y-3 mb-4">
                {comments.map(c => (
                  <motion.div key={c.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                    className="bg-card rounded-xl border border-border/50 p-3">
                    <div className="flex items-center gap-2 mb-1.5">
                      <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center">
                        <User className="w-3 h-3 text-primary" />
                      </div>
                      <span className="text-sm font-medium">{c.author_name || 'Anónimo'}</span>
                      <span className="text-xs text-muted-foreground ml-auto">{formatDate(c.created_date)}</span>
                    </div>
                    <p className="text-sm text-foreground leading-relaxed">{c.content}</p>
                  </motion.div>
                ))}
              </div>
            )}

            <form onSubmit={handleComment} className="space-y-2">
              <Input placeholder="Tu nombre (opcional)" value={name} onChange={e => setName(e.target.value)} className="rounded-xl h-9 text-sm" />
              <Textarea placeholder="Escribe un comentario, pregunta o reflexión científica..." value={comment} onChange={e => setComment(e.target.value)} required className="rounded-xl text-sm min-h-[80px]" />
              <Button type="submit" size="sm" className="rounded-xl gap-1.5" disabled={saving}>
                <Send className="w-3 h-3" /> Publicar comentario
              </Button>
            </form>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}