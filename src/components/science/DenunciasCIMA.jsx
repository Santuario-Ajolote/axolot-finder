import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  AlertTriangle, ChevronDown, ChevronUp, Scale, FileText,
  ExternalLink, CheckCircle2, Clock, XCircle, Download, Shield,
  Mail, Building, Gavel, Eye, Images, X, Trophy
} from 'lucide-react';
import { Badge } from "@/components/ui/badge";

// ─────────────────────────────────────────────
// DENUNCIAS DOCUMENTADAS DE CIMA A.C.
// ─────────────────────────────────────────────

const DENUNCIAS = [
  {
    id: 1,
    titulo: 'Ecocidio por Aguas Negras — Paraje de Atenco y Embarcadero de Zacapa, San Gregorio Atlapulco',
    fecha: 'Mayo 2025',
    folio: 'SUAC-2505083278655',
    autoridad: 'CORENADR / SEDEMA / SACMEX / Alcaldía Xochimilco',
    tipo: 'Denuncia ciudadana (SUAC)',
    estado: 'concluido_sin_accion',
    estadoLabel: 'Concluido sin acción efectiva',
    resumen: 'CIMA A.C. documentó la descarga de miles de litros de aguas negras sin tratamiento directamente a los canales del ANP, en el paraje de Atenco y el embarcadero de Zacapa. La denuncia fue registrada y turnada a CORENADR, SEDEMA, SACMEX y la Alcaldía. La respuesta oficial fue "Concluido" el 29 de septiembre de 2025 sin que se realizara ninguna acción correctiva visible ni se detuvieran las descargas.',
    hechos: [
      'Descarga continua de aguas negras sin tratamiento en paraje de Atenco',
      'Vertedero de aguas negras en embarcadero de Zacapa documentado por años',
      'Miles de litros contaminados que afectan el equilibrio ecológico',
      'Riesgo a la salud pública de consumidores de hortalizas de la zona',
      'CORENA, SACMEX y Alcaldía notificados previamente sin respuesta',
    ],
    respuesta_oficial: 'CORENADR informó que "está realizando gestiones necesarias". El expediente fue marcado como Concluido el 29/09/2025 sin acciones verificables. Las descargas continúan.',
    leyes: 'NOM-001-SEMARNAT-2021; LGEEPA Art. 139; Plan de Manejo ANP 2019',
    impacto: 'Contaminación hídrica activa, riesgo de salud pública, destrucción del bentos',
    evidencia_url: 'https://media.base44.com/files/public/6a0001949163ade945a0c48b/1b01a0f7e_denunciaECOCIDIO.pdf',
    media: [],
  },
  {
    id: 2,
    titulo: 'Destrucción de Chinampas y Construcción Ilegal en "El Ranchito" — CP 16038, Xochimilco',
    fecha: '2019 – presente (6+ años)',
    folio: 'SUAC-2401112361462 / SUAC múltiples',
    autoridad: 'SEDEMA / Alcaldía Xochimilco / PAOT / Diputada Circe Camacho',
    tipo: 'Denuncia formal + Nota Informativa legislativa',
    estado: 'reabierto_sin_resolucion',
    estadoLabel: 'Reabierto — sin resolución efectiva',
    resumen: 'Desde 2019, CIMA A.C. documenta la destrucción sistemática de chinampas y canales en la zona "El Ranchito" (CP 16038). Se presentaron múltiples denuncias ante SEDEMA, la Alcaldía, la PAOT y la Diputada Circe Camacho. A pesar de ser marcado como "Atendido" por la Alcaldía y la SEDEMA, la destrucción continuó. El folio fue reabierto. En 2024 se presentó una nota informativa formal a la Diputada solicitando intervención legislativa.',
    hechos: [
      'Construcción indiscriminada de casas de concreto sobre chinampas protegidas',
      'Relleno de canales con escombros y materiales de construcción',
      'Destrucción del flujo hídrico y el suelo chinampeño desde 2019',
      'Invasión constante que amenaza el hábitat del ajolote',
      'Documentado con fotografías aéreas, videos y registros satelitales',
    ],
    respuesta_oficial: 'La Alcaldía Xochimilco marcó el folio como "Atendido". SEDEMA respondió sin acción de campo. El folio fue reabierto ("Abierto" → "Reabierto"). La construcción ilegal continúa documentada a la fecha.',
    leyes: 'LGEEPA Arts. 45 Bis, 50; Plan de Manejo ANP 2019; PAOT — Ordenamiento Territorial',
    impacto: 'Destrucción directa e irreversible de hábitat del ajolote, pérdida de chinampas históricas',
    evidencia_url: 'https://media.base44.com/files/public/6a0001949163ade945a0c48b/df69a672c_NotaInformativaCIMAACdenunciaelranchitocirce.pdf',
    media: [
      { tipo: 'video', url: 'https://media.base44.com/videos/public/6a0001949163ade945a0c48b/ad2d9394f_Monitoreoelranchito.mp4', label: 'Video de monitoreo — El Ranchito' },
      { tipo: 'video', url: 'https://media.base44.com/videos/public/6a0001949163ade945a0c48b/fb5d97990_Perdidadelhbitatdelajoloteporurbanizacinhrizontal.mp4', label: 'Pérdida de hábitat por urbanización' },
      { tipo: 'imagen', url: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/82e3db72a_suacranchitto.JPG', label: 'Registro SUAC — El Ranchito' },
      { tipo: 'imagen', url: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/293724653_suac3.JPG', label: 'Seguimiento SUAC (1)' },
      { tipo: 'imagen', url: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/a97c5f15a_suac4.JPG', label: 'Seguimiento SUAC (2)' },
      { tipo: 'imagen', url: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/bdc7d77fb_Suac24011112361462.JPG', label: 'Respuesta Alcaldía' },
      { tipo: 'imagen', url: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/363725fd8_reabrirsuac.JPG', label: 'Folio reabierto' },
      { tipo: 'imagen', url: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/80750e5bf_respuestasuacxochimilco.JPG', label: 'Respuesta SUAC Xochimilco' },
    ],
  },
  {
    id: 3,
    titulo: 'Denuncia ante PROFEPA — Evento de Música Electrónica en Embarcadero Cuemanco (DJ Miroslavú)',
    fecha: 'Abril 2026',
    folio: 'PFPA/39.2.3/3S.6/00323-2026 — Folio 0919701',
    autoridad: 'PROFEPA — Procuraduría Federal de Protección al Ambiente',
    tipo: 'Denuncia formal admitida a investigación',
    estado: 'en_investigacion',
    estadoLabel: 'Admitida — En investigación federal',
    resumen: 'CIMA A.C. denunció ante PROFEPA la organización de un evento de música electrónica programado para el 2 de mayo de 2026, impulsado por el DJ conocido como "Miroslavú", dentro del ANP en el Embarcadero Cuemanco. PROFEPA admitió la denuncia a trámite el 13 de abril de 2026 y giró memorándum a la Subdirección de Inspección de Recursos Naturales para verificar los hechos. Se citó como antecedente el caso "Sonic Jungle", cancelado por SEDEMA por riesgo ambiental.',
    hechos: [
      'Evento de música electrónica programado para 2 mayo 2026, 3 PM, dentro del ANP',
      'Instalación de equipos de audio con altos niveles de ruido dentro de humedal protegido',
      'Tránsito masivo de personas y consumo de bebidas alcohólicas en zona de conservación',
      'El área es hábitat crítico del ajolote (NOM-059-SEMARNAT)',
      'Antecedente: SEDEMA canceló evento "Sonic Jungle" por idéntico riesgo ambiental',
    ],
    respuesta_oficial: 'PROFEPA admitió la denuncia a trámite (Acuerdo 00323/2026, 13/04/2026). Se giró memorándum a Subdirección de Inspección de Recursos Naturales. Expediente abierto bajo Arts. 191 y 193 LGEEPA.',
    leyes: 'LGEEPA Arts. 28, 47, 50, 190, 191, 192, 193; NOM-059-SEMARNAT-2010',
    impacto: 'Ruido extremo, tráfico masivo, consumo de alcohol, daño potencial irreversible al ecosistema lacustre',
    evidencia_url: 'https://media.base44.com/files/public/6a0001949163ade945a0c48b/16a05a40a_Exp00323-26ADMISION.pdf',
    media: [],
  },
  {
    id: 7,
    titulo: 'Demanda vs. Arca Tierra — Prohibición de Embarcaciones con Motor a Gasolina en Xochimilco',
    fecha: '2024 – 2025',
    folio: 'Acción legal formal — CIMA A.C.',
    autoridad: 'Autoridades ambientales / Arca Tierra S.A. de C.V.',
    tipo: 'Demanda ciudadana por contaminación crónica',
    estado: 'exitoso',
    estadoLabel: 'Victoria legal — Prohibición de motores a gasolina',
    resumen: 'CIMA A.C. interpuso una demanda formal contra la empresa "Arca Tierra" por operar durante más de 15 años con 97+ embarcaciones con motores a gasolina en los canales del ANP Xochimilco, generando contaminación por hidrocarburos, ruido y vibraciones que afectan directamente al ajolote y al ecosistema lacustre. Tras la acción legal y la documentación de evidencias, se obtuvo la prohibición oficial del uso de motores a gasolina en las embarcaciones que operan dentro del humedal, representando una victoria histórica para la conservación del ecosistema.',
    hechos: [
      '97+ embarcaciones con motores a gasolina operando dentro del ANP sin autorización',
      'Más de 15 años de contaminación por hidrocarburos en los canales de Xochimilco',
      'Derrames de combustible documentados con fotografías y videos',
      'Contaminación sonora y vibraciones subacuáticas que afectan al ajolote',
      'Violación de múltiples normas nacionales e internacionales de protección ambiental',
      'CIMA A.C. documentó sistemáticamente los daños con evidencia multimedia',
    ],
    respuesta_oficial: 'Se obtuvo la prohibición oficial del uso de motores a gasolina en embarcaciones dentro del ANP Xochimilco. Arca Tierra tuvo que modificar su flota y operación. Victoria concreta tras más de 15 años de impunidad.',
    leyes: 'LGEEPA Arts. 28, 47, 50; NOM-059-SEMARNAT-2010; Convenio Ramsar; Plan de Manejo ANP Xochimilco 2019',
    impacto: 'Victoria histórica: prohibición de motores a gasolina en el humedal — reducción directa de contaminación por hidrocarburos',
    evidencia_url: null,
    media: [
      { tipo: 'imagen', url: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/23f36aca8_arcatierramotoresdegas.JPG', label: 'Motores de gasolina en operación' },
      { tipo: 'imagen', url: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/bd46cd17f_arcatierrarecorriddemotor.JPG', label: 'Recorrido de motor en el canal' },
      { tipo: 'imagen', url: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/4fcec8d5b_arcatierra2.JPG', label: 'Evidencia fotográfica (1)' },
      { tipo: 'imagen', url: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/2f94b2026_arcatierra2.JPG', label: 'Evidencia fotográfica (2)' },
      { tipo: 'video', url: 'https://media.base44.com/videos/public/6a0001949163ade945a0c48b/3eb6d3d67_WhatsAppVideo2023-07-19at70347PM.mp4', label: 'Video 2023 — Motor en canal protegido' },
      { tipo: 'video', url: 'https://media.base44.com/videos/public/6a0001949163ade945a0c48b/86a392920_WhatsAppVideo2025-02-06at104723AM.mp4', label: 'Video feb 2025 — Contaminación activa (1)' },
      { tipo: 'video', url: 'https://media.base44.com/videos/public/6a0001949163ade945a0c48b/dc5a4fb21_WhatsAppVideo2025-02-06at104725AM1.mp4', label: 'Video feb 2025 — Contaminación activa (2)' },
      { tipo: 'video', url: 'https://media.base44.com/videos/public/6a0001949163ade945a0c48b/68bbad3d4_WhatsAppVideo2025-02-06at104725AM.mp4', label: 'Video feb 2025 — Contaminación activa (3)' },
      { tipo: 'video', url: 'https://media.base44.com/videos/public/6a0001949163ade945a0c48b/1445ccbdd_WhatsAppVideo2025-06-05at102842AM.mp4', label: 'Video jun 2025 — Estado actual' },
    ],
  },
  {
    id: 4,
    titulo: 'Aviso Legal a Sonic Jungle LLC — Evento Masivo en Xochimilco (5 abril 2025)',
    fecha: 'Marzo 2025',
    folio: 'Comunicación directa + denuncia ante SEDEMA',
    autoridad: 'Sonic Jungle LLC / SEDEMA CDMX',
    tipo: 'Aviso legal directo + denuncia ante autoridad',
    estado: 'exitoso',
    estadoLabel: 'Evento cancelado — Victoria legal',
    resumen: 'Ante el anuncio de un evento de música electrónica masivo organizado por Sonic Jungle LLC en Xochimilco para el 5 de abril de 2025, CIMA A.C. envió un aviso legal formal directamente a los directivos, advirtiéndoles del daño ecológico irreversible y amenazando con acciones legales. Paralelamente se presentó denuncia ante SEDEMA. El evento fue cancelado por SEDEMA por representar riesgo ambiental para el ecosistema lacustre — una victoria concreta de la acción civil.',
    hechos: [
      'Evento masivo de música electrónica planeado para Xochimilco, 5 abril 2025',
      'CIMA A.C. envió carta directa a Sonic Jungle LLC citando violaciones a LGEEPA',
      'Se advirtió de acciones legales contra los directivos y sus socios "Kawil"',
      'SEDEMA canceló el evento citando riesgo ambiental para el ecosistema lacustre',
      'El expediente Miroslavú (2026) cita este caso como antecedente de cancelación',
    ],
    respuesta_oficial: 'SEDEMA CDMX canceló el evento Sonic Jungle antes de su realización. El documento de PROFEPA (2026) lo cita explícitamente como precedente de cancelación por riesgo ambiental en ANP.',
    leyes: 'LGEEPA Arts. 28, 47, 50; Plan de Manejo ANP 2019 — Actividades Prohibidas',
    impacto: 'Prevención de daño: evento con miles de asistentes cancelado antes de causar daño al ecosistema',
    evidencia_url: null,
    media: [
      { tipo: 'imagen', url: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/6a70bc1ff_DENUNCIAsONICjUNGLE.jpg', label: 'Carta legal a Sonic Jungle LLC' },
    ],
  },
  {
    id: 5,
    titulo: 'Carta a SEDEMA — 6 Años de Denuncias sin Respuesta Efectiva (Resumen Acumulado)',
    fecha: '11 de diciembre de 2025',
    folio: 'Carta formal — Gerard M.I. Traverse, Presidente CIMA A.C.',
    autoridad: 'Lic. Julia Álvarez Icaza — Secretaria del Medio Ambiente CDMX (SEDEMA)',
    tipo: 'Carta formal a Secretaria de SEDEMA',
    estado: 'sin_respuesta',
    estadoLabel: 'Sin respuesta ejecutiva a la fecha',
    resumen: 'El 11 de diciembre de 2025, Gerard M.I. Traverse, Presidente de CIMA A.C., envió una carta formal a la Secretaria de SEDEMA documentando seis años continuos de denuncias ante múltiples autoridades sin respuesta efectiva. La carta exige intervención inmediata, directa y contundente sobre dos problemáticas críticas: la destrucción chinampera en "El Ranchito" y el ecocidio por aguas negras en San Gregorio Atlapulco.',
    hechos: [
      '6 años de denuncias ante múltiples autoridades sin resultado efectivo',
      'Folios de ingreso recibidos pero sin acciones de campo verificables',
      'Destrucción en "El Ranchito" continúa a pesar de múltiples denuncias desde 2019',
      'Ecocidio por aguas negras en Atenco y Zacapa persiste sin solución',
      'Solicitud de liderazgo interinstitucional de SEDEMA para coordinar acciones',
    ],
    respuesta_oficial: 'Sin respuesta ejecutiva documentada a la fecha de publicación de esta plataforma.',
    leyes: 'LGEEPA Art. 65; NOM-001-SEMARNAT-2021; Plan de Manejo ANP Xochimilco 2019',
    impacto: 'Impunidad institucional documentada — 6 años de destrucción sin sanción',
    evidencia_url: 'https://media.base44.com/files/public/6a0001949163ade945a0c48b/2e27041af_CartaDenuncia6aos.pdf',
    media: [],
  },
  {
    id: 6,
    titulo: 'Denuncia por Helicóptero sobre zona del ANP — Perturbación aérea ilegal',
    fecha: '2025',
    folio: 'Documentado fotográficamente',
    autoridad: 'SEDEMA / PROFEPA / SENEAM',
    tipo: 'Denuncia con evidencia fotográfica',
    estado: 'documentado',
    estadoLabel: 'Documentado — pendiente de resolución',
    resumen: 'CIMA A.C. documentó vuelos de helicóptero sobre la zona protegida del ANP Xochimilco, generando perturbación sonora extrema sobre el ecosistema acuático. Los vuelos de aeronaves de ala rotativa a baja altitud sobre humedales protegidos están prohibidos sin autorización expresa. Las fotografías muestran el helicóptero directamente sobre la zona chinampeña.',
    hechos: [
      'Vuelo de helicóptero documentado sobre zona protegida del ANP',
      'Perturbación sonora de alta intensidad sobre el ecosistema acuático',
      'Vuelos a baja altitud sobre humedales Ramsar sin autorización documentada',
      'Afectación al comportamiento del ajolote y fauna acuática por vibraciones',
    ],
    respuesta_oficial: 'Pendiente de resolución.',
    leyes: 'LGEEPA Art. 50; Convenio Ramsar; Plan de Manejo ANP — Actividades prohibidas en espacio aéreo del ANP',
    impacto: 'Perturbación sonora extrema, vibración subacuática, estrés en fauna acuática',
    evidencia_url: null,
    media: [
      { tipo: 'imagen', url: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/51f6acd7c_DenunciaHelicoptero.JPG', label: 'Helicóptero sobre ANP (1)' },
      { tipo: 'imagen', url: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/3e638b271_DenunciaHelicoptero1.JPG', label: 'Helicóptero sobre ANP (2)' },
    ],
  },
];

const ESTADO_CONFIG = {
  exitoso: { color: 'bg-green-100 text-green-800 border-green-200', icon: CheckCircle2, dot: 'bg-green-500' },
  en_investigacion: { color: 'bg-blue-100 text-blue-800 border-blue-200', icon: Shield, dot: 'bg-blue-500' },
  concluido_sin_accion: { color: 'bg-red-100 text-red-800 border-red-200', icon: XCircle, dot: 'bg-red-500' },
  reabierto_sin_resolucion: { color: 'bg-orange-100 text-orange-800 border-orange-200', icon: Clock, dot: 'bg-orange-500' },
  sin_respuesta: { color: 'bg-gray-100 text-gray-800 border-gray-200', icon: XCircle, dot: 'bg-gray-500' },
  documentado: { color: 'bg-yellow-100 text-yellow-800 border-yellow-200', icon: Eye, dot: 'bg-yellow-500' },
};

function MediaItem({ item }) {
  const [showVideo, setShowVideo] = useState(false);
  if (item.tipo === 'video') {
    return (
      <div className="rounded-lg overflow-hidden border border-border/50">
        {!showVideo ? (
          <button
            onClick={() => setShowVideo(true)}
            className="w-full bg-black/80 text-white text-xs py-3 px-4 flex items-center gap-2 hover:bg-black/90 transition-colors"
          >
            <span className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center">▶</span>
            {item.label}
          </button>
        ) : (
          <video controls className="w-full max-h-48" autoPlay>
            <source src={item.url} />
          </video>
        )}
      </div>
    );
  }
  return (
    <a href={item.url} target="_blank" rel="noopener noreferrer" className="block rounded-lg overflow-hidden border border-border/50 hover:opacity-90 transition-opacity">
      <img src={item.url} alt={item.label} className="w-full h-28 object-cover" />
      <p className="text-xs text-center py-1 px-2 bg-secondary/50 text-muted-foreground">{item.label}</p>
    </a>
  );
}

function EvidenciaModal({ denuncia, onClose }) {
  const [playingVideo, setPlayingVideo] = useState(null);
  const fotos = denuncia.media.filter(m => m.tipo === 'imagen');
  const videos = denuncia.media.filter(m => m.tipo === 'video');

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm" onClick={onClose}>
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        transition={{ duration: 0.18 }}
        className="bg-card rounded-2xl shadow-2xl w-full max-w-3xl max-h-[85vh] overflow-y-auto border border-green-300/50"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between px-5 py-4 bg-gradient-to-r from-green-700 to-emerald-600 text-white rounded-t-2xl">
          <div className="flex items-center gap-3">
            <Trophy className="w-5 h-5 text-yellow-300" />
            <div>
              <p className="font-heading font-bold text-sm">Evidencia — Victoria vs. Arca Tierra</p>
              <p className="text-green-100 text-xs">{fotos.length} fotos · {videos.length} videos</p>
            </div>
          </div>
          <button onClick={onClose} className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center hover:bg-white/30 transition-colors">
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 space-y-5">
          {/* Fotos */}
          {fotos.length > 0 && (
            <div>
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">📷 Evidencia fotográfica — Motores en el ANP</p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {fotos.map((f, i) => (
                  <a key={i} href={f.url} target="_blank" rel="noopener noreferrer"
                    className="block rounded-xl overflow-hidden border border-border/50 hover:opacity-90 transition-opacity group">
                    <img src={f.url} alt={f.label} className="w-full h-28 object-cover group-hover:scale-105 transition-transform duration-300" />
                    <p className="text-xs text-center py-1.5 px-2 bg-secondary/50 text-muted-foreground">{f.label}</p>
                  </a>
                ))}
              </div>
            </div>
          )}

          {/* Videos */}
          {videos.length > 0 && (
            <div>
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">🎥 Videos de evidencia — 2023 a 2025</p>
              <div className="space-y-2">
                {videos.map((v, i) => (
                  <div key={i} className="rounded-xl overflow-hidden border border-border/50 bg-black/5">
                    {playingVideo !== i ? (
                      <button onClick={() => setPlayingVideo(i)}
                        className="w-full flex items-center gap-3 px-4 py-3 text-left hover:bg-black/10 transition-colors">
                        <span className="w-8 h-8 rounded-full bg-primary/15 flex items-center justify-center flex-shrink-0">▶</span>
                        <span className="text-sm font-medium text-foreground">{v.label}</span>
                        <span className="ml-auto text-xs text-primary font-medium">Ver</span>
                      </button>
                    ) : (
                      <div>
                        <p className="text-xs px-3 py-2 bg-secondary text-muted-foreground font-medium">{v.label}</p>
                        <video controls className="w-full max-h-64" autoPlay>
                          <source src={v.url} />
                        </video>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Victoria */}
          <div className="rounded-xl border-2 border-green-400/60 bg-green-50 p-4">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-green-700 leading-relaxed">
                Gracias a la presión legal y ciudadana de CIMA A.C., la empresa Arca Tierra retiró sus motores de gasolina de los canales del ANP. Fin de <strong>15 años de contaminación activa</strong>.
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

function DenunciaCard({ denuncia, index }) {
  const [open, setOpen] = useState(false);
  const [showEvidencia, setShowEvidencia] = useState(false);
  const estado = ESTADO_CONFIG[denuncia.estado];
  const EstadoIcon = estado.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06 }}
      className="rounded-2xl border border-border/60 bg-card overflow-hidden"
    >
      {/* Header */}
      <button
        onClick={() => setOpen(v => !v)}
        className="w-full flex items-start gap-4 px-5 py-4 text-left hover:bg-secondary/30 transition-colors"
      >
        <div className="flex-shrink-0 mt-1">
          <div className={`w-2.5 h-2.5 rounded-full ${estado.dot} mt-1`} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <span className="font-semibold text-sm text-foreground leading-snug">{denuncia.titulo}</span>
          </div>
          <div className="flex flex-wrap items-center gap-2 mt-1">
            <span className="text-xs text-muted-foreground">{denuncia.fecha}</span>
            <span className="text-muted-foreground/40 text-xs">•</span>
            <span className="text-xs text-muted-foreground">{denuncia.tipo}</span>
          </div>
          <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border mt-2 ${estado.color}`}>
            <EstadoIcon className="w-3 h-3" />
            {denuncia.estadoLabel}
          </div>
        </div>
        <div className="flex-shrink-0 mt-1">
          {open ? <ChevronUp className="w-4 h-4 text-muted-foreground" /> : <ChevronDown className="w-4 h-4 text-muted-foreground" />}
        </div>
      </button>

      {/* Expanded content */}
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="body"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden"
          >
            <div className="border-t border-border/50 px-5 py-4 space-y-4">
              {/* Folio + autoridad */}
              <div className="grid sm:grid-cols-2 gap-3">
                <div className="rounded-lg bg-secondary/30 px-3 py-2">
                  <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider mb-0.5">Folio / Expediente</p>
                  <p className="text-xs font-mono text-foreground">{denuncia.folio}</p>
                </div>
                <div className="rounded-lg bg-secondary/30 px-3 py-2">
                  <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider mb-0.5">Autoridad</p>
                  <p className="text-xs text-foreground">{denuncia.autoridad}</p>
                </div>
              </div>

              {/* Resumen */}
              <p className="text-sm text-muted-foreground leading-relaxed">{denuncia.resumen}</p>

              {/* Hechos */}
              <div className="rounded-xl bg-destructive/5 border border-destructive/15 p-3">
                <p className="text-xs font-semibold text-destructive uppercase tracking-wider mb-2">Hechos documentados</p>
                <ul className="space-y-1">
                  {denuncia.hechos.map((h, i) => (
                    <li key={i} className="text-xs text-foreground/80 flex items-start gap-2">
                      <span className="text-destructive mt-0.5 flex-shrink-0">•</span>
                      {h}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Respuesta oficial */}
              <div className={`rounded-xl border p-3 ${denuncia.estado === 'exitoso' ? 'bg-green-50 border-green-200' : 'bg-amber-50 border-amber-200'}`}>
                <p className={`text-xs font-semibold uppercase tracking-wider mb-1 ${denuncia.estado === 'exitoso' ? 'text-green-800' : 'text-amber-800'}`}>
                  Respuesta oficial
                </p>
                <p className={`text-xs leading-relaxed ${denuncia.estado === 'exitoso' ? 'text-green-700' : 'text-amber-700'}`}>
                  {denuncia.respuesta_oficial}
                </p>
              </div>

              {/* Leyes e impacto */}
              <div className="grid sm:grid-cols-2 gap-3">
                <div className="rounded-lg bg-secondary/30 px-3 py-2">
                  <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider mb-0.5 flex items-center gap-1">
                    <Scale className="w-3 h-3" /> Leyes aplicables
                  </p>
                  <p className="text-xs text-foreground">{denuncia.leyes}</p>
                </div>
                <div className="rounded-lg bg-destructive/5 px-3 py-2">
                  <p className="text-xs text-destructive font-medium uppercase tracking-wider mb-0.5 flex items-center gap-1">
                    <AlertTriangle className="w-3 h-3" /> Impacto
                  </p>
                  <p className="text-xs text-foreground">{denuncia.impacto}</p>
                </div>
              </div>

              {/* Botón Ver Evidencia para caso Arca Tierra */}
              {denuncia.estado === 'exitoso' && denuncia.media.length > 0 && (
                <button
                  onClick={() => setShowEvidencia(true)}
                  className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-gradient-to-r from-green-700 to-emerald-600 text-white text-sm font-semibold hover:opacity-90 transition-opacity shadow-md"
                >
                  <Images className="w-4 h-4" />
                  Ver Evidencia — {denuncia.media.filter(m => m.tipo === 'imagen').length} fotos · {denuncia.media.filter(m => m.tipo === 'video').length} videos
                </button>
              )}

              {/* Media normal para otros casos */}
              {denuncia.estado !== 'exitoso' && denuncia.media.length > 0 && (
                <div>
                  <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Evidencia multimedia</p>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {denuncia.media.map((m, i) => <MediaItem key={i} item={m} />)}
                  </div>
                </div>
              )}

              {/* Descarga del documento */}
              {denuncia.evidencia_url && (
                <a
                  href={denuncia.evidencia_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-primary text-primary-foreground text-xs font-medium hover:bg-primary/90 transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  Descargar documento oficial
                </a>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Modal de evidencia */}
      <AnimatePresence>
        {showEvidencia && (
          <EvidenciaModal denuncia={denuncia} onClose={() => setShowEvidencia(false)} />
        )}
      </AnimatePresence>
    </motion.div>
  );
}

// ─────────────────────────────────────────────
// COMPONENTE PRINCIPAL
// ─────────────────────────────────────────────

export default function DenunciasCIMA() {
  const stats = [
    { label: 'Denuncias presentadas', value: '6+', color: 'text-primary' },
    { label: 'Años de litigio ambiental', value: '6', color: 'text-destructive' },
    { label: 'Victorias documentadas', value: '2', color: 'text-green-600' },
    { label: 'Autoridades involucradas', value: '8+', color: 'text-amber-600' },
  ];

  return (
    <div className="space-y-6">

      {/* Banner */}
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
        className="rounded-2xl bg-gradient-to-br from-slate-800 to-slate-900 text-white p-6 shadow-xl"
      >
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-2xl bg-white/15 flex items-center justify-center flex-shrink-0">
            <Gavel className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-heading text-xl font-bold mb-1">Litigio Ambiental — CIMA A.C. vs. el Sistema</h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              Durante más de seis años, CIMA A.C. y el Santuario Ajolote han presentado denuncias formales ante PROFEPA, SEDEMA, CORENADR, SACMEX, la Alcaldía de Xochimilco, la PAOT y el Congreso. Esta es la documentación oficial de esa lucha: folios, expedientes, respuestas y evidencia multimedia.
            </p>
          </div>
        </div>
      </motion.div>

      {/* Estadísticas */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {stats.map(s => (
          <div key={s.label} className="rounded-xl bg-card border border-border/50 p-3 text-center">
            <p className={`font-heading font-bold text-2xl ${s.color}`}>{s.value}</p>
            <p className="text-xs text-muted-foreground mt-0.5">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Lista de denuncias */}
      <div className="space-y-3">
        {DENUNCIAS.map((d, i) => <DenunciaCard key={d.id} denuncia={d} index={i} />)}
      </div>

      {/* Nota de transparencia */}
      <div className="rounded-xl border border-primary/20 bg-primary/5 p-4">
        <div className="flex items-start gap-3">
          <Shield className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-xs font-semibold text-primary mb-1">Transparencia y Documentación Abierta</p>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Toda la documentación publicada aquí corresponde a registros oficiales, folios de denuncia y comunicaciones formales de acceso público. CIMA A.C. mantiene el principio de transparencia total en su litigio ambiental.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}