import React, { useState } from 'react';
import { Search, X, SlidersHorizontal, ChevronDown, ChevronUp } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const DATA_TYPES = [
  { key: 'all',         label: 'Todo',           emoji: '🗺️', bg: 'bg-slate-700',   active: 'bg-slate-800 ring-2 ring-slate-400' },
  { key: 'sighting',    label: 'Avistamientos',  emoji: '🦎', bg: 'bg-emerald-600', active: 'bg-emerald-700 ring-2 ring-emerald-300' },
  { key: 'report',      label: 'Reportes',       emoji: '⚠️', bg: 'bg-orange-500',  active: 'bg-orange-600 ring-2 ring-orange-300' },
  { key: 'actor',       label: 'Actores',        emoji: '👥', bg: 'bg-blue-600',    active: 'bg-blue-700 ring-2 ring-blue-300' },
  { key: 'alcantarilla',label: 'Alcantarillas',  emoji: '🚧', bg: 'bg-red-700',     active: 'bg-red-800 ring-2 ring-red-300' },
  { key: 'activity',    label: 'Actividades',    emoji: '🌿', bg: 'bg-teal-600',    active: 'bg-teal-700 ring-2 ring-teal-300' },
  { key: 'news',        label: 'Noticias',       emoji: '📰', bg: 'bg-blue-600',    active: 'bg-blue-700 ring-2 ring-blue-300' },
];

const STATUS_TYPES = [
  { key: 'all',      label: 'Todos',       emoji: '✓',  color: 'bg-slate-100 text-slate-700 border-slate-300',   activeColor: 'bg-slate-700 text-white border-slate-700' },
  { key: 'verified', label: 'Verificados', emoji: '✅', color: 'bg-green-50 text-green-700 border-green-300',    activeColor: 'bg-green-600 text-white border-green-600' },
  { key: 'pending',  label: 'Pendientes',  emoji: '⏳', color: 'bg-yellow-50 text-yellow-700 border-yellow-300', activeColor: 'bg-yellow-500 text-white border-yellow-500' },
  { key: 'approved', label: 'Aprobados',   emoji: '👍', color: 'bg-blue-50 text-blue-700 border-blue-300',       activeColor: 'bg-blue-600 text-white border-blue-600' },
];

export default function MapSearchBar({
  searchQuery,
  onSearchChange,
  filterTypes,
  onFilterChange,
  categories,
  placeholder = "Buscar en el mapa..."
}) {
  const [showFilters, setShowFilters] = useState(false);

  const activeDataType = DATA_TYPES.find(d => d.key === filterTypes.dataType) || DATA_TYPES[0];
  const hasActiveFilters =
    filterTypes.dataType !== 'all' ||
    filterTypes.category !== 'all' ||
    filterTypes.status !== 'all';

  return (
    <div className="space-y-3">

      {/* Buscador principal */}
      <div className="relative flex items-center gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder={placeholder}
            value={searchQuery}
            onChange={e => onSearchChange(e.target.value)}
            className="w-full h-11 pl-10 pr-10 rounded-xl border-2 border-slate-200 bg-white text-sm font-medium shadow-sm placeholder:text-slate-400 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
          />
          {searchQuery && (
            <button
              onClick={() => onSearchChange('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-slate-200 hover:bg-slate-300 flex items-center justify-center transition-colors"
            >
              <X className="w-3 h-3 text-slate-600" />
            </button>
          )}
        </div>

        {/* Botón filtros */}
        <button
          onClick={() => setShowFilters(!showFilters)}
          className={`relative h-11 px-4 rounded-xl border-2 flex items-center gap-2 font-semibold text-sm transition-all whitespace-nowrap ${
            showFilters || hasActiveFilters
              ? 'bg-primary text-primary-foreground border-primary shadow-md'
              : 'bg-white border-slate-200 text-slate-600 hover:border-primary/50 hover:bg-primary/5'
          }`}
        >
          <SlidersHorizontal className="w-4 h-4" />
          <span className="hidden sm:inline">Filtros</span>
          {hasActiveFilters && (
            <span className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-orange-500 text-white text-[9px] font-bold flex items-center justify-center">
              !
            </span>
          )}
          {showFilters ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
        </button>
      </div>

      {/* Chips rápidos de tipo de dato — siempre visibles */}
      <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
        {DATA_TYPES.map(dt => (
          <button
            key={dt.key}
            onClick={() => onFilterChange({ ...filterTypes, dataType: dt.key })}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold text-white whitespace-nowrap transition-all shadow-sm flex-shrink-0 ${
              filterTypes.dataType === dt.key
                ? `${dt.bg} scale-105 shadow-md`
                : 'bg-slate-300 text-slate-700 hover:bg-slate-400'
            }`}
          >
            <span>{dt.emoji}</span>
            <span>{dt.label}</span>
          </button>
        ))}
      </div>

      {/* Panel expandible de filtros avanzados */}
      <AnimatePresence>
        {showFilters && (
          <motion.div
            initial={{ opacity: 0, y: -8, height: 0 }}
            animate={{ opacity: 1, y: 0, height: 'auto' }}
            exit={{ opacity: 0, y: -8, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="rounded-2xl border-2 border-slate-200 bg-gradient-to-br from-slate-50 to-white shadow-lg p-4 space-y-4">

              {/* Categorías de reportes */}
              {categories && (
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-widest text-slate-500 mb-2.5 flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-orange-400" />
                    Categoría de incidencia
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={() => onFilterChange({ ...filterTypes, category: 'all' })}
                      className={`px-3 py-1.5 rounded-full text-xs font-bold border-2 transition-all ${
                        filterTypes.category === 'all'
                          ? 'bg-slate-700 text-white border-slate-700 shadow-sm'
                          : 'bg-white text-slate-600 border-slate-200 hover:border-slate-400'
                      }`}
                    >
                      🗂️ Todas
                    </button>
                    {categories.map(cat => (
                      <button
                        key={cat.value}
                        onClick={() => onFilterChange({ ...filterTypes, category: cat.value })}
                        className={`px-3 py-1.5 rounded-full text-xs font-bold border-2 transition-all flex items-center gap-1.5 ${
                          filterTypes.category === cat.value
                            ? 'bg-orange-500 text-white border-orange-500 shadow-sm scale-105'
                            : 'bg-white text-slate-600 border-slate-200 hover:border-orange-300 hover:bg-orange-50'
                        }`}
                      >
                        <span>{cat.emoji}</span>
                        <span className="hidden sm:inline">{cat.label}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Estado */}
              <div>
                <p className="text-[11px] font-bold uppercase tracking-widest text-slate-500 mb-2.5 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-blue-400" />
                  Estado del registro
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {STATUS_TYPES.map(s => (
                    <button
                      key={s.key}
                      onClick={() => onFilterChange({ ...filterTypes, status: s.key })}
                      className={`py-2.5 px-3 rounded-xl text-xs font-bold border-2 transition-all flex items-center justify-center gap-1.5 ${
                        filterTypes.status === s.key ? s.activeColor + ' shadow-sm' : s.color + ' hover:shadow-sm'
                      }`}
                    >
                      <span>{s.emoji}</span>
                      <span>{s.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Limpiar filtros */}
              {hasActiveFilters && (
                <button
                  onClick={() => onFilterChange({ dataType: 'all', category: 'all', status: 'all' })}
                  className="w-full py-2 rounded-xl text-xs font-bold text-red-600 border-2 border-red-200 bg-red-50 hover:bg-red-100 transition-colors flex items-center justify-center gap-2"
                >
                  <X className="w-3.5 h-3.5" /> Limpiar todos los filtros
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}