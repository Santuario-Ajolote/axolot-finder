import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

/**
 * Genera un PDF de un elemento del DOM usando html2canvas + jsPDF.
 * Captura el contenido real renderizado, incluyendo gráficas y tablas.
 */
export async function downloadElementAsPDF(elementId, filename = 'informe.pdf') {
  const element = document.getElementById(elementId);
  if (!element) {
    console.error('Element not found:', elementId);
    return;
  }

  // Forzar visibilidad de todos los elementos animados (framer-motion)
  const motionEls = element.querySelectorAll('[style*="opacity"], [style*="transform"]');
  const originalStyles = [];
  motionEls.forEach(el => {
    originalStyles.push({ el, opacity: el.style.opacity, transform: el.style.transform });
    el.style.opacity = '1';
    el.style.transform = 'none';
  });

  // Esperar un frame para que los cambios se apliquen
  await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));

  try {
    const canvas = await html2canvas(element, {
      scale: 2,
      useCORS: true,
      allowTaint: true,
      backgroundColor: '#ffffff',
      logging: false,
      windowWidth: element.scrollWidth,
      windowHeight: element.scrollHeight,
    });

    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF('p', 'mm', 'a4');
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = pdf.internal.pageSize.getHeight();
    const imgWidth = pdfWidth;
    const imgHeight = (canvas.height * imgWidth) / canvas.width;

    let heightLeft = imgHeight;
    let position = 0;

    // Primera página
    pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
    heightLeft -= pdfHeight;

    // Páginas adicionales
    while (heightLeft > 0) {
      position = heightLeft - imgHeight;
      pdf.addPage();
      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
      heightLeft -= pdfHeight;
    }

    pdf.save(filename);
  } catch (err) {
    console.error('PDF generation error:', err);
    // Fallback a window.print
    window.print();
  } finally {
    // Restaurar estilos
    originalStyles.forEach(({ el, opacity, transform }) => {
      el.style.opacity = opacity;
      el.style.transform = transform;
    });
  }
}