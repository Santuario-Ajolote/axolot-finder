import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { ArrowLeft, Globe, Instagram, Facebook, Music, MapPin, Shield, Droplets, Leaf, Users, Youtube, Linkedin, Heart, AlertTriangle, FileText, MessageCircle } from 'lucide-react';
import ProyectosImpacto from '@/components/proyectos/ProyectosImpacto';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import PageMeta from '@/components/SEO/PageMeta';
import { getPageSeo } from '@/lib/seoConfig';

export default function SantuarioAjolote() {
  const seo = getPageSeo('santuarioAjolote', 'es');
  const socialLinks = [
    { icon: Globe, label: 'Sitio Web', url: 'https://santuarioajolote.com', color: 'bg-blue-500' },
    { icon: Instagram, label: 'Instagram', url: 'https://instagram.com/santuarioajolote', color: 'bg-pink-500' },
    { icon: Facebook, label: 'Facebook', url: 'https://facebook.com/santuarioajolote', color: 'bg-blue-600' },
    { icon: Music, label: 'TikTok', url: 'https://tiktok.com/@santuarioajolote', color: 'bg-black' },
    { icon: Linkedin, label: 'LinkedIn', url: 'https://www.linkedin.com/in/santuarioajolote/', color: 'bg-blue-700' }
  ];

  return (
    <>
      <PageMeta {...seo} />
      <div className="min-h-screen bg-gradient-to-b from-emerald-50 to-white dark:from-emerald-950/20 dark:to-background">
        {/* Header */}
        <div className="sticky top-16 z-40 backdrop-blur-lg bg-background/80 border-b border-emerald-200 dark:border-emerald-800/30">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
            <Link to="/">
              <Button variant="ghost" size="sm" className="gap-2">
                <ArrowLeft className="w-4 h-4" />
                Volver al inicio
              </Button>
            </Link>
            <img src="https://media.base44.com/images/public/6a0001949163ade945a0c48b/cd4e6d3d0_Logotipopositivo.png" alt="Santuario Ajolote Logo" className="h-12 w-auto object-contain" />
            <div className="w-20"></div>
          </div>
        </div>

        {/* Hero */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="rounded-2xl bg-white dark:bg-card p-12 shadow-2xl">
            <div className="flex items-center justify-center mb-6">
              <img src="https://media.base44.com/images/public/6a0001949163ade945a0c48b/cd4e6d3d0_Logotipopositivo.png" alt="Santuario Ajolote Logo" className="h-24 w-auto object-contain" />
            </div>
            <p className="text-lg text-foreground max-w-2xl mb-6 text-center">
              Iniciativa independiente de restauración de humedales, reforestación, conservación de chinampas tradicionales y apoyo a 300+ familias de remeros y agricultores locales en Xochimilco.
            </p>
            <div className="flex flex-wrap gap-3 justify-center">
              {socialLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <a key={link.label} href={link.url} target="_blank" rel="noopener noreferrer">
                    <Button className={`${link.color} text-white hover:opacity-90 gap-2`}>
                      <Icon className="w-4 h-4" />
                      {link.label}
                    </Button>
                  </a>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* Main Content */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
          {/* CTA Turismo Responsable */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="rounded-2xl bg-gradient-to-r from-blue-500 to-blue-600 p-8 text-white text-center space-y-4 mb-12 shadow-xl"
          >
            <h3 className="font-heading text-2xl font-bold">🌿 Visita Xochimilco de Forma Responsable</h3>
            <p className="text-blue-100 max-w-2xl mx-auto">
              Recorridos en trajinera sin motor. Cada visita financia restauración de humedales, reproducción de ajolotes y apoyo a comunidades locales.
            </p>
            <Link to="/turismo-responsable">
              <Button className="bg-white text-blue-600 hover:bg-blue-50 font-bold gap-2">
                <MapPin className="w-4 h-4" /> Explorar Tours y Reservar
              </Button>
            </Link>
          </motion.div>

          {/* Tabs Principales */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}>
            <Tabs defaultValue="mision" className="w-full">
              <TabsList className="grid w-full grid-cols-4 mb-8 bg-white dark:bg-card">
                <TabsTrigger value="mision" className="flex items-center gap-2 text-xs sm:text-sm">
                  <Shield className="w-4 h-4" />
                  <span className="hidden sm:inline">Misión</span>
                </TabsTrigger>
                <TabsTrigger value="crisis" className="flex items-center gap-2 text-xs sm:text-sm">
                  <AlertTriangle className="w-4 h-4" />
                  <span className="hidden sm:inline">Crisis</span>
                </TabsTrigger>
                <TabsTrigger value="impacto" className="flex items-center gap-2 text-xs sm:text-sm">
                  <Heart className="w-4 h-4" />
                  <span className="hidden sm:inline">Impacto</span>
                </TabsTrigger>
                <TabsTrigger value="acciones" className="flex items-center gap-2 text-xs sm:text-sm">
                  <AlertTriangle className="w-4 h-4" />
                  <span className="hidden sm:inline">Legales</span>
                </TabsTrigger>
              </TabsList>

              {/* Tab: Misión */}
              <TabsContent value="mision" className="space-y-6">
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="rounded-2xl border-2 border-emerald-200 dark:border-emerald-800/50 bg-white dark:bg-card p-8 space-y-6">
                  <div className="grid md:grid-cols-2 gap-8">
                    <div>
                      <h3 className="font-heading text-2xl font-bold text-emerald-900 dark:text-emerald-100 mb-4">¿Qué hacen?</h3>
                      <ul className="space-y-3">
                        {[
                          'Restauración integral de humedales',
                          'Bioremediación y saneamiento de agua',
                          'Reforestación de áreas críticas',
                          'Conservación de chinampas ancestrales',
                          'Educación ambiental comunitaria',
                          'Recorridos ecológicos sin motor',
                          'Apoyo a cooperativas de remeros',
                          'Rescate de especies ancestrales'
                        ].map((item, i) => (
                          <li key={i} className="flex items-start gap-3">
                            <span className="text-emerald-600 dark:text-emerald-400 font-bold mt-0.5">✓</span>
                            <span className="text-foreground">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h3 className="font-heading text-2xl font-bold text-emerald-900 dark:text-emerald-100 mb-4">Metas 2026</h3>
                      <div className="space-y-4">
                        <div className="rounded-lg bg-emerald-50 dark:bg-emerald-950/30 p-4 border-l-4 border-emerald-600">
                          <h4 className="font-semibold text-emerald-900 dark:text-emerald-100">🌳 Reforestación</h4>
                          <p className="text-sm text-foreground mt-1">3,000 árboles y polinizadores (Jun-Nov 2026)</p>
                        </div>
                        <div className="rounded-lg bg-blue-50 dark:bg-blue-950/30 p-4 border-l-4 border-blue-600">
                          <h4 className="font-semibold text-blue-900 dark:text-blue-100">💧 Bioremediación</h4>
                          <p className="text-sm text-foreground mt-1">500,000 m³ de agua saneada (Ene-Dic 2026)</p>
                        </div>
                        <div className="rounded-lg bg-purple-50 dark:bg-purple-950/30 p-4 border-l-4 border-purple-600">
                          <h4 className="font-semibold text-purple-900 dark:text-purple-100">🧬 Reproducción</h4>
                          <p className="text-sm text-foreground mt-1">Nuevo santuario reproductivo (Ene-Dic 2026)</p>
                        </div>
                        <div className="rounded-lg bg-red-50 dark:bg-red-950/30 p-4 border-l-4 border-red-600">
                          <h4 className="font-semibold text-red-900 dark:text-red-100">🌶️ Chile Chicuarote</h4>
                          <p className="text-sm text-foreground mt-1">1.5 toneladas de especie ancestral (2026)</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border-l-4 border-emerald-600 p-6">
                    <p className="text-sm font-semibold text-emerald-900 dark:text-emerald-100">
                      ⭐ <strong>NO usan lanchas de gasolina</strong> en sus recorridos, evitando contaminación y ruido que afectan directamente el ecosistema del ajolote y el hábitat de otras especies.
                    </p>
                  </div>
                </motion.div>
              </TabsContent>

              {/* Tab: Crisis */}
              <TabsContent value="crisis" className="space-y-6">
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="rounded-2xl border-2 border-red-200 dark:border-red-800/50 bg-white dark:bg-card p-8 space-y-6">
                  <div className="grid md:grid-cols-2 gap-8">
                    <div>
                      <h3 className="font-heading text-2xl font-bold text-red-900 dark:text-red-100 mb-4">La Crisis del Ajolote</h3>
                      <div className="space-y-4">
                        <div className="rounded-lg bg-red-50 dark:bg-red-950/30 p-4 border-l-4 border-red-600">
                          <p className="font-bold text-red-900 dark:text-red-100">1998</p>
                          <p className="text-sm text-foreground">~6,000 ejemplares por km²</p>
                        </div>
                        <div className="rounded-lg bg-orange-50 dark:bg-orange-950/30 p-4 border-l-4 border-orange-600">
                          <p className="font-bold text-orange-900 dark:text-orange-100">2014</p>
                          <p className="text-sm text-foreground">36 ejemplares por km² 👉 -99.4% en 16 años</p>
                        </div>
                        <div className="rounded-lg bg-yellow-50 dark:bg-yellow-950/30 p-4 border-l-4 border-yellow-600">
                          <p className="font-bold text-yellow-900 dark:text-yellow-100">Hoy</p>
                          <p className="text-sm text-foreground">Peligro crítico de extinción</p>
                        </div>
                      </div>
                    </div>
                    <div>
                      <h3 className="font-heading text-2xl font-bold text-red-900 dark:text-red-100 mb-4">¿Por qué murieron?</h3>
                      <ul className="space-y-2">
                        {[
                          '🌊 Contaminación del agua (aguas negras, jabonosas)',
                          '💨 Drenajes clandestinos de asentamientos irregulares',
                          '🏗️ Invasión y urbanización del territorio',
                          '🐟 Especies invasoras depredadoras',
                          '🚤 Turismo masivo con lanchas de gasolina',
                          '📉 Pérdida de chinampas tradicionales',
                          '⚡ Ruido y contaminación lumínica',
                          '👥 Falta de educación ambiental'
                        ].map((item, i) => (
                          <li key={i} className="text-sm text-foreground flex items-start gap-2">
                            <span className="flex-shrink-0">{item.split(' ')[0]}</span>
                            <span>{item.substring(2)}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="rounded-xl bg-red-50 dark:bg-red-950/30 border-l-4 border-red-600 p-6">
                    <p className="text-sm font-semibold text-red-900 dark:text-red-100">
                      ⚠️ <strong>El ajolote pasó de abundante a casi extinto en dos décadas.</strong> Es uno de los símbolos más claros de la crisis ambiental de Xochimilco.
                    </p>
                  </div>
                </motion.div>
              </TabsContent>

              {/* Tab: Impacto */}
              <TabsContent value="impacto" className="space-y-6">
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="rounded-2xl border-2 border-blue-200 dark:border-blue-800/50 bg-white dark:bg-card p-8 space-y-6">
                  <div>
                    <h3 className="font-heading text-2xl font-bold text-blue-900 dark:text-blue-100 mb-6">Impacto Mediático & Social</h3>
                    
                    <div className="grid md:grid-cols-4 gap-4 mb-8">
                      {[
                        { label: 'Seguidores', value: '204K', icon: '👥' },
                        { label: 'Alcance Mensual', value: '1.3M', icon: '📱' },
                        { label: 'Medios', value: '50+', icon: '📺' },
                        { label: 'Familias Apoyadas', value: '300+', icon: '👨‍🌾' }
                      ].map((stat, i) => (
                        <div key={i} className="rounded-xl bg-blue-50 dark:bg-blue-950/30 p-6 text-center border-2 border-blue-200 dark:border-blue-800/50">
                          <div className="text-3xl mb-2">{stat.icon}</div>
                          <p className="text-2xl font-bold text-blue-600 dark:text-blue-400 mb-1">{stat.value}</p>
                          <p className="text-xs text-blue-900 dark:text-blue-100 font-semibold">{stat.label}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-semibold text-blue-900 dark:text-blue-100 mb-4">Presencia en Redes</h4>
                      <div className="space-y-2 text-sm">
                        {[
                          { name: 'Instagram', followers: '108K', icon: '📷' },
                          { name: 'TikTok', followers: '76K', icon: '🎵' },
                          { name: 'Facebook', followers: '20K', icon: '👍' },
                          { name: 'LinkedIn', followers: 'Activo', icon: '💼' }
                        ].map((social, i) => (
                          <div key={i} className="flex items-center justify-between p-2 rounded-lg bg-blue-50 dark:bg-blue-950/30">
                            <span>{social.icon} {social.name}</span>
                            <span className="font-bold text-blue-600 dark:text-blue-400">{social.followers}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h4 className="font-semibold text-blue-900 dark:text-blue-100 mb-4">Impacto Social Directo</h4>
                      <ul className="space-y-2 text-sm">
                        {[
                          '💼 Empleo para remeros y cooperativas',
                          '🌾 Productos agroecológicos locales',
                          '🏫 Educación ambiental intergeneracional',
                          '🤝 Fortalecimiento del tejido comunitario',
                          '🌱 Recuperación de biodiversidad',
                          '💰 Ingresos justos por turismo responsable'
                        ].map((item, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="flex-shrink-0">{item.split(' ')[0]}</span>
                            <span>{item.substring(2)}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </motion.div>
              </TabsContent>

              {/* Tab: Acciones Legales */}
              <TabsContent value="acciones" className="space-y-6">
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="rounded-2xl border-2 border-amber-200 dark:border-amber-800/50 bg-white dark:bg-card p-8 space-y-6">
                  <div className="grid md:grid-cols-2 gap-8">
                    <div>
                      <h3 className="font-heading text-2xl font-bold text-amber-900 dark:text-amber-100 mb-4">Acciones Legales</h3>
                      <div className="space-y-4">
                        <div className="rounded-lg bg-amber-50 dark:bg-amber-950/30 p-4 border-l-4 border-amber-600">
                          <h4 className="font-semibold text-amber-900 dark:text-amber-100 flex items-center gap-2">
                            <FileText className="w-4 h-4" />
                            Plan de Manejo ANP
                          </h4>
                          <p className="text-xs text-foreground mt-2 mb-3">Conoce las reglas y regulaciones del Humedal de Xochimilco.</p>
                          <a href="https://bf827fdf-7af1-4af7-87e9-230750b0010a.usrfiles.com/ugd/bf827f_eb86265e4d064d13bfe3c1a855c873b8.pdf" target="_blank" rel="noopener noreferrer">
                            <Button size="sm" variant="outline" className="w-full">📄 Consultar</Button>
                          </a>
                        </div>

                        <div className="rounded-lg bg-amber-50 dark:bg-amber-950/30 p-4 border-l-4 border-amber-600">
                          <h4 className="font-semibold text-amber-900 dark:text-amber-100 flex items-center gap-2">
                            <AlertTriangle className="w-4 h-4" />
                            Denuncias ante PROFEPA
                          </h4>
                          <p className="text-xs text-foreground mt-2 mb-3">¿Viste delitos ambientales? Denúncialos ante la Procuraduría Federal de Protección al Ambiente.</p>
                          <a href="https://www.profepa.gob.mx/innovaportal/v/9199/1/mx/12_que_puedes_denunciar.html" target="_blank" rel="noopener noreferrer">
                            <Button size="sm" variant="outline" className="w-full">⚖️ Denunciar</Button>
                          </a>
                        </div>

                        <div className="rounded-lg bg-amber-50 dark:bg-amber-950/30 p-4 border-l-4 border-amber-600">
                          <h4 className="font-semibold text-amber-900 dark:text-amber-100 flex items-center gap-2">
                            <FileText className="w-4 h-4" />
                            Censo Ajolote
                          </h4>
                          <p className="text-xs text-foreground mt-2 mb-3">Resultados de 5 años de monitoreo científico en Xochimilco.</p>
                          <a href="https://bf827fdf-7af1-4af7-87e9-230750b0010a.usrfiles.com/ugd/bf827f_37a7043a62924655a87b9dbffeb170de.pdf" target="_blank" rel="noopener noreferrer">
                            <Button size="sm" variant="outline" className="w-full">📊 Datos</Button>
                          </a>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h3 className="font-heading text-2xl font-bold text-amber-900 dark:text-amber-100 mb-4">¿Por qué destacan?</h3>
                      <ul className="space-y-3">
                        {[
                          'Símbolo cultural gigantesco en México',
                          'Xochimilco es Patrimonio Mundial UNESCO',
                          'Proyecto con estética visual profesional',
                          'Turismo responsable + activismo + ciencia',
                          'Visibilizan crisis ambiental real',
                          'Resistencia comunitaria ante deterioro',
                          'Conectan tradición con modernidad',
                          'Han viralizado un tema ecológico complejo'
                        ].map((item, i) => (
                          <li key={i} className="flex items-start gap-3">
                            <span className="text-amber-600 dark:text-amber-400 font-bold mt-0.5">✨</span>
                            <span className="text-foreground text-sm">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="rounded-xl bg-amber-50 dark:bg-amber-950/30 border-l-4 border-amber-600 p-6">
                    <h4 className="font-semibold text-amber-900 dark:text-amber-100 flex items-center gap-2 mb-3">
                      <MessageCircle className="w-4 h-4" />
                      Contacto Directo
                    </h4>
                    <p className="text-sm text-foreground mb-3">
                      📱 <strong>WhatsApp: (52) 5555031691</strong> - Contacta para reservas, info y voluntariados
                    </p>
                    <p className="text-xs text-foreground">
                      Santuario Ajolote es parte de CIMA A.C. (Comunidad Independiente de Manejo Ambiental), grupo multidisciplinario trabajando desde 2019 en ambientes, agua y patrimonio biocultural de México.
                    </p>
                  </div>
                </motion.div>
              </TabsContent>
            </Tabs>
          </motion.div>

          {/* Proyectos con Impacto */}
          <ProyectosImpacto />

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="rounded-2xl bg-gradient-to-r from-emerald-500 to-emerald-600 p-12 text-white text-center space-y-6"
          >
            <h3 className="font-heading text-3xl font-bold">Únete al Movimiento</h3>
            <p className="text-lg text-emerald-100 max-w-2xl mx-auto">
              Visita Santuario Ajolote para voluntariados, recorridos ecológicos responsables, educación ambiental y ser parte de la revolución de conservación en Xochimilco.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <a href="https://santuarioajolote.com" target="_blank" rel="noopener noreferrer">
                <Button className="bg-white text-emerald-600 hover:bg-emerald-50 font-bold h-12 px-8 gap-2">
                  <Globe className="w-5 h-5" />
                  Visitar Sitio Oficial
                </Button>
              </a>
              <a href="https://api.whatsapp.com/send/?phone=5215555031691&text=%C2%A1Hola%21+Quiero+visitar+el+santuario&type=phone_number" target="_blank" rel="noopener noreferrer">
                <Button className="bg-emerald-700 hover:bg-emerald-800 font-bold h-12 px-8 gap-2 text-white">
                  <MessageCircle className="w-5 h-5" />
                  WhatsApp
                </Button>
              </a>
            </div>
          </motion.div>
        </div>

        {/* Footer Spacing */}
        <div className="h-12"></div>
      </div>
    </>
  );
}