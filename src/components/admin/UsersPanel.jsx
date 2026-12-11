import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Loader2, Search, Mail, Coins, Pencil, X, CheckCircle2, Users, Eye, ArrowLeft, Star, Fish, FileText, Coins as CoinsIcon } from 'lucide-react';

// ── Edit User Dialog ──────────────────────────────────────────────────────────
function EditUserDialog({ user, onClose }) {
  const queryClient = useQueryClient();
  const [form, setForm] = useState({
    full_name: user.full_name || '',
    role: user.role || 'user',
  });
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    await base44.entities.User.update(user.id, form);
    queryClient.invalidateQueries({ queryKey: ['admin-users'] });
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="space-y-4 pt-2">
      <div>
        <label className="text-xs font-semibold text-muted-foreground mb-1 block">Nombre</label>
        <Input value={form.full_name} onChange={e => setForm(p => ({ ...p, full_name: e.target.value }))} className="rounded-xl" />
      </div>
      <div>
        <label className="text-xs font-semibold text-muted-foreground mb-1 block">Rol</label>
        <div className="flex gap-2">
          {['user', 'admin'].map(r => (
            <button key={r} type="button" onClick={() => setForm(p => ({ ...p, role: r }))}
              className={`px-4 py-2 rounded-xl border text-sm font-medium transition-all ${form.role === r ? 'bg-primary text-primary-foreground border-primary' : 'border-border text-muted-foreground hover:bg-muted'}`}>
              {r === 'admin' ? '👑 Admin' : '👤 Usuario'}
            </button>
          ))}
        </div>
      </div>
      <div className="flex gap-2 pt-2">
        <Button onClick={handleSave} disabled={saving} className="flex-1 rounded-xl gap-2">
          {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : saved ? <CheckCircle2 className="w-4 h-4 text-emerald-400" /> : <CheckCircle2 className="w-4 h-4" />}
          {saving ? 'Guardando...' : saved ? '¡Guardado!' : 'Guardar cambios'}
        </Button>
        <Button variant="outline" onClick={onClose} className="rounded-xl"><X className="w-4 h-4" /></Button>
      </div>
    </div>
  );
}

// ── Send Message Dialog ───────────────────────────────────────────────────────
function SendMessageDialog({ user, onClose }) {
  const queryClient = useQueryClient();
  const [subject, setSubject] = useState('');
  const [content, setContent] = useState('');
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSend = async () => {
    if (!subject || !content) return;
    setSending(true);
    await base44.entities.UserMessage.create({
      from_user_email: 'admin@santuarioajolote.org',
      to_user_email: user.email,
      subject,
      content,
      is_read: false,
    });
    setSending(false);
    setSent(true);
    setTimeout(onClose, 1500);
  };

  if (sent) return (
    <div className="py-8 text-center space-y-2">
      <CheckCircle2 className="w-10 h-10 text-emerald-500 mx-auto" />
      <p className="font-semibold">¡Mensaje enviado!</p>
    </div>
  );

  return (
    <div className="space-y-4 pt-2">
      <p className="text-sm text-muted-foreground">Para: <strong>{user.full_name || user.email}</strong></p>
      <div>
        <label className="text-xs font-semibold text-muted-foreground mb-1 block">Asunto *</label>
        <Input value={subject} onChange={e => setSubject(e.target.value)} placeholder="Asunto del mensaje" className="rounded-xl" />
      </div>
      <div>
        <label className="text-xs font-semibold text-muted-foreground mb-1 block">Mensaje *</label>
        <Textarea value={content} onChange={e => setContent(e.target.value)} placeholder="Escribe tu mensaje aquí..." rows={4} className="rounded-xl" />
      </div>
      <div className="flex gap-2 pt-1">
        <Button onClick={handleSend} disabled={sending || !subject || !content} className="flex-1 rounded-xl gap-2">
          {sending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Mail className="w-4 h-4" />}
          {sending ? 'Enviando...' : 'Enviar mensaje'}
        </Button>
        <Button variant="outline" onClick={onClose} className="rounded-xl"><X className="w-4 h-4" /></Button>
      </div>
    </div>
  );
}

