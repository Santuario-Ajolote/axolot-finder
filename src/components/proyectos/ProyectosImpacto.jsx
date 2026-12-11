import React from 'react';
import { motion } from 'framer-motion';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Droplet, Wheat, Zap, MapPin } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export default function ProyectosImpacto() {
  const proyectos = [
    {
      id: 'agua-por-xochimilco',
      title: 'Agua por Xochimilco',
      subtitle: 'Restauración hídrica de ecosistema',
      icon: Droplet,
      color: 'blue',
      duracion: '6 meses (2025-2026)',
      summary: 'Restauración hidrológica de la zona de San Gregorio Atlapulco mediante reconexión de flujos de agua, rescate de 7 chinampas y construcción de biofiltros.',
      objetivos: [
        'Restauración hidrológica entre La Espejea y Tlamelaqui',
        'Rescate de 7 chinampas y sus canales',
        'Reforestación con especies nativas',
        'Construcción de biofiltros para purificación',
        'Captación de agua para humedal artificial'
      ],
      materiales: [
        'Herramientas de corte y limpieza',
        'Bomba de agua (1 unidad)',
        'Palas, picos, carretillas',
        'Equipo de seguridad',
        'Materiales para biofiltros'
      ],
      impacto: [
        'Restauración del flujo hídrico histórico',
        '+25 años de inundación revertidos',
        'Recuperación de biodiversidad local',
        'Modelo replicable para otras zonas'
      ]
    },
    {
      id: 'chinampa-flotante',
      title: 'Rescate de Chinampa Flotante',
      subtitle: 'Legado milenario para Xochimilco',
      icon: Wheat,
      color: 'amber',
      duracion: '4 meses (enero-abril 2026)',
      summary: 'Construcción artesanal de chinampa flotante de 8x4 metros, documentación en video y restauración de técnica ancestral con maestro Agustín Galicia.',
      objetivos: [
        'Construir chinampa flotante artesanal 8x4m',
        'Documentar proceso en manual en video',
        'Acercamiento arqueológico a chinampas originales',
        'Reivindicar labor del maestro Agustín Galicia',
        'Destaca impacto en comunidad y ajolote'
      ],
      materiales: [
        '5,000 varas de carrizo',
        '5 toneladas de lodo',
        '3 toneladas de lirio/tule',
        '120 polines de madera redonda',
        'Ahuejotes para reforestación'
      ],
      impacto: [
        'Preservación de memoria histórica',
        'Transmisión intergeneracional de saberes',
        'Vindicación del trabajo chinampero',
        'Recuperación de técnicas ancestrales'
      ]
    },
    {
      id: 'chile-chicuarote',
      title: 'Salvamento Chile Chicuarote',
      subtitle: 'Especie ancestral de Xochimilco',
      icon: Zap,
      color: 'red',
      duracion: '10 meses (enero-noviembre 2026)',
      summary: 'Rescate y multiplicación del chile chicuarote, variedad ancestral de Xochimilco, con producción de 1.5 toneladas y distribución a productores locales.',
      objetivos: [
        'Seleccionar semillas de los mejores chiles secos',
        'Distribuir 10,000 plántulas a otros agricultores',
        'Alcanzar producción de 1.5 toneladas',
        'Capacitar en prácticas agroecológicas',
        'Taller de saberes del chile chicuarote'
      ],
      fases: [
        'Fase 1: Preparación de semillas y almácigo (21 ene - 3 feb)',
        'Fase 2: Trasplante y dispersión (4 feb - 30 abr)',
        'Fase 3: Crecimiento y mantenimiento (1 may - 31 jul)',
        'Fase 4: Cosecha y evaluación (1 ago - 31 oct)',
        'Fase 5: Cierre y análisis (1-30 nov)'
      ],
      impacto: [
        'Rescate de especie ancestral',
        'Soberanía alimentaria local',
        '10,000 plántulas distribuidas',
        'Prácticas agroecológicas fortalecidas'
      ]
    },
    {
      id: 'humedales-artificiales',
      title: 'Red de Humedales Artificiales',
      subtitle: 'Expansión hídrica para 2026',
      icon: MapPin,
      color: 'green',
      duracion: 'Continuo desde 2025',
      summary: 'Expansión de red de biofiltros artificiales con reconexión de chinampa Roy Galicia. Proyección hídrica: 14,742,000 litros anuales.',
      logros: [
        'Reconexión de chinampa Roy Galicia',
        'Volumen anual Agustín: 8,424,000 litros',
        'Volumen anual Roy: 6,318,000 litros',
        'Total combinado: 14,742,000 litros'
      ],
      beneficios: [
        'Aumento en capacidad de extracción',
        'Expansión de red de biofiltros',
        'Saneamiento de agua para riego',
        'Continuidad del proyecto a largo plazo'
      ],
      propuesta: [
        'Implementar bombas 12V + paneles solares',
        'Reducir costo anual gasolina: $61,126.52 MXN',
        'Sostenibilidad ambiental',
        'Independencia energética'
      ]
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      className="rounded-2xl border-2 border-purple-200 dark:border-purple-800/50 bg-purple-50 dark:bg-purple-950/20 p-8"
    >
      <div className="flex items-center gap-3 mb-8">
        <span className="text-4xl">🚀</span>
        <h3 className="font-heading text-2xl font-bold text-purple-900 dark:text-purple-100">
          Proyectos con Impacto Directo
        </h3>
      </div>

      <Tabs defaultValue="agua-por-xochimilco" className="w-full">
        <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 mb-8 bg-white dark:bg-card">
          {proyectos.map((proyecto) => {
            const Icon = proyecto.icon;
            return (
              <TabsTrigger key={proyecto.id} value={proyecto.id} className="flex items-center gap-2">
                <Icon className="w-4 h-4" />
                <span className="hidden sm:inline text-xs">{proyecto.title.split(' ')[0]}</span>
              </TabsTrigger>
            );
          })}
        </TabsList>

        {proyectos.map((proyecto) => (
          <TabsContent key={proyecto.id} value={proyecto.id} className="space-y-6">
            {/* Header */}
            <div className="space-y-2">
              <div className="flex items-start justify-between gap-4 flex-wrap">
              <div>
                <h4 className="font-heading text-2xl font-bold text-purple-900 dark:text-purple-100">
                  {proyecto.title}
                </h4>
                <p className="text-sm text-purple-600 dark:text-purple-400">{proyecto.subtitle}</p>
              </div>
              <div className="flex gap-2 flex-wrap justify-end">
                <Badge variant="outline">{proyecto.duracion}</Badge>
              </div>
              </div>
              <p className="text-foreground leading-relaxed">{proyecto.summary}</p>
            </div>

            {/* Grid de contenido */}
            <div className="grid md:grid-cols-2 gap-6">
              {/* Objetivos o Logros */}
              <div className="space-y-3">
                <h5 className="font-semibold text-purple-900 dark:text-purple-100">
                  {proyecto.objetivos ? '🎯 Objetivos' : '✅ Logros'}
                </h5>
                <ul className="space-y-2">
                  {(proyecto.objetivos || proyecto.logros)?.map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm">
                      <span className="text-purple-600 dark:text-purple-400 font-bold">•</span>
                      <span className="text-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Materiales o Fases */}
              <div className="space-y-3">
                <h5 className="font-semibold text-purple-900 dark:text-purple-100">
                  {proyecto.materiales ? '🛠️ Materiales' : '📅 Fases'}
                </h5>
                <ul className="space-y-2">
                  {(proyecto.materiales || proyecto.fases)?.map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm">
                      <span className="text-purple-600 dark:text-purple-400 font-bold">•</span>
                      <span className="text-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Impacto */}
              <div className="space-y-3">
                <h5 className="font-semibold text-purple-900 dark:text-purple-100">💫 Impacto Esperado</h5>
                <ul className="space-y-2">
                  {proyecto.impacto?.map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm">
                      <span className="text-purple-600 dark:text-purple-400 font-bold">✨</span>
                      <span className="text-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Beneficios o Propuesta */}
              {(proyecto.beneficios || proyecto.propuesta) && (
                <div className="space-y-3">
                  <h5 className="font-semibold text-purple-900 dark:text-purple-100">
                    {proyecto.beneficios ? '🌱 Beneficios' : '⚡ Propuesta Sostenible'}
                  </h5>
                  <ul className="space-y-2">
                    {(proyecto.beneficios || proyecto.propuesta)?.map((item, i) => (
                      <li key={i} className="flex items-start gap-3 text-sm">
                        <span className="text-purple-600 dark:text-purple-400 font-bold">•</span>
                        <span className="text-foreground">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </TabsContent>
        ))}
      </Tabs>

      {/* Resumen */}
      <div className="mt-8 pt-8 border-t border-purple-200 dark:border-purple-800/50">
        <p className="text-sm text-purple-900 dark:text-purple-100">
          <strong>💡 Sinergia:</strong> Estos proyectos funcionan de manera integrada. El agua purificada en los biofiltros riega las chinampas, que producen alimentos para la comunidad. El chile chicuarote se cultiva con técnicas agroecológicas. La documentación de la chinampa flotante preserva el conocimiento ancestral.
        </p>
      </div>
    </motion.div>
  );
}