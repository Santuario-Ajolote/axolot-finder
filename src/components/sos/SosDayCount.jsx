import React, { useEffect, useState } from 'react';

const localDate = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'America/Mexico_City', year: 'numeric', month: '2-digit', day: '2-digit'
});
const dayMs = 86400000;
function elapsedDays(now = new Date()) {
  const parts = Object.fromEntries(localDate.formatToParts(now).map(p => [p.type, p.value]));
  return Math.max(0, (Date.UTC(parts.year, Number(parts.month) - 1, parts.day) - Date.UTC(2026, 8, 3)) / dayMs);
}

export default function SosDayCount({ lang, prominent = false }) {
  const es = lang === 'es';
  const [days, setDays] = useState(() => elapsedDays());
  useEffect(() => {
    const update = () => setDays(elapsedDays());
    const timer = window.setInterval(update, 1000);
    document.addEventListener('visibilitychange', update);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener('visibilitychange', update);
    };
  }, []);
  return (
    <div className="rounded-md border-2 border-yellow-400 bg-black px-2 py-2 text-center sm:px-4 sm:py-3">
      <p className="font-heading font-black leading-none text-yellow-300">
        <span className={prominent ? "text-[clamp(2.75rem,7vw,6.5rem)] tabular-nums" : "text-4xl tabular-nums sm:text-6xl"}>{days}</span>{' '}
        <span className="text-base sm:text-2xl">{es ? 'días' : 'days'}</span>
      </p>
      <p className={prominent ? "mt-2 text-sm font-bold leading-tight sm:text-xl" : "mt-1 text-xs font-bold leading-tight sm:text-base"}>{es ? 'desde el llamado urgente de CIMA' : 'since CIMA’s urgent appeal'}</p>
      <p className="mt-1 text-xs text-yellow-100">{es ? '3 sep 2026' : 'Sep 3, 2026'}</p>
    </div>
  );
}
