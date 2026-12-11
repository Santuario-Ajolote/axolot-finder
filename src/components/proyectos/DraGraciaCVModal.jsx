import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, GraduationCap, Briefcase, BookOpen, Users2, Award, Cpu, Globe } from 'lucide-react';

export const CV_DATA = {
  role: {
    es: 'Jefa del Laboratorio de Restauración Ecológica · CIMA A.C.',
    en: 'Head of the Ecological Restoration Laboratory · CIMA A.C.',
  },
  summary: {
    es: 'Eminencia mundial en conservación genética de tortugas. Doctora en Ciencias Biológicas por la UNAM, con investigación en el Instituto Smithsoniano de Biología de la Conservación. Especialista en herpetología, genética de poblaciones y manejo de especies en peligro de extinción.',
    en: 'World eminence in genetic conservation of turtles. PhD in Biological Sciences from UNAM, with research at the Smithsonian Conservation Biology Institute. Specialist in herpetology, population genetics, and management of endangered species.',
  },
  education: {
    es: [
      { degree: 'Doctorado en Ciencias Biológicas', inst: 'Facultad de Ciencias, UNAM', year: '2007–2011', detail: 'Tesis: "Conservación de la Tortuga Blanca Dermatemys mawii — Manejo Genético de Poblaciones en Cautiverio". Mención Honorífica. Smithsonian Conservation Biology Institute & Museo de Zoología, UNAM.' },
      { degree: 'Estancia Posdoctoral', inst: 'Universidad Autónoma de Querétaro', year: '2012–2014', detail: 'Laboratorio de Zoología — Curaduría de colección herpetológica, sistemática de crotálidos, crianza en cautiverio.' },
      { degree: 'Maestría en Ciencias (Biología Animal)', inst: 'Instituto de Biología, UNAM', year: '1992–2002', detail: 'Tesis: "Reproducción y Crianza en Cautiverio de Abronia graminea".' },
      { degree: 'Diplomado en Manejo de Especies en Peligro de Extinción', inst: 'Durrell Wildlife Conservation Trust, Jersey, Reino Unido', year: '1999–2000', detail: 'Certificado con Distinción. International Training Centre.' },
      { degree: 'Licenciatura en Biología', inst: 'Facultad de Ciencias, UNAM', year: '1988–1993', detail: 'Promedio 9.47. Cédula Profesional 1919236.' },
    ],
    en: [
      { degree: 'PhD in Biological Sciences', inst: 'Faculty of Sciences, UNAM', year: '2007–2011', detail: 'Thesis: "Conservation of the Central American River Turtle Dermatemys mawii — Genetic Management of Captive Populations". Honorable Mention. Smithsonian Conservation Biology Institute & Museum of Zoology, UNAM.' },
      { degree: 'Postdoctoral Research', inst: 'Autonomous University of Querétaro', year: '2012–2014', detail: 'Zoology Lab — Herpetological collection curation, crotalid systematics, captive breeding.' },
      { degree: 'MSc (Animal Biology)', inst: 'Institute of Biology, UNAM', year: '1992–2002', detail: 'Thesis: "Reproduction and Captive Breeding of Abronia graminea".' },
      { degree: 'Diploma in Endangered Species Management', inst: 'Durrell Wildlife Conservation Trust, Jersey, UK', year: '1999–2000', detail: 'Distinction certificate. International Training Centre.' },
      { degree: 'BSc in Biology', inst: 'Faculty of Sciences, UNAM', year: '1988–1993', detail: 'GPA 9.47. Professional License 1919236.' },
    ],
  },
  experience: {
    es: [
      { role: 'Jefa del Laboratorio de Restauración Ecológica', org: 'CIMA A.C.', year: '2020 – presente', detail: 'Liderazgo científico del Refugio de la Tortuga Casquito de Xochimilco y proyectos de restauración del humedal.' },
      { role: 'Técnica de Laboratorio de Genética', org: 'Smithsonian Conservation Biology Institute, Washington D.C.', year: '2016–2018', detail: 'Proyectos: Barcoding of Life, Ranas del Mundo, Sistemática de Reptiles GGI. Museo Nacional de Historia Natural.' },
      { role: 'Experta CITES — Staurotypinos y Kinosterninos', org: 'CONABIO', year: '2021', detail: 'Participación como experta en el proyecto de inclusión de tortugas en los Apéndices CITES.' },
      { role: 'Proyecto de Tortugas de Xochimilco', org: 'Turtle Conservation Fund & Chelonian Research Foundation', year: '2020 – presente', detail: 'Investigación de la tortuga endémica Kinosternon hirtipes hirtipes en Xochimilco.' },
      { role: 'Inspectora Técnica de Recursos Naturales', org: 'PROFEPA', year: '1998–2001', detail: 'Procuraduría Federal de Protección al Ambiente — vigilancia y aplicación de la legislación ambiental.' },
      { role: 'Profesora e Investigadora', org: 'UAM Xochimilco, UNAM, UAQ, UMGC Maryland', year: '1992 – presente', detail: 'Herpetología, Biología de la Conservación, Genética, Historias de Vida, Ciclos Biogeoquímicos.' },
    ],
    en: [
      { role: 'Head, Ecological Restoration Laboratory', org: 'CIMA A.C.', year: '2020 – present', detail: 'Scientific leadership of the Helmeted Turtle Refuge of Xochimilco and wetland restoration projects.' },
      { role: 'Genetics Lab Technician', org: 'Smithsonian Conservation Biology Institute, Washington D.C.', year: '2016–2018', detail: 'Projects: Barcoding of Life, Frogs of the World, Reptile Systematics GGI. National Museum of Natural History.' },
      { role: 'CITES Expert — Staurotypinos and Kinosterninos', org: 'CONABIO', year: '2021', detail: 'Expert participation in the inclusion of turtles in CITES Appendices.' },
      { role: 'Xochimilco Turtle Project', org: 'Turtle Conservation Fund & Chelonian Research Foundation', year: '2020 – present', detail: 'Research on the endemic turtle Kinosternon hirtipes hirtipes in Xochimilco.' },
      { role: 'Technical Inspector of Natural Resources', org: 'PROFEPA', year: '1998–2001', detail: 'Federal Attorney for Environmental Protection — enforcement of environmental legislation.' },
      { role: 'Professor & Researcher', org: 'UAM Xochimilco, UNAM, UAQ, UMGC Maryland', year: '1992 – present', detail: 'Herpetology, Conservation Biology, Genetics, Life Histories, Biogeochemical Cycles.' },
    ],
  },
  publications: {
    es: [
      'Gonzalez-Porter GP et al. (2013) "Cryptic Population Structuring and the Role of the Isthmus of Tehuantepec as a Gene Flow Barrier in the Critically Endangered Central American River Turtle." PLoS ONE 8(9): e71668.',
      'Gonzalez-Porter GP et al. (2011) "Patterns of genetic diversity in the critically endangered Central American river turtle: human influence since the Mayan age?" Conservation Genetics 12: 1229–1242.',
      'Gonzalez-Porter GP et al. (2010) "Characterization of eight polymorphic microsatellite loci for the critically endangered Central American River Turtle, Dermatemys mawii." Molecular Ecology Resources 10: 1098–1105.',
      'Mulcahy DG et al. (incl. Gonzalez-Porter GP) (2022) "DNA barcoding of the National Museum of Natural History reptile tissue holdings." PLoS ONE 17(3): e0264930.',
      'Gonzalez-Porter GP, Méndez-de la Cruz FR, Vogt RC, Campbell J (2015) "Reproducción del Escorpión Verde Abronia graminea." E-BIOS 1(7): 1–10.',
      'Vogt RC, Polisar JR, Moll D, Gonzalez-Porter G (2011) "Dermatemys mawii — Central American River Turtle." Chelonian Research Monographs No. 5, IUCN/SSC TFTSG.',
    ],
    en: [
      'Gonzalez-Porter GP et al. (2013) "Cryptic Population Structuring and the Role of the Isthmus of Tehuantepec as a Gene Flow Barrier in the Critically Endangered Central American River Turtle." PLoS ONE 8(9): e71668.',
      'Gonzalez-Porter GP et al. (2011) "Patterns of genetic diversity in the critically endangered Central American river turtle: human influence since the Mayan age?" Conservation Genetics 12: 1229–1242.',
      'Gonzalez-Porter GP et al. (2010) "Characterization of eight polymorphic microsatellite loci for the critically endangered Central American River Turtle, Dermatemys mawii." Molecular Ecology Resources 10: 1098–1105.',
      'Mulcahy DG et al. (incl. Gonzalez-Porter GP) (2022) "DNA barcoding of the National Museum of Natural History reptile tissue holdings." PLoS ONE 17(3): e0264930.',
      'Gonzalez-Porter GP, Méndez-de la Cruz FR, Vogt RC, Campbell J (2015) "Reproduction of the Green Alligator Lizard Abronia graminea." E-BIOS 1(7): 1–10.',
      'Vogt RC, Polisar JR, Moll D, Gonzalez-Porter G (2011) "Dermatemys mawii — Central American River Turtle." Chelonian Research Monographs No. 5, IUCN/SSC TFTSG.',
    ],
  },
  memberships: {
    es: [
      'Turtle Survival Alliance (TSA) — desde 2006',
      'IUCN/SSC Tortoise and Freshwater Turtle Specialist Group (TFTSG) — desde 2006',
      'Sociedad Herpetológica Mexicana — desde 1990',
      'Conservation Breeding Specialist Group (CBSG) — desde 1999',
      'BIOMA "Biología y Desarrollo Sustentable" — miembro fundador',
      'CCA CITES',
    ],
    en: [
      'Turtle Survival Alliance (TSA) — since 2006',
      'IUCN/SSC Tortoise and Freshwater Turtle Specialist Group (TFTSG) — since 2006',
      'Mexican Herpetological Society — since 1990',
      'Conservation Breeding Specialist Group (CBSG) — since 1999',
      'BIOMA "Biology & Sustainable Development" — founding member',
      'CCA CITES',
    ],
  },
  tools: [
    'MEGA', 'DNASP', 'STRUCTURE', 'BEAST', 'Arlequin', 'VORTEX',
    'GENEPOP', 'GENECLASS', 'BOTTLENECK', 'TCS', 'SAMOVA', 'SPARKS',
    'PMX', 'ARKS', 'Distance', 'ARC Map', 'PAUP*', 'Mr Bayes',
  ],
};

