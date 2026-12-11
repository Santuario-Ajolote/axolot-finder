import React from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, Droplets, Thermometer, AlertTriangle, BarChart3 } from 'lucide-react';
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const ClimateImpactPanel = () => {
  // Datos históricos de temperatura CDMX vs Xochimilco
  const temperatureData = [
    { year: 1980, cdmx: 16.2, xochimilco: 15.1, humidity: 82 },
    { year: 1990, cdmx: 17.3, xochimilco: 15.8, humidity: 76 },
    { year: 2000, cdmx: 18.1, xochimilco: 16.4, humidity: 68 },
    { year: 2010, cdmx: 19.2, xochimilco: 17.1, humidity: 58 },
    { year: 2020, cdmx: 20.5, xochimilco: 18.3, humidity: 42 },
    { year: 2026, cdmx: 21.2, xochimilco: 19.1, humidity: 35 }
  ];

  // Proyección a 5 años
  const projectionData = [
    { year: 2026, actual: 21.2, baseline: 16.2, scenario_optimista: 21.4, scenario_pesimista: 23.1 },
    { year: 2028, actual: 21.8, baseline: 16.2, scenario_optimista: 21.9, scenario_pesimista: 24.2 },
    { year: 2031, actual: 22.5, baseline: 16.2, scenario_optimista: 22.6, scenario_pesimista: 25.8 }
  ];

  // Beneficios ecológicos del humedal
  const ecologicalBenefits = [
    { icon: '💧', title: 'Regulación Hídrica', value: '~240 MM³/año', description: 'Infiltración al acuífero de la ciudad' },
    { icon: '❄️', title: 'Amortiguador Térmico', value: '-2.1°C', description: 'Diferencia de temperatura vs CDMX urbanizada' },
    { icon: '🌿', title: 'Biodiversidad', value: '180+ especies', description: 'Flora y fauna del ecosistema lacustre' },
    { icon: '💨', title: 'Humedad Ambiental', value: '+35-45%', description: 'Aumento de humedad regional respecto a zonas urbanas' },
    { icon: '🌾', title: 'Producción Agrícola', value: '~8,000 ton/año', description: 'Cultivos de chinampa y productos tradicionales' },
    { icon: '🏞️', title: 'Captura de Carbono', value: '~500 ton CO2/año', description: 'Secuestro por vegetación lacustre' }
  ];

  // Zonas críticas con riesgo
  const criticalZones = [
    { name: 'Barrio 18', risk: 'Crítico', loss: '95%', trend: '↑ Acelerado' },
    { name: 'San Gregorio Atlapulco', risk: 'Crítico', loss: '80%', trend: '↑ Acelerado' },
    { name: 'Ranchito / Zona Ayeca', risk: 'Muy Alto', loss: '75%', trend: '↑ Acelerado' },
    { name: 'San Luis Tlaxialtemalco', risk: 'Muy Alto', loss: '70%', trend: '↑ Moderado' },
    { name: 'Cuemanco', risk: 'Alto', loss: '60%', trend: '↑ Acelerado' },
    { name: 'Zona Nativitas', risk: 'Alto', loss: '55%', trend: '↑ Moderado' }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <h2 className="font-heading text-2xl font-bold text-foreground">Impacto Climático y Ecosistema</h2>
        <p className="text-muted-foreground mt-1">Análisis de cambio climático, pérdida de territorio y servicios ecológicos</p>
      </motion.div>

      {/* Temperature Comparison */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
        <Card className="bg-gradient-to-br from-destructive/5 to-accent/5 border-destructive/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Thermometer className="w-5 h-5 text-destructive" />
              Comparativa Térmica: CDMX vs Xochimilco (1980-2026)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={temperatureData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="year" stroke="hsl(var(--muted-foreground))" />
                <YAxis stroke="hsl(var(--muted-foreground))" />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'hsl(var(--card))', border: '1px solid hsl(var(--border))' }}
                  formatter={(value) => `${value.toFixed(1)}°C`}
                />
                <Legend />
                <Line type="monotone" dataKey="cdmx" stroke="#ef4444" strokeWidth={2} name="CDMX (zona urbana)" />
                <Line type="monotone" dataKey="xochimilco" stroke="#10b981" strokeWidth={2} name="Xochimilco (ANP)" />
              </LineChart>
            </ResponsiveContainer>
            <div className="mt-4 p-3 bg-muted/50 rounded-lg text-sm">
              <p><strong>📊 Hallazgo clave:</strong> La temperatura en CDMX aumentó 5°C en 46 años, mientras Xochimilco aumentó 4°C. La diferencia térmica protectora se está cerrando.</p>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Humedad y Beneficios */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Droplets className="w-5 h-5 text-primary" />
              Servicios Ecológicos del Humedal Xochimilco
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {ecologicalBenefits.map((benefit, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + idx * 0.05 }}
                  className="p-3 border border-border/50 rounded-lg hover:bg-muted/30 transition"
                >
                  <div className="text-3xl mb-2">{benefit.icon}</div>
                  <h4 className="font-semibold text-sm text-foreground">{benefit.title}</h4>
                  <p className="text-lg font-bold text-primary mt-1">{benefit.value}</p>
                  <p className="text-xs text-muted-foreground mt-1">{benefit.description}</p>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Zonas Críticas */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
        <Card className="border-destructive/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-destructive" />
              Zonas Críticas Identificadas - Riesgo de Desaparición
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {criticalZones.map((zone, idx) => {
                const riskColor = zone.risk === 'Crítico' ? 'bg-destructive/10 text-destructive' : 
                                 zone.risk === 'Muy Alto' ? 'bg-orange-100 text-orange-800' : 'bg-amber-100 text-amber-800';
                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 + idx * 0.05 }}
                    className="flex items-center justify-between p-3 border border-border/50 rounded-lg hover:bg-muted/30 transition"
                  >
                    <div className="flex-1">
                      <h4 className="font-semibold text-sm">{zone.name}</h4>
                      <p className="text-xs text-muted-foreground">Pérdida de humedal: {zone.loss}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge className={riskColor}>{zone.risk}</Badge>
                      <span className="text-sm font-bold text-destructive">{zone.trend}</span>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Proyección de Temperatura */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
        <Card className="bg-gradient-to-br from-accent/5 to-primary/5">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-accent" />
              Proyección de Temperatura - Escenarios a 5 Años
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={projectionData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="year" stroke="hsl(var(--muted-foreground))" />
                <YAxis stroke="hsl(var(--muted-foreground))" />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'hsl(var(--card))', border: '1px solid hsl(var(--border))' }}
                  formatter={(value) => `${value.toFixed(1)}°C`}
                />
                <Legend />
                <Area type="monotone" dataKey="scenario_optimista" stackId="1" stroke="#10b981" fill="#10b98133" name="Escenario Optimista (2°C)" />
                <Area type="monotone" dataKey="actual" stackId="1" stroke="#f97316" fill="#f9731633" name="Tendencia Actual (1.3°C)" />
                <Area type="monotone" dataKey="scenario_pesimista" stackId="1" stroke="#ef4444" fill="#ef444433" name="Escenario Pesimista (3.9°C)" />
              </AreaChart>
            </ResponsiveContainer>
            <div className="mt-4 grid md:grid-cols-3 gap-3 text-sm">
              <div className="p-2 bg-emerald-50 rounded text-emerald-900">
                <p className="font-semibold">Optimista</p>
                <p className="text-xs">+2°C con restauración</p>
              </div>
              <div className="p-2 bg-orange-50 rounded text-orange-900">
                <p className="font-semibold">Actual</p>
                <p className="text-xs">+1.3°C por año</p>
              </div>
              <div className="p-2 bg-red-50 rounded text-red-900">
                <p className="font-semibold">Pesimista</p>
                <p className="text-xs">+3.9°C sin intervención</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Impacto Proyectado */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
        <Card className="border-amber-200 bg-amber-50/30">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-amber-700" />
              Escenarios de Impacto (2026-2036)
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div className="p-4 border border-amber-200 rounded-lg bg-white">
                <h4 className="font-bold text-amber-900 mb-3">Escenario A 5 Años (2031)</h4>
                <ul className="space-y-2 text-sm text-amber-900">
                  <li>• Pérdida: 8-15% del humedal funcional</li>
                  <li>• Incremento: +0.8°C local</li>
                  <li>• Desaparición: Canales secundarios</li>
                  <li>• Riesgo: Colapso de microecosistemas</li>
                </ul>
              </div>
              <div className="p-4 border border-red-200 rounded-lg bg-white">
                <h4 className="font-bold text-red-900 mb-3">Escenario A 10 Años (2036)</h4>
                <ul className="space-y-2 text-sm text-red-900">
                  <li>• Pérdida: 25-40% del humedal</li>
                  <li>• Incremento: +2.2°C local</li>
                  <li>• Densificación urbana: 100% en zonas críticas</li>
                  <li>• Crítico: Desertificación parcial</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
};

export default ClimateImpactPanel;