import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { useLang } from '@/lib/LanguageContext';
import { t } from '@/lib/i18n';

// The final calendar day ends at midnight in Mexico City.
const extinctionDate = new Date('2027-02-05T00:00:00-06:00');
function getTimeRemaining(extinctionDate) {
  const diff = extinctionDate - new Date();
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  return {
    days:    Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours:   Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
    minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
    seconds: Math.floor((diff % (1000 * 60)) / 1000),
  };
}

function getCollapseProgress(extinctionDate) {
  const start = new Date('2026-11-24T00:00:00-06:00').getTime();
  const end   = extinctionDate.getTime();
  return Math.min(100, Math.max(0, ((Date.now() - start) / (end - start)) * 100));
}



function TimeUnit({ value, label }) {
  return (
    <div className="min-w-0 rounded-lg border-2 border-yellow-300 bg-[#bc1828] py-2 text-center">
      <span className="block font-mono text-2xl font-bold tabular-nums text-white sm:text-4xl">{String(value).padStart(2, '0')}</span>
      <span className="text-[10px] uppercase tracking-wider text-rose-100">{label}</span>
    </div>
  );
}

export default function HomeExtinctionClock() {
  const { lang } = useLang();

  const { data: rawSightings = [] } = useQuery({
    queryKey: ['extinction-sightings-home'],
    queryFn: () => base44.entities.Sighting.list('-date_observed', 200),
  });

  const wildVerified = rawSightings.filter(
    s => s.record_type === 'avistamiento_silvestre' &&
         s.status === 'verified' &&
         s.species === 'ambystoma_mexicanum'
  ).length;



  const [time, setTime]         = useState(getTimeRemaining(extinctionDate));
  const [collapse, setCollapse] = useState(getCollapseProgress(extinctionDate));

  useEffect(() => {
    const id = setInterval(() => {
      setTime(getTimeRemaining(extinctionDate));
      setCollapse(getCollapseProgress(extinctionDate));
    }, 1000);
    return () => clearInterval(id);
  }, []);

  const total = rawSightings.length;

  return (
    <div className="min-w-0 text-white lg:border-l lg:border-white/25 lg:pl-8">

      <div className="flex items-center gap-2 py-2">
        <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-red-400" />
        <span className="text-lg font-bold uppercase tracking-wide text-rose-50 sm:text-xl">
          {t(lang, 'clock_live')}
        </span>
      </div>

      {/* Body */}
      <div className="flex flex-col items-center py-2 gap-4">

        {/* Title */}
        <div className="text-center">
          <p className="text-[10px] font-bold uppercase tracking-widest text-rose-100">
            {t(lang, 'clock_species')}
          </p>
          <h2 className="mt-2 font-heading text-3xl font-extrabold leading-tight tracking-tight text-[#fff044] drop-shadow-[0_0_8px_rgba(255,228,44,0.32)] sm:text-4xl">
            {t(lang, 'clock_title')}
          </h2>
          <p className="text-[10px] text-amber-200 font-bold mt-1 uppercase tracking-wider">
            {lang === 'es' ? 'Cuenta regresiva simbólica' : 'Symbolic countdown'}
          </p>
        </div>

        {/* Countdown */}
        <div className="grid grid-cols-4 gap-2 w-full">
          <TimeUnit value={time.days}    label={t(lang, 'clock_days')} />
          <TimeUnit value={time.hours}   label={t(lang, 'clock_hours')} />
          <TimeUnit value={time.minutes} label={t(lang, 'clock_min')} />
          <TimeUnit value={time.seconds} label={t(lang, 'clock_sec')} />
        </div>

        {/* Progress bar */}
        <div className="w-full space-y-1.5">
          <div className="flex justify-between items-center">
            <span className="text-[10px] font-bold uppercase tracking-wider text-rose-100">
              {lang === 'es' ? 'Periodo transcurrido' : 'Time elapsed'}
            </span>
            <span className="text-[10px] font-black font-mono text-amber-200">
              {collapse.toFixed(1)}%
            </span>
          </div>
          <div className="relative h-3 bg-[#702329] rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${collapse}%` }}
              transition={{ duration: 2, ease: 'easeOut' }}
              className="absolute inset-y-0 left-0 bg-gradient-to-r from-rose-200 via-red-400 to-amber-300 rounded-full"
            />
          </div>
          <div className="flex justify-between text-[9px] text-rose-100">
            <span>{lang === 'es' ? '24 nov 2026' : 'Nov 24, 2026'}</span>
            <span>{lang === 'es' ? '4 feb 2027 · último día' : 'Feb 4, 2027 · final day'}</span>
          </div>
        </div>

        <p className="text-center text-sm leading-snug text-rose-100">
          {lang === 'es' ? 'CIMA ajustó el reloj a 72 días tras registrar oxígeno disuelto en cero en siete estaciones de Atenco. Es un llamado a proteger la zona núcleo.' : 'CIMA reset the clock to 72 days after recording zero dissolved oxygen at seven Atenco stations. This is a call to protect the core conservation zone.'}{' '}
          <Link to="/sos-atenco" className="font-bold text-amber-200 underline">SOS Atenco</Link>
        </p>

        {/* Live note */}
        <div className="flex flex-col items-center gap-1.5">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-[10px] text-rose-100">
              {total} {t(lang, 'clock_records')}
            </span>
          </div>
          {wildVerified > 0 && (
            <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200">
              <span className="text-emerald-600 text-[10px]">🦎</span>
              <span className="text-[10px] font-semibold text-emerald-700">
                {t(lang, 'clock_bonus').replace('{n}', wildVerified)}
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}