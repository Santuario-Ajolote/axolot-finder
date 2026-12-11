import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { FileDown, Loader2 } from 'lucide-react';
import jsPDF from 'jspdf';

const originLabels = {
  wild_xochimilco: 'Xochimilco (silvestre)', wild_chalco: 'Chalco (silvestre)',
  captive_mexico: 'Cautiverio (México)', captive_international: 'Cautiverio (Internacional)',
  laboratory: 'Laboratorio', unknown: 'Desconocido'
};
const morphLabels = {
  wild_type: 'Silvestre', leucistic: 'Leucístico', albino: 'Albino',
  melanoid: 'Melanoide', golden: 'Dorado', copper: 'Cobre', chimera: 'Quimera', other: 'Otro'
};
const healthLabels = {
  healthy: 'Saludable', breeding: 'En reproducción',
  quarantine: 'Cuarentena', treatment: 'En tratamiento', deceased: 'Fallecido'
};
const sexLabels = { male: 'Macho', female: 'Hembra', unknown: 'Desconocido' };

async function loadImageAsBase64(url) {
  try {
    const res = await fetch(url);
    const blob = await res.blob();
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result);
      reader.onerror = () => resolve(null);
      reader.readAsDataURL(blob);
    });
  } catch {
    return null;
  }
}

