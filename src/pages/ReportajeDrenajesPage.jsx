import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import ReportajeDrenajes from '@/components/reportajes/ReportajeDrenajes';
import PageMeta from '@/components/SEO/PageMeta';
import { getPageSeo } from '@/lib/seoConfig';

export default function ReportajeDrenajesPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <PageMeta {...getPageSeo('reportajeDrenajes', 'es')} />
      {/* Header navegación */}
      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <Link to="/">
          <Button variant="outline" size="sm" className="gap-2 rounded-xl">
            <ArrowLeft className="w-4 h-4" /> Inicio
          </Button>
        </Link>
        <a
          href="https://media.base44.com/files/public/6a0001949163ade945a0c48b/1fa884f9f_AnlisisregionaldeldrenajeydescargasenelsistemaXochimilco.pdf"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Button size="sm" className="gap-2 rounded-xl bg-red-700 hover:bg-red-800 text-white">
            <Download className="w-4 h-4" /> Descargar PDF completo
          </Button>
        </a>
      </div>

      <ReportajeDrenajes compact={false} />
    </div>
  );
}