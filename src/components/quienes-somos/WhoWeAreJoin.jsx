import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from "@/components/ui/button";
import { Heart, Sprout, ArrowRight } from 'lucide-react';
import { IMAGES, CONTENT } from '@/lib/quienesSomosContent';
import { useLang } from '@/lib/LanguageContext';

export default function WhoWeAreJoin() {
  const { lang } = useLang();
  const c = CONTENT[lang] || CONTENT.es;

  return (
    <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <h2 className="font-heading text-2xl sm:text-4xl font-bold mb-4">{c.joinTitle}</h2>
          <p className="text-base text-muted-foreground leading-relaxed mb-3 max-w-2xl mx-auto">{c.joinIntro}</p>
          <p className="text-sm text-muted-foreground leading-relaxed mb-8 max-w-2xl mx-auto">{c.joinDesc}</p>
        </motion.div>

        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.1 }}
          className="flex flex-wrap justify-center gap-2 mb-10">
          {c.joinActions.map((a, i) => (
            <span key={i} className="px-3 py-1.5 rounded-full bg-primary/5 text-xs font-medium text-primary border border-primary/20">
              {a}
            </span>
          ))}
        </motion.div>

        {/* CTA Buttons */}
        <motion.div initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link to="/voluntariado">
            <Button size="lg" variant="outline" className="gap-2 rounded-xl border-emerald-500 text-emerald-700 hover:bg-emerald-50 w-full sm:w-auto">
              <Sprout className="w-5 h-5" /> {c.cta.volunteer}
            </Button>
          </Link>
          <a href="https://www.santuarioajolote.com/donaci%C3%B3n" target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto">
            <Button size="lg" className="gap-2 rounded-xl bg-destructive hover:bg-destructive/90 text-white w-full sm:w-auto">
              <Heart className="w-5 h-5" /> {c.cta.donate}
            </Button>
          </a>
        </motion.div>
      </div>
    </section>
  );
}