// ── Send Ajolopesos Dialog ────────────────────────────────────────────────────
function SendAjolopesosDialog({ user, onClose }) {
  const queryClient = useQueryClient();
  const [amount, setAmount] = useState('');
  const [reason, setReason] = useState('');
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSend = async () => {
    if (!amount || Number(amount) <= 0) return;
    setSending(true);

    // Crear transferencia
    await base44.entities.AjolopesosTransfer.create({
      from_user_email: 'admin@santuarioajolote.org',
      to_user_email: user.email,
      amount: Number(amount),
      reason: reason || 'Transferencia de administrador',
      status: 'completed',
    });

    // Buscar y actualizar el UserProfile del destinatario
    const profiles = await base44.entities.UserProfile.filter({ user_email: user.email });
    if (profiles.length > 0) {
      const profile = profiles[0];
      await base44.entities.UserProfile.update(profile.id, {
        total_ajolopesos: (profile.total_ajolopesos || 0) + Number(amount),
      });
    }

    // También actualizar UserRewards si existe
    const rewards = await base44.entities.UserRewards.filter({ user_email: user.email });
    if (rewards.length > 0) {
      await base44.entities.UserRewards.update(rewards[0].id, {
        ajolopesos: (rewards[0].ajolopesos || 0) + Number(amount),
      });
    }

    queryClient.invalidateQueries({ queryKey: ['admin-users'] });
    setSending(false);
    setSent(true);
    setTimeout(onClose, 1500);
  };

  if (sent) return (
    <div className="py-8 text-center space-y-2">
      <CheckCircle2 className="w-10 h-10 text-emerald-500 mx-auto" />
      <p className="font-semibold">¡Ajolopesos enviados!</p>
    </div>
  );

  return (
    <div className="space-y-4 pt-2">
      <p className="text-sm text-muted-foreground">Para: <strong>{user.full_name || user.email}</strong></p>
      <div>
        <label className="text-xs font-semibold text-muted-foreground mb-1 block">Cantidad de Ajolopesos *</label>
        <Input value={amount} onChange={e => setAmount(e.target.value)} type="number" min="1" placeholder="Ej: 500" className="rounded-xl" />
      </div>
      <div>
        <label className="text-xs font-semibold text-muted-foreground mb-1 block">Motivo (opcional)</label>
        <Input value={reason} onChange={e => setReason(e.target.value)} placeholder="Ej: Premio por avistamiento verificado" className="rounded-xl" />
      </div>
      <div className="flex gap-2 pt-1">
        <Button onClick={handleSend} disabled={sending || !amount} className="flex-1 rounded-xl gap-2 bg-amber-600 hover:bg-amber-700 text-white">
          {sending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Coins className="w-4 h-4" />}
          {sending ? 'Enviando...' : 'Enviar Ajolopesos'}
        </Button>
        <Button variant="outline" onClick={onClose} className="rounded-xl"><X className="w-4 h-4" /></Button>
      </div>
    </div>
  );
}

