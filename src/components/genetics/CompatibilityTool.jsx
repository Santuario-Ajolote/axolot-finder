import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import { Dna, Plus, X, ArrowRight, CheckCircle2, AlertTriangle, XCircle, Shuffle } from 'lucide-react';

const morphLabels = {
  wild_type: 'Silvestre', leucistic: 'Leucístico', albino: 'Albino',
  melanoid: 'Melanoide', golden: 'Dorado', copper: 'Cobre', chimera: 'Quimera', other: 'Otro'
};

const sexLabels = { male: 'Macho ♂', female: 'Hembra ♀', unknown: '?' };

// Morphs that are genetically recessive and benefit from outbreeding
const RECESSIVE_MORPHS = ['albino', 'leucistic', 'melanoid', 'golden'];

function computeCompatibility(a, b) {
  const scores = [];
  const notes = [];

  // 1. Diversity score delta
  const sa = a.genetic_diversity_score ?? 50;
  const sb = b.genetic_diversity_score ?? 50;
  const avgDiv = (sa + sb) / 2;
  const delta = Math.abs(sa - sb);
  const divScore = avgDiv >= 70 ? 100 : avgDiv >= 50 ? 70 : 40;
  scores.push(divScore);
  if (avgDiv >= 70) notes.push({ type: 'good', text: `Alta diversidad promedio (${avgDiv.toFixed(0)}%)` });
  else if (avgDiv >= 50) notes.push({ type: 'warn', text: `Diversidad moderada promedio (${avgDiv.toFixed(0)}%)` });
  else notes.push({ type: 'bad', text: `Baja diversidad genética combinada (${avgDiv.toFixed(0)}%)` });

  if (delta > 30) notes.push({ type: 'warn', text: 'Gran diferencia entre puntajes — posible efecto Wahlund' });

  // 2. Lineage compatibility
  if (a.lineage && b.lineage) {
    if (a.lineage === b.lineage) {
      scores.push(20);
      notes.push({ type: 'bad', text: 'Mismo linaje — riesgo de endogamia elevado' });
    } else {
      scores.push(100);
      notes.push({ type: 'good', text: 'Linajes distintos — reduce riesgo de consanguinidad' });
    }
  }

  // 3. Origin diversity
  if (a.origin && b.origin) {
    if (a.origin === b.origin) {
      scores.push(50);
      notes.push({ type: 'warn', text: 'Mismo origen — considerar cruce con población diferente' });
    } else {
      scores.push(100);
      notes.push({ type: 'good', text: 'Orígenes distintos — diversificación geográfica beneficiosa' });
    }
  }

  // 4. Sex compatibility
  if (a.sex && b.sex && a.sex !== 'unknown' && b.sex !== 'unknown') {
    if (a.sex === b.sex) {
      scores.push(0);
      notes.push({ type: 'bad', text: 'Mismo sexo — cruce reproductivo no viable directamente' });
    } else {
      scores.push(100);
      notes.push({ type: 'good', text: 'Sexos complementarios — cruce reproductivo viable' });
    }
  }

  // 5. Health status
  const badHealth = ['quarantine', 'treatment', 'deceased'];
  if (badHealth.includes(a.health_status) || badHealth.includes(b.health_status)) {
    scores.push(10);
    notes.push({ type: 'bad', text: 'Uno o ambos ejemplares no están en condición óptima para reproducción' });
  } else if (a.health_status === 'breeding' || b.health_status === 'breeding') {
    scores.push(100);
    notes.push({ type: 'good', text: 'Al menos un ejemplar ya está en programa reproductivo' });
  } else {
    scores.push(80);
    notes.push({ type: 'good', text: 'Ambos ejemplares en estado saludable' });
  }

  // 6. Morph complementarity
  const morphA = a.color_morph;
  const morphB = b.color_morph;
  if (morphA && morphB) {
    if (RECESSIVE_MORPHS.includes(morphA) && RECESSIVE_MORPHS.includes(morphB) && morphA === morphB) {
      notes.push({ type: 'warn', text: `Ambos son ${morphLabels[morphA]} — descendencia homocigota probable` });
    } else if (morphA !== morphB) {
      notes.push({ type: 'good', text: `Morfos distintos (${morphLabels[morphA]} × ${morphLabels[morphB]}) — variabilidad fenotípica esperada` });
    }
  }

  const total = scores.length ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : 50;
  return { score: total, notes };
}

