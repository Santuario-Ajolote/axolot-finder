import React, { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useLang } from '@/lib/LanguageContext';

const VIDEO_URL = 'https://media.base44.com/videos/public/6a0001949163ade945a0c48b/80ac76ea2_Paisajes1.mp4';

export default function TurismoVideo() {
  const { lang } = useLang();
  const videoRef = useRef(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = 2;
      videoRef.current.play().catch(() => {});
    }
  }, []);

  return (
    <section className="py-14 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-emerald-50/50 to-amber-50">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-8"
        >
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-foreground mb-2">
            {lang === 'es' ? 'Xochimilco en movimiento' : 'Xochimilco in motion'}
          </h2>
          <p className="text-sm text-muted-foreground max-w-xl mx-auto">
            {lang === 'es'
              ? 'Sumérgete en los paisajes de los canales, chinampas y atardeceres del último humedal vivo de la Ciudad de México.'
              : 'Immerse yourself in the landscapes of the canals, chinampas and sunsets of the last living wetland of Mexico City.'}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-amber-300"
        >
          <video
            ref={videoRef}
            src={VIDEO_URL}
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-auto object-cover"
          />
        </motion.div>
      </div>
    </section>
  );
}