// ── User Dashboard View ───────────────────────────────────────────────────────
function UserDashboard({ user, onClose }) {
  const { data: profile } = useQuery({
    queryKey: ['user-profile-admin', user.email],
    queryFn: () => base44.entities.UserProfile.filter({ user_email: user.email }),
    select: data => data[0],
  });
  const { data: rewards } = useQuery({
    queryKey: ['user-rewards-admin', user.email],
    queryFn: () => base44.entities.UserRewards.filter({ user_email: user.email }),
    select: data => data[0],
  });
  const { data: sightings = [] } = useQuery({
    queryKey: ['user-sightings-admin', user.email],
    queryFn: () => base44.entities.Sighting.filter({ created_by_id: user.id }),
  });
  const { data: transfers = [] } = useQuery({
    queryKey: ['user-transfers-admin', user.email],
    queryFn: async () => {
      const sent = await base44.entities.AjolopesosTransfer.filter({ from_user_email: user.email });
      const recv = await base44.entities.AjolopesosTransfer.filter({ to_user_email: user.email });
      return [...sent, ...recv].sort((a, b) => new Date(b.created_date) - new Date(a.created_date)).slice(0, 10);
    },
  });

  const totalAjolopesos = rewards?.ajolopesos || profile?.total_ajolopesos || 0;

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-center gap-3">
        <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-muted transition-colors">
          <ArrowLeft className="w-4 h-4" />
        </button>
        <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-lg">
          {(user.full_name || user.email || '?')[0].toUpperCase()}
        </div>
        <div>
          <h3 className="font-bold text-lg">{user.full_name || '(sin nombre)'}</h3>
          <p className="text-sm text-muted-foreground">{user.email}</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3">
        <div className="rounded-xl border bg-amber-50 border-amber-200 p-3 text-center">
          <p className="text-xl font-bold text-amber-700">{totalAjolopesos.toLocaleString()}</p>
          <p className="text-xs text-amber-600 mt-0.5">Ajolopesos</p>
        </div>
        <div className="rounded-xl border bg-emerald-50 border-emerald-200 p-3 text-center">
          <p className="text-xl font-bold text-emerald-700">{sightings.length}</p>
          <p className="text-xs text-emerald-600 mt-0.5">Avistamientos</p>
        </div>
        <div className="rounded-xl border bg-primary/5 border-primary/20 p-3 text-center">
          <p className="text-xl font-bold text-primary">{profile?.reports_count || 0}</p>
          <p className="text-xs text-muted-foreground mt-0.5">Reportes</p>
        </div>
      </div>

      {/* Bio */}
      {profile?.bio && (
        <div className="rounded-xl border bg-muted/30 p-3">
          <p className="text-xs font-semibold text-muted-foreground mb-1">Biografía</p>
          <p className="text-sm">{profile.bio}</p>
        </div>
      )}

      {/* Últimos avistamientos */}
      <div>
        <p className="text-xs font-semibold text-muted-foreground mb-2 flex items-center gap-1.5"><Fish className="w-3 h-3" /> Últimos avistamientos</p>
        {sightings.length === 0 ? (
          <p className="text-xs text-muted-foreground italic">Sin avistamientos registrados.</p>
        ) : (
          <div className="space-y-1.5 max-h-40 overflow-y-auto">
            {sightings.slice(0, 8).map(s => (
              <div key={s.id} className="flex items-center gap-2 text-xs rounded-lg border px-2.5 py-1.5">
                <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${s.status === 'verified' ? 'bg-emerald-500' : s.status === 'rejected' ? 'bg-red-400' : 'bg-amber-400'}`} />
                <span className="flex-1 truncate font-medium">{s.title}</span>
                <span className="text-muted-foreground shrink-0">{s.date_observed || ''}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Últimas transferencias */}
      <div>
        <p className="text-xs font-semibold text-muted-foreground mb-2 flex items-center gap-1.5"><CoinsIcon className="w-3 h-3" /> Últimas transacciones de Ajolopesos</p>
        {transfers.length === 0 ? (
          <p className="text-xs text-muted-foreground italic">Sin transacciones.</p>
        ) : (
          <div className="space-y-1.5 max-h-36 overflow-y-auto">
            {transfers.map(t => {
              const isIncoming = t.to_user_email === user.email;
              return (
                <div key={t.id} className="flex items-center gap-2 text-xs rounded-lg border px-2.5 py-1.5">
                  <span className={`font-bold ${isIncoming ? 'text-emerald-600' : 'text-red-500'}`}>
                    {isIncoming ? '+' : '-'}{t.amount.toLocaleString()}
                  </span>
                  <span className="flex-1 truncate text-muted-foreground">{t.reason || (isIncoming ? `De: ${t.from_user_email}` : `A: ${t.to_user_email}`)}</span>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

// ── MAIN COMPONENT ────────────────────────────────────────────────────────────
export default function UsersPanel() {
  const [search, setSearch] = useState('');
  const [dialog, setDialog] = useState(null); // { type: 'edit'|'message'|'ajolopesos'|'dashboard', user }
  const [viewingUser, setViewingUser] = useState(null);

  const { data: users = [], isLoading } = useQuery({
    queryKey: ['admin-users'],
    queryFn: () => base44.entities.User.list('-created_date', 500),
  });

  const filtered = users.filter(u => {
    const q = search.toLowerCase();
    return !q || u.email?.toLowerCase().includes(q) || u.full_name?.toLowerCase().includes(q);
  });

  // If viewing a user's dashboard
  if (viewingUser) {
    return <UserDashboard user={viewingUser} onClose={() => setViewingUser(null)} />;
  }

  const dialogTitles = { edit: 'Editar Usuario', message: 'Enviar Mensaje', ajolopesos: 'Enviar Ajolopesos' };

  return (
    <div className="space-y-5">
      {/* Stats + Search */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
            <Users className="w-5 h-5 text-primary" />
          </div>
          <div>
            <p className="font-bold text-lg">{users.length} usuarios registrados</p>
            <p className="text-xs text-muted-foreground">{users.filter(u => u.role === 'admin').length} admins · {users.filter(u => u.role !== 'admin').length} usuarios</p>
          </div>
        </div>
        <div className="relative flex-1 max-w-sm ml-auto">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Buscar por nombre o email..." className="pl-9 rounded-xl" />
        </div>
      </div>

      {isLoading ? (
        <div className="flex justify-center py-12"><Loader2 className="w-7 h-7 animate-spin text-primary" /></div>
      ) : filtered.length === 0 ? (
        <Card className="rounded-xl"><CardContent className="py-10 text-center text-muted-foreground">No se encontraron usuarios.</CardContent></Card>
      ) : (
        <div className="space-y-2">
          {filtered.map(user => (
            <Card key={user.id} className="rounded-xl hover:shadow-sm transition-shadow">
              <CardContent className="py-3 px-4">
                <div className="flex items-center gap-3 flex-wrap">
                  {/* Avatar */}
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0 text-primary font-bold text-sm">
                    {(user.full_name || user.email || '?')[0].toUpperCase()}
                  </div>
                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <p className="font-semibold text-sm truncate">{user.full_name || '(sin nombre)'}</p>
                      <Badge variant={user.role === 'admin' ? 'default' : 'outline'} className="text-xs shrink-0">
                        {user.role === 'admin' ? '👑 Admin' : '👤 Usuario'}
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground truncate">{user.email}</p>
                  </div>
                  {/* Actions */}
                  <div className="flex gap-2 shrink-0">
                    <Button size="sm" variant="outline" className="rounded-lg gap-1.5 text-xs"
                      onClick={() => setViewingUser(user)}>
                      <Eye className="w-3 h-3" /> Ver
                    </Button>
                    <Button size="sm" variant="outline" className="rounded-lg gap-1.5 text-xs"
                      onClick={() => setDialog({ type: 'edit', user })}>
                      <Pencil className="w-3 h-3" /> Editar
                    </Button>
                    <Button size="sm" variant="outline" className="rounded-lg gap-1.5 text-xs"
                      onClick={() => setDialog({ type: 'message', user })}>
                      <Mail className="w-3 h-3" /> Mensaje
                    </Button>
                    <Button size="sm" className="rounded-lg gap-1.5 text-xs bg-amber-500 hover:bg-amber-600 text-white"
                      onClick={() => setDialog({ type: 'ajolopesos', user })}>
                      <Coins className="w-3 h-3" /> Ajolopesos
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Dialog */}
      <Dialog open={!!dialog} onOpenChange={v => { if (!v) setDialog(null); }}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>{dialog && dialogTitles[dialog.type]}</DialogTitle>
          </DialogHeader>
          {dialog?.type === 'edit' && <EditUserDialog user={dialog.user} onClose={() => setDialog(null)} />}
          {dialog?.type === 'message' && <SendMessageDialog user={dialog.user} onClose={() => setDialog(null)} />}
          {dialog?.type === 'ajolopesos' && <SendAjolopesosDialog user={dialog.user} onClose={() => setDialog(null)} />}
        </DialogContent>
      </Dialog>
    </div>
  );
}