export default function DraGraciaCVModal({ open, onClose }) {
  const [tab, setTab] = useState('education');

  const tabs = [
    { key: 'education', label: { es: 'Educación', en: 'Education' }, icon: GraduationCap },
    { key: 'experience', label: { es: 'Experiencia', en: 'Experience' }, icon: Briefcase },
    { key: 'publications', label: { es: 'Publicaciones', en: 'Publications' }, icon: BookOpen },
    { key: 'memberships', label: { es: 'Membresías', en: 'Memberships' }, icon: Users2 },
  ];

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[60] bg-black/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 20 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-2xl shadow-2xl w-full max-w-3xl max-h-[88vh] flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-teal-700 to-emerald-700 px-5 sm:px-7 py-5 text-white flex-shrink-0">
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <Award className="w-4 h-4 text-amber-300 flex-shrink-0" />
                    <span className="text-[10px] font-bold uppercase tracking-widest text-teal-100">Eminencia Académica · Tortugas del Mundo</span>
                  </div>
                  <h3 className="font-heading text-lg sm:text-2xl font-bold leading-tight">Dra. Gracia Patricia González-Porter</h3>
                  <p className="text-xs sm:text-sm text-teal-100 mt-1">{CV_DATA.role.es}</p>
                </div>
                <button
                  onClick={onClose}
                  className="flex-shrink-0 w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center transition-colors"
                >
                  <X className="w-4 h-4 text-white" />
                </button>
              </div>
              <p className="text-xs text-teal-50 leading-relaxed mt-3 hidden sm:block">{CV_DATA.summary.es}</p>
            </div>

            {/* Tabs */}
            <div className="flex gap-1 px-3 sm:px-5 py-2 border-b border-border flex-shrink-0 overflow-x-auto">
              {tabs.map(({ key, label, icon: Icon }) => (
                <button
                  key={key}
                  onClick={() => setTab(key)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                    tab === key ? 'bg-teal-100 text-teal-800' : 'text-muted-foreground hover:bg-muted'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {label.es}
                </button>
              ))}
            </div>

            {/* Content — scrollable */}
            <div className="overflow-y-auto px-5 sm:px-7 py-5 flex-1">
              {tab === 'education' && (
                <div className="space-y-4">
                  {CV_DATA.education.es.map((e, i) => (
                    <div key={i} className="border-l-2 border-teal-200 pl-4">
                      <p className="text-sm font-bold text-foreground">{e.degree}</p>
                      <p className="text-xs text-teal-700 font-semibold">{e.inst} · {e.year}</p>
                      <p className="text-xs text-muted-foreground mt-1 leading-relaxed">{e.detail}</p>
                    </div>
                  ))}
                </div>
              )}
              {tab === 'experience' && (
                <div className="space-y-4">
                  {CV_DATA.experience.es.map((e, i) => (
                    <div key={i} className="border-l-2 border-emerald-200 pl-4">
                      <p className="text-sm font-bold text-foreground">{e.role}</p>
                      <p className="text-xs text-emerald-700 font-semibold">{e.org} · {e.year}</p>
                      <p className="text-xs text-muted-foreground mt-1 leading-relaxed">{e.detail}</p>
                    </div>
                  ))}
                </div>
              )}
              {tab === 'publications' && (
                <div className="space-y-3">
                  {CV_DATA.publications.es.map((p, i) => (
                    <div key={i} className="flex gap-2 text-xs text-muted-foreground leading-relaxed">
                      <span className="text-teal-600 font-bold flex-shrink-0">{i + 1}.</span>
                      <p>{p}</p>
                    </div>
                  ))}
                </div>
              )}
              {tab === 'memberships' && (
                <div className="space-y-2">
                  {CV_DATA.memberships.es.map((m, i) => (
                    <div key={i} className="flex items-center gap-2 text-sm text-foreground bg-muted/40 rounded-lg px-3 py-2">
                      <Globe className="w-4 h-4 text-teal-600 flex-shrink-0" />
                      <span>{m}</span>
                    </div>
                  ))}
                  <div className="mt-4 pt-4 border-t border-border">
                    <p className="text-xs font-bold text-foreground mb-2 flex items-center gap-1.5">
                      <Cpu className="w-3.5 h-3.5 text-teal-600" />
                      Software y herramientas genéticas
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {CV_DATA.tools.map((t) => (
                        <span key={t} className="text-[10px] font-semibold bg-teal-50 text-teal-700 px-2 py-0.5 rounded-full border border-teal-100">{t}</span>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}