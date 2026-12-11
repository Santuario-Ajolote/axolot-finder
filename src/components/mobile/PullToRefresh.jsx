import React, { useRef, useState } from 'react';
import { ArrowDown, Loader2 } from 'lucide-react';

const THRESHOLD = 70;

// Gesto de "jalar para actualizar" para las vistas de feed / avistamientos
export default function PullToRefresh({ onRefresh, children }) {
  const startY = useRef(0);
  const pulling = useRef(false);
  const [pull, setPull] = useState(0);
  const [refreshing, setRefreshing] = useState(false);

  const handleTouchStart = (e) => {
    if (refreshing || window.scrollY > 0) return;
    startY.current = e.touches[0].clientY;
    pulling.current = true;
  };

  const handleTouchMove = (e) => {
    if (!pulling.current) return;
    if (window.scrollY > 0) {
      pulling.current = false;
      setPull(0);
      return;
    }
    const delta = e.touches[0].clientY - startY.current;
    setPull(delta > 0 ? Math.min(delta * 0.5, THRESHOLD + 20) : 0);
  };

  const handleTouchEnd = async () => {
    if (!pulling.current) return;
    pulling.current = false;
    if (pull < THRESHOLD) {
      setPull(0);
      return;
    }
    setRefreshing(true);
    setPull(THRESHOLD);
    try {
      await onRefresh();
    } finally {
      setRefreshing(false);
      setPull(0);
    }
  };

  return (
    <div onTouchStart={handleTouchStart} onTouchMove={handleTouchMove} onTouchEnd={handleTouchEnd}>
      <div
        className="flex items-center justify-center overflow-hidden transition-all duration-200"
        style={{ height: pull }}
      >
        {refreshing ? (
          <Loader2 className="w-5 h-5 animate-spin text-primary" />
        ) : (
          <ArrowDown
            className="w-5 h-5 text-muted-foreground transition-transform"
            style={{ transform: pull >= THRESHOLD ? 'rotate(180deg)' : 'none' }}
          />
        )}
      </div>
      {children}
    </div>
  );
}