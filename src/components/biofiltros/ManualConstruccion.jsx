import React from 'react';
import { motion } from 'framer-motion';
import { Download, Wrench } from 'lucide-react';
import { useLang } from '@/lib/LanguageContext';
import { MANUAL_PASOS } from '@/lib/biofiltrosContent';

const MANUAL_IMG = "https://media.base44.com/images/public/6a0001949163ade945a0c48b/020feee1e_algunosmaterialesfiltrantes.JPG";

export default function ManualConstruccion() {
  const { lang } = useLang();
  const lng = lang === 'en' ? 'en' : 'es';

  const handleDownloadPDF = () => {
    import('jspdf').then(({ jsPDF }) => {
      const doc = new jsPDF();
      let y = 20;

      doc.setFontSize(18);
      doc.setTextColor(15, 76, 92);
      doc.text(lng === 'en' ? 'Biofilter Construction Manual' : 'Manual de Construcción del Biofiltro', 105, y, { align: 'center' });
      y += 8;
      doc.setFontSize(11);
      doc.setTextColor(80, 80, 80);
      doc.text(lng === 'en' ? 'Red de Biofiltros para Xochimilco' : 'Red de Biofiltros para Xochimilco', 105, y, { align: 'center' });
      y += 8;
      doc.text(lng === 'en' ? 'San Gregorio Atlapulco · Santuario Ajolote · CIMA A.C.' : 'San Gregorio Atlapulco · Santuario Ajolote · CIMA A.C.', 105, y, { align: 'center' });
      y += 12;

      doc.setDrawColor(15, 76, 92);
      doc.line(20, y, 190, y);
      y += 10;

      MANUAL_PASOS.forEach((paso) => {
        if (y > 250) { doc.addPage(); y = 20; }
        doc.setFontSize(13);
        doc.setTextColor(15, 76, 92);
        doc.text(`${paso.num}. ${lng === 'en' ? paso.titulo_en : paso.titulo_es}`, 20, y);
        y += 7;
        doc.setFontSize(10);
        doc.setTextColor(50, 50, 50);
        const lines = doc.splitTextToSize(lng === 'en' ? paso.desc_en : paso.desc_es, 170);
        doc.text(lines, 20, y);
        y += lines.length * 5 + 4;
        doc.setFontSize(8);
        doc.setTextColor(120, 120, 120);
        doc.text(lng === 'en' ? paso.caption_en : paso.caption_es, 20, y);
        y += 10;
      });

      if (y > 240) { doc.addPage(); y = 20; }
      doc.setDrawColor(15, 76, 92);
      doc.line(20, y, 190, y);
      y += 8;
      doc.setFontSize(10);
      doc.setTextColor(80, 80, 80);
      doc.text(lng === 'en'
        ? 'This manual is an educational guide. Each biofilter must be adapted to local water and hydraulic conditions.'
        : 'Este manual es una guía educativa. Cada biofiltro debe adaptarse a las condiciones locales del agua e hidráulicas.', 20, y, { maxWidth: 170 });

      doc.save(lng === 'en' ? 'biofilter-manual-xochimilco.pdf' : 'manual-biofiltros-xochimilco.pdf');
    });
  };

  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-2xl border-2 border-cyan-100 overflow-hidden bg-card shadow-sm"
        >
          <div className="grid sm:grid-cols-2 items-center">
            <div className="bg-slate-50">
              <img src={MANUAL_IMG} alt="Manual de construcción" className="w-full h-48 sm:h-full object-cover" />
            </div>
            <div className="p-6">
              <div className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-cyan-100 mb-3">
                <Wrench className="w-5 h-5 text-cyan-600" />
              </div>
              <h2 className="font-heading text-xl sm:text-2xl font-bold text-foreground mb-2">
                {lng === 'en' ? 'Construction Manual' : 'Manual de Construcción'}
              </h2>
              <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                {lng === 'en'
                  ? 'Step-by-step guide for building a biofilter module with locally available materials.'
                  : 'Guía paso a paso para construir un módulo de biofiltro con materiales disponibles localmente.'}
              </p>
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                onClick={handleDownloadPDF}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white font-bold text-sm shadow-lg transition-colors"
              >
                <Download className="w-4 h-4" />
                {lng === 'en' ? 'Download PDF' : 'Descargar PDF'}
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}