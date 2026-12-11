import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { motion } from 'framer-motion';
import PageMeta from '@/components/SEO/PageMeta';
import { getPageSeo } from '@/lib/seoConfig';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/components/ui/use-toast";
import { Plus, Search, Dna, Loader2, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import CompatibilityTool from '@/components/genetics/CompatibilityTool';

const originLabels = {
  wild_xochimilco: 'Xochimilco (silvestre)', wild_chalco: 'Chalco (silvestre)',
  captive_mexico: 'Cautiverio (México)', captive_international: 'Cautiverio (Internacional)',
  laboratory: 'Laboratorio', unknown: 'Desconocido'
};

const morphLabels = {
  wild_type: 'Silvestre', leucistic: 'Leucístico', albino: 'Albino',
  melanoid: 'Melanoide', golden: 'Dorado', copper: 'Cobre', chimera: 'Quimera', other: 'Otro'
};

const healthLabels = {
  healthy: 'Saludable', breeding: 'En reproducción', quarantine: 'Cuarentena', treatment: 'En tratamiento', deceased: 'Fallecido'
};

const healthColors = {
  healthy: 'bg-primary/10 text-primary', breeding: 'bg-accent/10 text-accent-foreground',
  quarantine: 'bg-chart-5/10 text-chart-5', treatment: 'bg-chart-4/10 text-chart-4',
  deceased: 'bg-destructive/10 text-destructive'
};

export default function Genetics() {
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState('');
  const [form, setForm] = useState({ specimen_id: '', name: '', lineage: '', origin: '', color_morph: '', sex: '', age_months: '', genetic_diversity_score: '', health_status: 'healthy', location_facility: '', notes: '' });
  const [saving, setSaving] = useState(false);
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const { data: records = [], isLoading } = useQuery({
    queryKey: ['genetics'],
    queryFn: () => base44.entities.GeneticRecord.list('-created_date', 100),
  });

  const filtered = records.filter(r =>
    !search || r.name?.toLowerCase().includes(search.toLowerCase()) || r.specimen_id?.toLowerCase().includes(search.toLowerCase())
  );

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    await base44.entities.GeneticRecord.create({
      ...form,
      age_months: form.age_months ? parseInt(form.age_months) : undefined,
      genetic_diversity_score: form.genetic_diversity_score ? parseFloat(form.genetic_diversity_score) : undefined,
    });
    queryClient.invalidateQueries({ queryKey: ['genetics'] });
    toast({ title: "Registro creado", description: "El registro genético fue añadido exitosamente." });
    setShowForm(false);
    setForm({ specimen_id: '', name: '', lineage: '', origin: '', color_morph: '', sex: '', age_months: '', genetic_diversity_score: '', health_status: 'healthy', location_facility: '', notes: '' });
    setSaving(false);
  };

  const update = (field, value) => setForm(prev => ({ ...prev, [field]: value }));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <PageMeta {...getPageSeo('genetica', 'es')} />
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="font-heading text-3xl font-bold">Base Genética</h1>
          <p className="text-muted-foreground mt-1">Rastrea la diversidad genética del ajolote</p>
        </div>
        <Button onClick={() => setShowForm(true)} className="rounded-xl gap-2">
          <Plus className="w-4 h-4" /> Nuevo Registro
        </Button>
      </motion.div>

      <div className="mb-6">
        <CompatibilityTool records={records} />
      </div>

      <div className="relative mb-6">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input placeholder="Buscar por nombre o ID..." value={search} onChange={e => setSearch(e.target.value)} className="pl-10 rounded-xl max-w-md" />
      </div>

      {isLoading ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1,2,3].map(i => <div key={i} className="h-48 rounded-2xl bg-secondary animate-pulse" />)}
        </div>
      ) : filtered.length > 0 ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((r, i) => (
            <motion.div key={r.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}>
              <Link to={`/genetics/${r.id}`}>
              <Card className="rounded-2xl border-border/50 hover:shadow-lg hover:shadow-primary/5 hover:border-primary/20 transition-all cursor-pointer">
                <CardContent className="p-5">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                        <Dna className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <p className="font-heading font-semibold">{r.name}</p>
                        <p className="text-xs text-muted-foreground font-mono">{r.specimen_id}</p>
                      </div>
                    </div>
                    {r.health_status && (
                      <Badge variant="secondary" className={healthColors[r.health_status] || ''}>
                        {healthLabels[r.health_status] || r.health_status}
                      </Badge>
                    )}
                  </div>
                  <div className="space-y-1.5 text-sm">
                    {r.origin && <p className="text-muted-foreground">Origen: <span className="text-foreground">{originLabels[r.origin] || r.origin}</span></p>}
                    {r.color_morph && <p className="text-muted-foreground">Morfo: <span className="text-foreground">{morphLabels[r.color_morph] || r.color_morph}</span></p>}
                    {r.lineage && <p className="text-muted-foreground">Linaje: <span className="text-foreground">{r.lineage}</span></p>}
                    {r.genetic_diversity_score != null && (
                      <div className="flex items-center gap-2 mt-2">
                        <div className="flex-1 h-2 bg-secondary rounded-full overflow-hidden">
                          <div className="h-full bg-primary rounded-full transition-all" style={{ width: `${r.genetic_diversity_score}%` }} />
                        </div>
                        <span className="text-xs font-medium">{r.genetic_diversity_score}%</span>
                      </div>
                    )}
                    <div className="flex items-center gap-1 mt-3 text-xs text-primary font-medium">
                      Ver perfil <ArrowRight className="w-3 h-3" />
                    </div>
                  </div>
                </CardContent>
              </Card>
              </Link>
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center py-20 text-muted-foreground">
          <Dna className="w-10 h-10 mb-3 text-primary/30" />
          <p className="font-medium">Sin registros genéticos</p>
        </div>
      )}

      <Dialog open={showForm} onOpenChange={setShowForm}>
        <DialogContent className="sm:max-w-lg max-h-[90vh] overflow-y-auto">
          <DialogHeader><DialogTitle className="font-heading text-xl">Nuevo Registro Genético</DialogTitle></DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div><Label>ID Espécimen *</Label><Input value={form.specimen_id} onChange={e => update('specimen_id', e.target.value)} required placeholder="AX-2026-001" /></div>
              <div><Label>Nombre *</Label><Input value={form.name} onChange={e => update('name', e.target.value)} required placeholder="Nombre del espécimen" /></div>
            </div>
            <div><Label>Linaje</Label><Input value={form.lineage} onChange={e => update('lineage', e.target.value)} placeholder="Información de linaje" /></div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label>Origen *</Label>
                <Select value={form.origin} onValueChange={v => update('origin', v)} required>
                  <SelectTrigger><SelectValue placeholder="Seleccionar" /></SelectTrigger>
                  <SelectContent>
                    {Object.entries(originLabels).map(([k, v]) => <SelectItem key={k} value={k}>{v}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Morfo de color</Label>
                <Select value={form.color_morph} onValueChange={v => update('color_morph', v)}>
                  <SelectTrigger><SelectValue placeholder="Seleccionar" /></SelectTrigger>
                  <SelectContent>
                    {Object.entries(morphLabels).map(([k, v]) => <SelectItem key={k} value={k}>{v}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3">
              <div>
                <Label>Sexo</Label>
                <Select value={form.sex} onValueChange={v => update('sex', v)}>
                  <SelectTrigger><SelectValue placeholder="—" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="male">Macho</SelectItem>
                    <SelectItem value="female">Hembra</SelectItem>
                    <SelectItem value="unknown">Desconocido</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div><Label>Edad (meses)</Label><Input type="number" value={form.age_months} onChange={e => update('age_months', e.target.value)} /></div>
              <div><Label>Diversidad (%)</Label><Input type="number" min={0} max={100} value={form.genetic_diversity_score} onChange={e => update('genetic_diversity_score', e.target.value)} /></div>
            </div>
            <div><Label>Instalación</Label><Input value={form.location_facility} onChange={e => update('location_facility', e.target.value)} placeholder="Nombre de la instalación" /></div>
            <div><Label>Notas</Label><Textarea value={form.notes} onChange={e => update('notes', e.target.value)} /></div>
            <Button type="submit" className="w-full rounded-xl h-11" disabled={saving}>
              {saving && <Loader2 className="w-4 h-4 animate-spin mr-2" />}Guardar Registro
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}