function SpecimenSlot({ records, selectedId, onSelect, onRemove, label }) {
  const selected = records.find(r => r.id === selectedId);
  return (
    <div className="flex-1 min-w-0">
      <p className="text-xs font-medium text-muted-foreground mb-1.5 uppercase tracking-wider">{label}</p>
      {selected ? (
        <div className="rounded-xl border border-primary/30 bg-primary/5 p-3 relative">
          <button onClick={onRemove} className="absolute top-2 right-2 w-5 h-5 rounded-full bg-muted hover:bg-destructive/10 flex items-center justify-center text-muted-foreground hover:text-destructive transition-colors">
            <X className="w-3 h-3" />
          </button>
          <div className="flex items-center gap-2 mb-1.5">
            <div className="w-7 h-7 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
              <Dna className="w-3.5 h-3.5 text-primary" />
            </div>
            <div className="min-w-0">
              <p className="font-semibold text-sm truncate">{selected.name}</p>
              <p className="text-xs text-muted-foreground font-mono">{selected.specimen_id}</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-1 mt-2">
            {selected.color_morph && <Badge variant="outline" className="text-xs">{morphLabels[selected.color_morph]}</Badge>}
            {selected.sex && selected.sex !== 'unknown' && <Badge variant="outline" className="text-xs">{sexLabels[selected.sex]}</Badge>}
            {selected.genetic_diversity_score != null && (
              <Badge variant="outline" className="text-xs text-primary font-mono">{selected.genetic_diversity_score}%</Badge>
            )}
          </div>
        </div>
      ) : (
        <Select onValueChange={onSelect}>
          <SelectTrigger className="rounded-xl h-11 border-dashed">
            <SelectValue placeholder="Seleccionar espécimen..." />
          </SelectTrigger>
          <SelectContent>
            {records.map(r => (
              <SelectItem key={r.id} value={r.id}>
                {r.name} — {r.specimen_id}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      )}
    </div>
  );
}

function CompatibilityResult({ a, b }) {
  const { score, notes } = useMemo(() => computeCompatibility(a, b), [a, b]);

  const level = score >= 75 ? { label: 'Alta compatibilidad', color: 'text-emerald-600', bg: 'bg-emerald-50 border-emerald-200', bar: 'bg-emerald-500' }
    : score >= 50 ? { label: 'Compatibilidad moderada', color: 'text-amber-600', bg: 'bg-amber-50 border-amber-200', bar: 'bg-amber-400' }
    : { label: 'Compatibilidad baja', color: 'text-destructive', bg: 'bg-destructive/5 border-destructive/20', bar: 'bg-destructive' };

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="space-y-4 mt-4">
      {/* Score */}
      <div className={`rounded-xl border p-4 ${level.bg}`}>
        <div className="flex items-center justify-between mb-2">
          <span className={`font-heading font-bold text-lg ${level.color}`}>{level.label}</span>
          <span className={`text-3xl font-heading font-bold ${level.color}`}>{score}%</span>
        </div>
        <div className="h-3 bg-white/60 rounded-full overflow-hidden">
          <motion.div
            className={`h-full rounded-full ${level.bar}`}
            initial={{ width: 0 }}
            animate={{ width: `${score}%` }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          />
        </div>
      </div>

      {/* Pair summary */}
      <div className="flex items-center gap-2 text-sm bg-secondary/50 rounded-xl px-4 py-2.5">
        <span className="font-medium truncate">{a.name}</span>
        <ArrowRight className="w-4 h-4 text-muted-foreground flex-shrink-0" />
        <span className="font-medium truncate">{b.name}</span>
        <span className="ml-auto flex items-center gap-1 text-xs text-muted-foreground flex-shrink-0">
          Div. combinada:
          <span className="font-mono font-semibold text-foreground">
            {(((a.genetic_diversity_score ?? 50) + (b.genetic_diversity_score ?? 50)) / 2).toFixed(0)}%
          </span>
        </span>
      </div>

      {/* Notes */}
      <div className="space-y-2">
        {notes.map((n, i) => {
          const Icon = n.type === 'good' ? CheckCircle2 : n.type === 'warn' ? AlertTriangle : XCircle;
          const cls = n.type === 'good' ? 'text-emerald-600' : n.type === 'warn' ? 'text-amber-500' : 'text-destructive';
          return (
            <motion.div key={i} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.06 }}
              className="flex items-start gap-2.5 text-sm">
              <Icon className={`w-4 h-4 mt-0.5 flex-shrink-0 ${cls}`} />
              <span className="text-foreground leading-snug">{n.text}</span>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}

export default function CompatibilityTool({ records }) {
  const [slotA, setSlotA] = useState(null);
  const [slotB, setSlotB] = useState(null);
  const [open, setOpen] = useState(false);

  const availableForB = records.filter(r => r.id !== slotA);
  const availableForA = records.filter(r => r.id !== slotB);

  const specA = records.find(r => r.id === slotA);
  const specB = records.find(r => r.id === slotB);

  const handleRandom = () => {
    const eligible = records.filter(r => r.genetic_diversity_score != null);
    if (eligible.length < 2) return;
    const i = Math.floor(Math.random() * eligible.length);
    let j = Math.floor(Math.random() * (eligible.length - 1));
    if (j >= i) j++;
    setSlotA(eligible[i].id);
    setSlotB(eligible[j].id);
  };

  if (!open) {
    return (
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
        <button
          onClick={() => setOpen(true)}
          className="w-full rounded-2xl border border-dashed border-primary/40 bg-primary/5 hover:bg-primary/10 transition-colors p-5 flex items-center gap-4 group"
        >
          <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
            <Shuffle className="w-6 h-6 text-primary" />
          </div>
          <div className="text-left">
            <p className="font-heading font-semibold text-base">Herramienta de Compatibilidad Genética</p>
            <p className="text-sm text-muted-foreground mt-0.5">Compara dos ejemplares y evalúa la viabilidad de cruce reproductivo</p>
          </div>
          <ArrowRight className="w-5 h-5 text-primary ml-auto group-hover:translate-x-1 transition-transform flex-shrink-0" />
        </button>
      </motion.div>
    );
  }

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
      <Card className="rounded-2xl border-primary/20 shadow-lg shadow-primary/5">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="font-heading text-lg flex items-center gap-2">
              <Shuffle className="w-5 h-5 text-primary" /> Comparador de Compatibilidad
            </CardTitle>
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="sm" onClick={handleRandom} className="text-xs gap-1.5 rounded-lg">
                <Shuffle className="w-3.5 h-3.5" /> Aleatorio
              </Button>
              <Button variant="ghost" size="sm" onClick={() => { setOpen(false); setSlotA(null); setSlotB(null); }} className="rounded-lg">
                <X className="w-4 h-4" />
              </Button>
            </div>
          </div>
          <p className="text-xs text-muted-foreground">Selecciona dos ejemplares para analizar su compatibilidad genética reproductiva</p>
        </CardHeader>
        <CardContent>
          {/* Selector slots */}
          <div className="flex items-center gap-3">
            <SpecimenSlot
              records={availableForA}
              selectedId={slotA}
              onSelect={setSlotA}
              onRemove={() => setSlotA(null)}
              label="Ejemplar A"
            />
            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-secondary flex items-center justify-center">
              <Dna className="w-4 h-4 text-primary" />
            </div>
            <SpecimenSlot
              records={availableForB}
              selectedId={slotB}
              onSelect={setSlotB}
              onRemove={() => setSlotB(null)}
              label="Ejemplar B"
            />
          </div>

          {/* Result */}
          <AnimatePresence>
            {specA && specB && <CompatibilityResult key={`${slotA}-${slotB}`} a={specA} b={specB} />}
          </AnimatePresence>

          {(!slotA || !slotB) && (
            <p className="text-xs text-muted-foreground text-center mt-4">
              Selecciona ambos ejemplares para ver el análisis de compatibilidad
            </p>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}