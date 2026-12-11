import React, { useState } from 'react';
import PageMeta from '@/components/SEO/PageMeta';
import { getPageSeo } from '@/lib/seoConfig';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useToast } from "@/components/ui/use-toast";
import { MessageSquare, Plus, ChevronRight, User, Calendar, Reply, Loader2, Filter } from 'lucide-react';

const CATEGORIES = {
  general: { label: 'General', color: 'bg-secondary text-secondary-foreground' },
  genetica: { label: 'Genética', color: 'bg-primary/10 text-primary' },
  conservacion: { label: 'Conservación', color: 'bg-amber-100 text-amber-800' },
  ciencia: { label: 'Ciencia', color: 'bg-blue-100 text-blue-800' },
  avistamientos: { label: 'Avistamientos', color: 'bg-emerald-100 text-emerald-800' },
  proyectos: { label: 'Proyectos', color: 'bg-purple-100 text-purple-800' },
};

function formatDate(dateStr) {
  if (!dateStr) return '';
  const d = new Date(dateStr);
  return d.toLocaleDateString('es-MX', { year: 'numeric', month: 'short', day: 'numeric' });
}

function ReplyForm({ parentId, onDone }) {
  const [content, setContent] = useState('');
  const [author, setAuthor] = useState('');
  const [saving, setSaving] = useState(false);
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    await base44.entities.ForumPost.create({
      title: 'Respuesta',
      content,
      author_name: author || 'Anónimo',
      parent_id: parentId,
      category: 'general',
    });
    queryClient.invalidateQueries({ queryKey: ['forum'] });
    toast({ title: 'Respuesta publicada' });
    setContent('');
    setAuthor('');
    setSaving(false);
    onDone();
  };

  return (
    <form onSubmit={handleSubmit} className="mt-3 space-y-2 pl-4 border-l-2 border-primary/20">
      <Input placeholder="Tu nombre (opcional)" value={author} onChange={e => setAuthor(e.target.value)} className="h-8 text-sm rounded-lg" />
      <Textarea placeholder="Escribe tu respuesta..." value={content} onChange={e => setContent(e.target.value)} required className="text-sm rounded-lg min-h-[80px]" />
      <div className="flex gap-2">
        <Button type="submit" size="sm" className="rounded-lg gap-1.5 h-8" disabled={saving}>
          {saving ? <Loader2 className="w-3 h-3 animate-spin" /> : <Reply className="w-3 h-3" />} Responder
        </Button>
        <Button type="button" size="sm" variant="ghost" className="rounded-lg h-8" onClick={onDone}>Cancelar</Button>
      </div>
    </form>
  );
}

