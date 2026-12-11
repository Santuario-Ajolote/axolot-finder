import React, { useState } from 'react';
import PageMeta from '@/components/SEO/PageMeta';
import { getPageSeo } from '@/lib/seoConfig';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { motion } from 'framer-motion';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import ResponsiveSelect from "@/components/ui/responsive-select";
import PullToRefresh from "@/components/mobile/PullToRefresh";
import { Plus, Search, Filter } from 'lucide-react';
import SightingCard from '@/components/sightings/SightingCard';
import AjoloteRegistroForm from '@/components/sightings/AjoloteRegistroForm';

export default function Sightings() {
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const { data: sightings = [], isLoading, refetch } = useQuery({
    queryKey: ['sightings'],
    queryFn: () => base44.entities.Sighting.list('-created_date', 100),
    refetchInterval: 3000
  });

  const statusOptions = [
    { value: 'all', label: 'Todos' },
    { value: 'pending', label: 'Pendientes' },
    { value: 'verified', label: 'Verificados' },
    { value: 'rejected', label: 'Rechazados' },
  ];

  const filtered = sightings.filter((s) => {
    const matchSearch = !search || s.title?.toLowerCase().includes(search.toLowerCase()) || s.location_name?.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === 'all' || s.status === statusFilter;
    return matchSearch && matchStatus;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <PageMeta {...getPageSeo('avistamientos', 'es')} />
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8"
      >
        <div>
          <h1 className="font-heading text-3xl font-bold">Registra tu ajolote</h1>
          <p className="text-muted-foreground mt-1">Registra y explora la red mundial de ajolotes.</p>
        </div>
        <Button onClick={() => setShowForm(true)} className="rounded-xl gap-2">
          <Plus className="w-4 h-4" /> Nuevo Registro
        </Button>
      </motion.div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Buscar por título o ubicación..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10 rounded-xl"
          />
        </div>
        <ResponsiveSelect
          value={statusFilter}
          onValueChange={setStatusFilter}
          options={statusOptions}
          placeholder="Estado"
          className="w-full sm:w-44"
        />
      </div>

      {/* Grid */}
      <PullToRefresh onRefresh={() => refetch()}>
      {isLoading ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-72 rounded-2xl bg-secondary animate-pulse" />
          ))}
        </div>
      ) : filtered.length > 0 ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((s, i) => (
            <motion.div key={s.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
              <SightingCard sighting={s} />
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center py-20 text-muted-foreground">
          <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-4">
            <Search className="w-7 h-7 text-primary/50" />
          </div>
          <p className="font-medium">No se encontraron avistamientos</p>
          <p className="text-sm mt-1">Sé el primero en reportar un avistamiento</p>
        </div>
      )}
      </PullToRefresh>

      <AjoloteRegistroForm open={showForm} onOpenChange={setShowForm} />
    </div>
  );
}