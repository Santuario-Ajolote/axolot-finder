import React from 'react';
import { motion } from 'framer-motion';
import { Globe2, AlertTriangle, Download, FileText, Ship, Waves, Scale, Clock, CheckCircle2, XCircle, MapPin, ExternalLink } from 'lucide-react';
import PageMeta from '@/components/SEO/PageMeta';
import { getPageSeo } from '@/lib/seoConfig';

const FILES = {
  es: 'https://media.base44.com/files/public/6a0001949163ade945a0c48b/c34f6f4db_CARTARAMSARENESPAOL1.pdf',
  fr: 'https://media.base44.com/files/public/6a0001949163ade945a0c48b/a76bf3872_CARTARAMSARENfrances.pdf',
  en: 'https://media.base44.com/files/public/6a0001949163ade945a0c48b/5d624567a_Ramasarxochimilcoenglish.pdf',
};

const COMPENDIO = 'https://media.base44.com/files/public/6a0001949163ade945a0c48b/b7132dcd3_CompendioInternacionalAjoloteCientifico.pdf';
const PLAN_MANEJO = 'https://bf827fdf-7af1-4af7-87e9-230750b0010a.usrfiles.com/ugd/bf827f_eb86265e4d064d13bfe3c1a855c873b8.pdf';

const EVIDENCIA = [
  { url: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/9d6992b8e_arcatierra2.JPG', label: 'Motor de gasolina en canal protegido' },
  { url: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/90bb4c76f_arcatierra2.JPG', label: 'Lancha motorizada, ANP Xochimilco' },
  { url: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/c3570bdd7_arcatierrarecorriddemotor.JPG', label: 'Recorrido con motor en el canal' },
];

const BRUGADA = [
  { url: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/3dc4d1d73_clarabrugada1.JPG', label: 'Alcaldes de Morena liberan ajolotes en Xochimilco' },
  { url: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/62f6c9bab_ajolotesmueriendo.JPG', label: 'Ajolotes expuestos sobre el pasto' },
  { url: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/f63d04e03_ajolotonbrugada.JPG', label: 'Polémica por el "Ajolotón"' },
];

const MEME = 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/18fdb6607_698737884_122207803322358207_1944214033501095826_n.jpg';

const MOTIVOS = [
  { icon: Waves, title: 'Colapso del hábitat del ajolote', desc: 'Reducción poblacional del 99.4%. La Espejea, en San Gregorio Atlapulco, es el último refugio con avistamientos confirmados (2025 y 2026).', img: BRUGADA[1].url },
  { icon: AlertTriangle, title: 'Contaminación permanente', desc: 'Más de 17,000 drenajes descargan directamente a los canales. Metales pesados, hidrocarburos y aguas negras degradan el humedal.', img: MEME },
  { icon: Ship, title: 'Motores de gasolina y turismo descontrolado', desc: 'Cerca de 100 embarcaciones con motor circulando en Cuemanco y todo el humedal, operando desde las 5:00 hrs. Embarcaderos y operadores turísticos sin autorización.', img: EVIDENCIA[0].url },
  { icon: Scale, title: 'Falla de gobernanza ambiental', desc: 'Denuncias ante PROFEPA (folio 0917889), SEDEMA y la Alcaldía Xochimilco sin respuesta efectiva. Cambios de uso de suelo en chinampas y eventos masivos no autorizados.', img: BRUGADA[2].url },
];

const TIKTOK_ENTREGA = 'https://www.tiktok.com/@santuarioajolote/video/7679130941507276053';

const DOCS = [
  { key: 'es', label: 'Español', flag: '🇲🇽', desc: 'Carta completa + anexo científico' },
  { key: 'en', label: 'English', flag: '🇬🇧', desc: 'Full letter + scientific annex' },
  { key: 'fr', label: 'Français', flag: '🇫🇷', desc: 'Lettre complète + annexe scientifique' },
];

export default function CartaRamsar() {
  const seo = getPageSeo('cartaRamsar', 'es') || {
    title: 'Carta a la Convención Ramsar — Santuario Ajolote',
    description: 'Solicitud de evaluación internacional sobre el deterioro del Sitio Ramsar Xochimilco y San Gregorio Atlapulco.',
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <PageMeta {...seo} />

      {/* Hero */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
        <div className="grid md:grid-cols-2 gap-0 rounded-3xl overflow-hidden shadow-2xl border border-blue-200/50">
          {/* Imagen izquierda */}
          <div className="relative min-h-[260px] md:min-h-[340px]">
            <img src={EVIDENCIA[0].url} alt="Motor en canal protegido" className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-blue-950/60 via-transparent to-blue-950/20" />
            <div className="absolute top-3 left-3 bg-red-600 text-white text-[10px] font-black uppercase px-2.5 py-1 rounded-full flex items-center gap-1">
              <AlertTriangle className="w-3 h-3" /> Caso documentado
            </div>
            <div className="absolute bottom-3 left-3 right-3">
              <p className="text-white text-xs font-semibold drop-shadow-lg">Motores de gasolina operando dentro del Sitio Ramsar No. 1354</p>
            </div>
          </div>
          {/* Texto derecha */}
          <div className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-cyan-800 p-6 md:p-8 flex flex-col justify-center">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center flex-shrink-0">
                <Globe2 className="w-5 h-5 text-white" />
              </div>
              <span className="text-cyan-200 text-[10px] font-bold uppercase tracking-widest">CIMA A.C. · Santuario Ajolote</span>
            </div>
            <h1 className="font-heading text-2xl md:text-3xl font-bold text-white leading-tight mb-2">
              Carta a la Convención Ramsar
            </h1>
            <p className="text-white/80 text-xs md:text-sm leading-relaxed mb-4">
              Solicitud de evaluación internacional sobre el deterioro del Sitio Ramsar "Sistema Lacustre Ejidos de Xochimilco y San Gregorio Atlapulco".
            </p>
            <div className="flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1.5 bg-amber-400 text-amber-900 text-[10px] font-black uppercase px-3 py-1.5 rounded-full">
                <Clock className="w-3.5 h-3.5" /> Aún no contestada
              </span>
              <span className="inline-flex items-center gap-1.5 bg-emerald-500 text-white text-[10px] font-black uppercase px-3 py-1.5 rounded-full">
                <MapPin className="w-3.5 h-3.5" /> Entregada en Gland, Suiza
              </span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Resumen + Entrega física */}
      <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
        className="grid md:grid-cols-3 gap-4 mb-8"
      >
        <div className="md:col-span-2 rounded-2xl border border-blue-200/60 bg-blue-50/50 p-5 sm:p-6">
          <p className="text-sm text-foreground leading-relaxed">
            El <strong>3 de agosto de 2026</strong>, Santuario Ajolote y CIMA A.C. entregaron <strong>físicamente</strong> una
            carta en las oficinas de la <strong>Convención Ramsar en Gland, Suiza</strong> (Dra. Musonda Mumba, Secretaria General),
            solicitando una evaluación internacional y una posible <strong>Misión de Asesoramiento Ramsar (RAM)</strong> ante el
            deterioro sostenido del Sitio Ramsar No. 1354, causado por <strong>lanchas con motores de gasolina</strong>,
            <strong> malos manejos turísticos</strong> y contaminación crónica en toda el Área Natural Protegida de Xochimilco.
            A la fecha, la Secretaría de la Convención <strong>no ha dado respuesta</strong>.
          </p>
        </div>
        <a href={TIKTOK_ENTREGA} target="_blank" rel="noopener noreferrer"
          className="rounded-2xl border border-slate-200 bg-slate-900 p-5 flex flex-col items-center justify-center text-center hover:scale-[1.02] transition-transform group"
        >
          <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center mb-3 group-hover:bg-white/20 transition-colors">
            <ExternalLink className="w-5 h-5 text-white" />
          </div>
          <p className="text-white font-bold text-xs mb-1">Ver video de la entrega</p>
          <p className="text-slate-400 text-[10px] leading-snug">TikTok @santuarioajolote · Entrega física en Suiza</p>
        </a>
      </motion.div>

      {/* Motivos */}
      <div className="mb-8">
        <h2 className="font-heading text-xl sm:text-2xl font-bold text-foreground mb-4">Motivos de la solicitud</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {MOTIVOS.map((m, i) => {
            const Icon = m.icon;
            return (
              <motion.div key={i} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="rounded-xl border border-border/60 bg-card overflow-hidden flex flex-col"
              >
                {m.img && (
                  <div className="relative h-28 overflow-hidden">
                    <img src={m.img} alt={m.title} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-card via-card/30 to-transparent" />
                  </div>
                )}
                <div className="p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center flex-shrink-0">
                      <Icon className="w-4 h-4 text-blue-700" />
                    </span>
                    <h3 className="font-bold text-sm text-foreground">{m.title}</h3>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">{m.desc}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Evidencia fotográfica */}
      <div className="mb-8">
        <h2 className="font-heading text-xl sm:text-2xl font-bold text-foreground mb-4">Evidencia — Motores en la ANP</h2>
        <div className="grid grid-cols-3 gap-2">
          {EVIDENCIA.map((e, i) => (
            <div key={i} className="rounded-xl overflow-hidden border border-border/50">
              <img src={e.url} alt={e.label} className="w-full h-32 sm:h-44 object-cover" />
              <p className="text-[10px] text-center py-1 px-1 bg-secondary/50 text-muted-foreground">{e.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Caso Brugada — Malos manejos turísticos y políticos */}
      <div className="mb-8">
        <h2 className="font-heading text-xl sm:text-2xl font-bold text-foreground mb-2">El "Ajolotón" — Clara Brugada</h2>
        <p className="text-sm text-muted-foreground mb-4">
          En agosto de 2025, la entonces alcaldesa Clara Brugada encabezó un evento mediático de liberación de ajolotes en los canales de Xochimilco. Organismos fueron expuestos al sol sobre el pasto, manipulados sin protocolo y liberados sin seguimiento. La acción ejemplifica el mal manejo turístico y político que denuncia esta carta.
        </p>
        <div className="grid grid-cols-3 gap-2">
          {BRUGADA.map((e, i) => (
            <div key={i} className="rounded-xl overflow-hidden border border-border/50">
              <img src={e.url} alt={e.label} className="w-full h-32 sm:h-44 object-cover" />
              <p className="text-[10px] text-center py-1 px-1 bg-secondary/50 text-muted-foreground">{e.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Meme — Contraste */}
      <div className="mb-8 rounded-2xl border border-border/60 bg-card overflow-hidden">
        <img src={MEME} alt="Contraste: pintura vs hábitat" className="w-full" />
        <p className="text-xs text-center py-2 bg-secondary/50 text-muted-foreground">
          Mientras se invierte en pintar ajolotes por toda la ciudad, el hábitat real sigue contaminado.
        </p>
      </div>

      {/* Solicitudes clave */}
      <div className="mb-8 rounded-2xl border border-amber-200 bg-amber-50/60 p-5 sm:p-7">
        <h2 className="font-heading text-lg sm:text-xl font-bold text-amber-900 mb-3 flex items-center gap-2">
          <Scale className="w-5 h-5" /> Se solicita a la Secretaría Ramsar
        </h2>
        <ul className="space-y-2 text-sm text-foreground">
          {[
            'Abrir un expediente de revisión sobre el estado del Sitio Ramsar.',
            'Solicitar al Estado mexicano acciones sobre motores de gasolina, embarcaderos irregulares y contaminación.',
            'Considerar una Misión de Asesoramiento Ramsar (RAM) para evaluar in situ el humedal.',
            'Emitir recomendaciones internacionales de restauración ecológica e hidrológica urgente.',
            'Establecer un mecanismo de seguimiento sobre las medidas adoptadas.',
          ].map((s, i) => (
            <li key={i} className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
              <span>{s}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Descargas por idioma */}
      <div className="mb-8">
        <h2 className="font-heading text-xl sm:text-2xl font-bold text-foreground mb-2">Descarga la carta completa</h2>
        <p className="text-sm text-muted-foreground mb-4">Disponible en tres idiomas, incluye el anexo científico de degradación del sitio.</p>
        <div className="grid sm:grid-cols-3 gap-4">
          {DOCS.map((d) => (
            <a key={d.key} href={FILES[d.key]} target="_blank" rel="noopener noreferrer"
              className="group rounded-2xl border-2 border-blue-200 bg-white hover:border-blue-400 hover:shadow-lg transition-all p-5 flex flex-col items-center text-center"
            >
              <span className="text-3xl mb-2">{d.flag}</span>
              <h3 className="font-bold text-sm text-foreground mb-1">{d.label}</h3>
              <p className="text-xs text-muted-foreground mb-3">{d.desc}</p>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-700 bg-blue-50 px-3 py-1.5 rounded-lg group-hover:bg-blue-100 transition-colors">
                <Download className="w-3.5 h-3.5" /> Descargar PDF
              </span>
            </a>
          ))}
        </div>
      </div>

      {/* Anexos */}
      <div className="mb-4">
        <h2 className="font-heading text-xl sm:text-2xl font-bold text-foreground mb-4">Anexos</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          <a href={COMPENDIO} target="_blank" rel="noopener noreferrer"
            className="rounded-xl border border-border/60 bg-card p-4 flex items-center gap-3 hover:border-blue-300 hover:shadow-md transition-all"
          >
            <span className="w-10 h-10 rounded-lg bg-emerald-100 flex items-center justify-center flex-shrink-0">
              <FileText className="w-5 h-5 text-emerald-700" />
            </span>
            <div className="flex-1">
              <p className="font-bold text-sm text-foreground">Compendio Científico Internacional</p>
              <p className="text-xs text-muted-foreground">ADN, CRISPR, neurobiología y conservación genética del ajolote</p>
            </div>
            <Download className="w-4 h-4 text-muted-foreground flex-shrink-0" />
          </a>
          <a href={PLAN_MANEJO} target="_blank" rel="noopener noreferrer"
            className="rounded-xl border border-border/60 bg-card p-4 flex items-center gap-3 hover:border-blue-300 hover:shadow-md transition-all"
          >
            <span className="w-10 h-10 rounded-lg bg-amber-100 flex items-center justify-center flex-shrink-0">
              <FileText className="w-5 h-5 text-amber-700" />
            </span>
            <div className="flex-1">
              <p className="font-bold text-sm text-foreground">Plan de Manejo del ANP</p>
              <p className="text-xs text-muted-foreground">Reglas y regulaciones del Humedal de Xochimilco</p>
            </div>
            <Download className="w-4 h-4 text-muted-foreground flex-shrink-0" />
          </a>
        </div>
      </div>

      <div className="flex items-center gap-2 text-xs text-muted-foreground mt-8 justify-center">
        <XCircle className="w-4 h-4 text-red-500" />
        Sin respuesta oficial de la Convención Ramsar a la fecha de publicación.
      </div>
    </div>
  );
}