function ThreadCard({ post, replies, allPosts }) {
  const [expanded, setExpanded] = useState(false);
  const [showReply, setShowReply] = useState(false);
  const directReplies = replies.filter(r => r.parent_id === post.id);

  return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
      <Card className="rounded-2xl border-border/50 hover:shadow-md hover:border-primary/20 transition-all">
        <CardHeader className="pb-2">
          <div className="flex items-start justify-between gap-3">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1 flex-wrap">
                <Badge variant="secondary" className={`text-xs ${CATEGORIES[post.category]?.color || ''}`}>
                  {CATEGORIES[post.category]?.label || post.category}
                </Badge>
                <span className="flex items-center gap-1 text-xs text-muted-foreground">
                  <User className="w-3 h-3" /> {post.author_name || 'Anónimo'}
                </span>
                <span className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Calendar className="w-3 h-3" /> {formatDate(post.created_date)}
                </span>
              </div>
              <CardTitle className="font-heading text-base leading-snug">{post.title}</CardTitle>
            </div>
            {directReplies.length > 0 && (
              <button
                onClick={() => setExpanded(!expanded)}
                className="flex-shrink-0 flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                {directReplies.length}
                <ChevronRight className={`w-3 h-3 transition-transform ${expanded ? 'rotate-90' : ''}`} />
              </button>
            )}
          </div>
        </CardHeader>
        <CardContent className="pt-0 space-y-3">
          <p className="text-sm text-muted-foreground leading-relaxed">{post.content}</p>

          {/* Replies */}
          <AnimatePresence>
            {expanded && directReplies.length > 0 && (
              <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="space-y-3 overflow-hidden">
                {directReplies.map(reply => (
                  <div key={reply.id} className="pl-4 border-l-2 border-primary/20">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="flex items-center gap-1 text-xs text-muted-foreground">
                        <User className="w-3 h-3" /> {reply.author_name || 'Anónimo'}
                      </span>
                      <span className="text-xs text-muted-foreground">{formatDate(reply.created_date)}</span>
                    </div>
                    <p className="text-sm leading-relaxed">{reply.content}</p>
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Reply form */}
          {showReply ? (
            <ReplyForm parentId={post.id} onDone={() => { setShowReply(false); setExpanded(true); }} />
          ) : (
            <button
              onClick={() => setShowReply(true)}
              className="flex items-center gap-1.5 text-xs text-primary hover:underline font-medium"
            >
              <Reply className="w-3 h-3" /> Responder
            </button>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}

export default function Forum() {
  const [showForm, setShowForm] = useState(false);
  const [filterCat, setFilterCat] = useState('all');
  const [form, setForm] = useState({ title: '', content: '', category: 'general', author_name: '' });
  const [saving, setSaving] = useState(false);
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const { data: posts = [], isLoading } = useQuery({
    queryKey: ['forum'],
    queryFn: () => base44.entities.ForumPost.list('-created_date', 200),
  });

  const threads = posts.filter(p => !p.parent_id);
  const replies = posts.filter(p => !!p.parent_id);

  const filtered = filterCat === 'all' ? threads : threads.filter(t => t.category === filterCat);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    await base44.entities.ForumPost.create({ ...form, author_name: form.author_name || 'Anónimo' });
    queryClient.invalidateQueries({ queryKey: ['forum'] });
    toast({ title: 'Hilo publicado', description: 'Tu mensaje fue publicado en el foro.' });
    setShowForm(false);
    setForm({ title: '', content: '', category: 'general', author_name: '' });
    setSaving(false);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <PageMeta {...getPageSeo('foro', 'es')} />
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
        <div>
          <div className="flex items-center gap-3 mb-1">
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
              <MessageSquare className="w-5 h-5 text-primary" />
            </div>
            <h1 className="font-heading text-3xl font-bold">Foro de Discusión</h1>
          </div>
          <p className="text-muted-foreground text-sm ml-13">Comparte conocimientos, preguntas y experiencias sobre el ajolote</p>
        </div>
        <Button onClick={() => setShowForm(true)} className="rounded-xl gap-2 flex-shrink-0">
          <Plus className="w-4 h-4" /> Nuevo Hilo
        </Button>
      </motion.div>

      {/* Category filter */}
      <div className="flex flex-wrap gap-2 mb-6">
        <button
          onClick={() => setFilterCat('all')}
          className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all ${filterCat === 'all' ? 'bg-primary text-primary-foreground' : 'bg-secondary hover:bg-secondary/80'}`}
        >
          Todos ({threads.length})
        </button>
        {Object.entries(CATEGORIES).map(([key, { label, color }]) => {
          const count = threads.filter(t => t.category === key).length;
          if (count === 0) return null;
          return (
            <button
              key={key}
              onClick={() => setFilterCat(key)}
              className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all ${filterCat === key ? 'bg-primary text-primary-foreground' : 'bg-secondary hover:bg-secondary/80'}`}
            >
              {label} ({count})
            </button>
          );
        })}
      </div>

      {/* Threads */}
      {isLoading ? (
        <div className="space-y-4">
          {[1,2,3].map(i => <div key={i} className="h-32 rounded-2xl bg-secondary animate-pulse" />)}
        </div>
      ) : filtered.length > 0 ? (
        <div className="space-y-4">
          {filtered.map(post => (
            <ThreadCard key={post.id} post={post} replies={replies} allPosts={posts} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center py-20 text-muted-foreground">
          <MessageSquare className="w-10 h-10 mb-3 text-primary/30" />
          <p className="font-medium">Sin hilos en esta categoría</p>
          <p className="text-sm mt-1">¡Sé el primero en iniciar una discusión!</p>
          <Button onClick={() => setShowForm(true)} className="mt-4 rounded-xl gap-2" variant="outline">
            <Plus className="w-4 h-4" /> Crear hilo
          </Button>
        </div>
      )}

      {/* New thread dialog */}
      <Dialog open={showForm} onOpenChange={setShowForm}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle className="font-heading text-xl">Nuevo Hilo</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label>Tu nombre</Label>
              <Input value={form.author_name} onChange={e => setForm(p => ({ ...p, author_name: e.target.value }))} placeholder="Anónimo" className="rounded-xl" />
            </div>
            <div>
              <Label>Categoría</Label>
              <Select value={form.category} onValueChange={v => setForm(p => ({ ...p, category: v }))}>
                <SelectTrigger className="rounded-xl"><SelectValue /></SelectTrigger>
                <SelectContent>
                  {Object.entries(CATEGORIES).map(([k, { label }]) => (
                    <SelectItem key={k} value={k}>{label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Título *</Label>
              <Input value={form.title} onChange={e => setForm(p => ({ ...p, title: e.target.value }))} required placeholder="¿De qué quieres hablar?" className="rounded-xl" />
            </div>
            <div>
              <Label>Mensaje *</Label>
              <Textarea value={form.content} onChange={e => setForm(p => ({ ...p, content: e.target.value }))} required placeholder="Escribe tu mensaje aquí..." className="rounded-xl min-h-[120px]" />
            </div>
            <Button type="submit" className="w-full rounded-xl h-11" disabled={saving}>
              {saving && <Loader2 className="w-4 h-4 animate-spin mr-2" />} Publicar Hilo
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}