export default function DownloadPDFButton({ record, mediaItems = [], projects = [] }) {
  const [loading, setLoading] = useState(false);

  const generate = async () => {
    setLoading(true);
    const doc = new jsPDF({ unit: 'mm', format: 'a4' });
    const W = doc.internal.pageSize.getWidth();
    const pageH = doc.internal.pageSize.getHeight();
    let y = 0;

    const checkPage = (needed = 20) => {
      if (y + needed > pageH - 15) {
        doc.addPage();
        y = 20;
      }
    };

    // ── Header bar ──
    doc.setFillColor(23, 78, 60); // primary green
    doc.rect(0, 0, W, 22, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(13);
    doc.text('AXOLOTFINDER — Ficha de Espécimen', 14, 14);
    doc.setFontSize(8);
    doc.setFont('helvetica', 'normal');
    doc.text('Conectamos ADN. Salvamos Especies.', W - 14, 14, { align: 'right' });
    y = 30;

    // ── Specimen name & ID ──
    doc.setTextColor(23, 78, 60);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(20);
    doc.text(record.name || 'Sin nombre', 14, y);
    y += 7;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(100, 100, 100);
    doc.text(`ID: ${record.specimen_id || '—'}  ·  Generado: ${new Date().toLocaleDateString('es-MX')}`, 14, y);
    y += 10;

    // ── Main photo ──
    const photoUrl = record.photo_url || (mediaItems[0]?.url);
    if (photoUrl) {
      const imgData = await loadImageAsBase64(photoUrl);
      if (imgData) {
        try {
          doc.addImage(imgData, 'JPEG', 14, y, W - 28, 65, '', 'MEDIUM');
          y += 68;
        } catch {}
      }
    }

    // ── Section helper ──
    const sectionTitle = (title) => {
      checkPage(14);
      doc.setFillColor(240, 247, 244);
      doc.rect(14, y - 1, W - 28, 8, 'F');
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(10);
      doc.setTextColor(23, 78, 60);
      doc.text(title, 16, y + 4.5);
      y += 11;
      doc.setTextColor(50, 50, 50);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9);
    };

    const row = (label, value) => {
      checkPage(7);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8.5);
      doc.setTextColor(80, 80, 80);
      doc.text(label + ':', 16, y);
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(30, 30, 30);
      doc.text(String(value || '—'), 60, y);
      y += 6.5;
    };

    // ── Ficha básica ──
    sectionTitle('Datos del Espécimen');
    row('Nombre', record.name);
    row('ID', record.specimen_id);
    row('Especie', 'Ambystoma mexicanum');
    row('Origen', originLabels[record.origin] || record.origin);
    row('Morfo de color', morphLabels[record.color_morph] || record.color_morph);
    row('Sexo', sexLabels[record.sex] || record.sex);
    row('Edad', record.age_months ? `${record.age_months} meses` : '—');
    row('Estado de salud', healthLabels[record.health_status] || record.health_status);
    row('Instalación', record.location_facility);
    y += 3;

    // ── Diversidad genética ──
    if (record.genetic_diversity_score != null) {
      sectionTitle('Índice de Diversidad Genética');
      checkPage(20);
      const score = record.genetic_diversity_score;
      doc.setFontSize(9);
      doc.text(`Puntuación: ${score}%`, 16, y);
      y += 5;
      // progress bar
      doc.setFillColor(220, 235, 228);
      doc.roundedRect(16, y, W - 32, 5, 2, 2, 'F');
      const barW = Math.round(((W - 32) * score) / 100);
      doc.setFillColor(23, 78, 60);
      doc.roundedRect(16, y, barW, 5, 2, 2, 'F');
      y += 9;
      const msg = score >= 80 ? 'Alta diversidad genética — contribución prioritaria al programa reproductivo'
        : score >= 55 ? 'Diversidad moderada — monitoreo continuo recomendado'
        : 'Baja diversidad — requiere estrategia de enriquecimiento genético';
      doc.setFontSize(8);
      doc.setTextColor(100, 100, 100);
      const lines = doc.splitTextToSize(msg, W - 32);
      doc.text(lines, 16, y);
      y += lines.length * 5 + 3;
      doc.setTextColor(50, 50, 50);
    }

    // ── Linaje ──
    if (record.lineage) {
      sectionTitle('Linaje Genético');
      const lineageLines = doc.splitTextToSize(record.lineage, W - 32);
      checkPage(lineageLines.length * 5 + 5);
      doc.text(lineageLines, 16, y);
      y += lineageLines.length * 5 + 3;
    }

    // ── Notas ──
    if (record.notes) {
      sectionTitle('Notas del Investigador');
      const noteLines = doc.splitTextToSize(record.notes, W - 32);
      checkPage(noteLines.length * 5 + 5);
      doc.text(noteLines, 16, y);
      y += noteLines.length * 5 + 3;
    }

    // ── Localización ──
    sectionTitle('Localización');
    row('Instalación / Facilidad', record.location_facility);
    if (record.parent_specimen_ids?.length > 0) {
      row('IDs de Progenitores', record.parent_specimen_ids.join(', '));
    }
    y += 3;

    // ── Proyectos asociados ──
    if (projects.length > 0) {
      sectionTitle('Proyectos de Conservación Asociados');
      projects.forEach(p => {
        checkPage(22);
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(9);
        doc.text(`• ${p.name}`, 16, y);
        y += 5;
        if (p.region) {
          doc.setFont('helvetica', 'normal');
          doc.setFontSize(8);
          doc.setTextColor(100, 100, 100);
          doc.text(`Región: ${p.region}  ·  Estado: ${p.status || '—'}`, 20, y);
          y += 4.5;
          doc.setTextColor(50, 50, 50);
        }
        if (p.description) {
          const pLines = doc.splitTextToSize(p.description, W - 36);
          doc.setFontSize(8);
          doc.text(pLines, 20, y);
          y += pLines.length * 4.5 + 2;
        }
        y += 2;
      });
    }

    // ── Galería de fotos ──
    const galleryItems = mediaItems.filter(m => m.url && m.media_type === 'photo');
    if (galleryItems.length > 0) {
      sectionTitle('Galería Fotográfica');
      for (let i = 0; i < galleryItems.length; i += 2) {
        checkPage(70);
        const pair = galleryItems.slice(i, i + 2);
        for (let j = 0; j < pair.length; j++) {
          const imgData = await loadImageAsBase64(pair[j].url);
          if (imgData) {
            try {
              const xPos = 14 + j * ((W - 28) / 2 + 2);
              doc.addImage(imgData, 'JPEG', xPos, y, (W - 30) / 2, 50, '', 'MEDIUM');
              if (pair[j].caption) {
                doc.setFontSize(7);
                doc.setTextColor(100, 100, 100);
                doc.text(pair[j].caption.slice(0, 40), xPos, y + 52);
              }
            } catch {}
          }
        }
        y += 58;
      }
    }

    // ── Footer on each page ──
    const totalPages = doc.getNumberOfPages();
    for (let i = 1; i <= totalPages; i++) {
      doc.setPage(i);
      doc.setFillColor(240, 247, 244);
      doc.rect(0, pageH - 10, W, 10, 'F');
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7);
      doc.setTextColor(100, 100, 100);
      doc.text('AxolotFinder · Plataforma Global de Conservación Genética del Ajolote Mexicano', 14, pageH - 3.5);
      doc.text(`Pág. ${i} / ${totalPages}`, W - 14, pageH - 3.5, { align: 'right' });
    }

    doc.save(`AxolotFinder_${record.specimen_id || record.name}_${Date.now()}.pdf`);
    setLoading(false);
  };

  return (
    <Button
      onClick={generate}
      disabled={loading}
      variant="outline"
      size="sm"
      className="gap-2 rounded-xl border-primary/30 text-primary hover:bg-primary/5"
    >
      {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <FileDown className="w-4 h-4" />}
      {loading ? 'Generando PDF...' : 'Descargar PDF'}
    </Button>
  );
}