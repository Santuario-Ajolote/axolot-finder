import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Leaf, Users, TrendingUp, Droplet } from 'lucide-react';

export default function ChinampaStatsPanel({ project, stats, parcels }) {
  // Calculate price growth projection
  const projectionData = [];
  for (let month = 0; month <= 12; month++) {
    projectionData.push({
      month: month,
      price: Math.round(project.base_price * Math.pow(1.03, month)),
      monthLabel: month === 0 ? 'Hoy' : `Mes ${month}`
    });
  }

  // Calculate revenue if all parcels sold
  const totalPotentialRevenue = project.base_price * project.total_parcels;
  const currentRevenue = stats.totalRevenue;
  const revenuePercentage = (currentRevenue / totalPotentialRevenue) * 100;

  return (
    <div className="space-y-6">
      {/* Main Stats Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="border-primary/20">
          <CardContent className="pt-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs text-muted-foreground font-semibold mb-2">PARCELAS VENDIDAS</p>
                <div className="text-3xl font-bold text-primary">{stats.parcelsOwned}</div>
                <p className="text-xs text-muted-foreground mt-2">de {project.total_parcels} totales</p>
              </div>
              <Users className="w-8 h-8 text-primary/20" />
            </div>
            <Progress value={stats.completionPercentage} className="mt-4" />
            <p className="text-xs text-muted-foreground mt-2">{Math.round(stats.completionPercentage)}% completado</p>
          </CardContent>
        </Card>

        <Card className="border-accent/20">
          <CardContent className="pt-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs text-muted-foreground font-semibold mb-2">PARCELAS DISPONIBLES</p>
                <div className="text-3xl font-bold text-accent">{stats.parcelsAvailable}</div>
                <p className="text-xs text-muted-foreground mt-2">por adquirir</p>
              </div>
              <Leaf className="w-8 h-8 text-accent/20" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-emerald-500/20">
          <CardContent className="pt-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs text-muted-foreground font-semibold mb-2">INGRESOS TOTALES</p>
                <div className="text-3xl font-bold text-emerald-600">{currentRevenue.toLocaleString()}</div>
                <p className="text-xs text-muted-foreground mt-2">Ajolopesos recaudados</p>
              </div>
              <TrendingUp className="w-8 h-8 text-emerald-600/20" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-blue-500/20">
          <CardContent className="pt-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs text-muted-foreground font-semibold mb-2">ÁREA PROTEGIDA</p>
                <div className="text-3xl font-bold text-blue-600">{stats.protectedArea.toLocaleString()}</div>
                <p className="text-xs text-muted-foreground mt-2">metros cuadrados</p>
              </div>
              <Droplet className="w-8 h-8 text-blue-600/20" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Price Growth Projection */}
      <Card className="border-primary/20">
        <CardHeader className="bg-primary/5">
          <CardTitle className="text-lg">Proyección de Crecimiento de Precios (12 meses)</CardTitle>
        </CardHeader>
        <CardContent className="pt-6">
          <div className="w-full h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={projectionData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis 
                  dataKey="monthLabel" 
                  stroke="hsl(var(--muted-foreground))"
                  style={{ fontSize: '12px' }}
                />
                <YAxis 
                  stroke="hsl(var(--muted-foreground))"
                  style={{ fontSize: '12px' }}
                />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: 'hsl(var(--card))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '8px'
                  }}
                  formatter={(value) => `${value.toLocaleString()} 🫧`}
                />
                <Legend />
                <Line 
                  type="monotone" 
                  dataKey="price" 
                  stroke="hsl(var(--primary))" 
                  name="Precio por Parcela"
                  strokeWidth={3}
                  dot={{ fill: 'hsl(var(--primary))', r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
          
          <div className="grid grid-cols-3 gap-4 mt-6 p-4 bg-secondary/20 rounded-lg">
            <div>
              <p className="text-xs text-muted-foreground mb-1">Precio Inicial</p>
              <p className="text-lg font-bold text-primary">{project.base_price.toLocaleString()} 🫧</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground mb-1">Crecimiento Mensual</p>
              <p className="text-lg font-bold text-accent">{(project.monthly_growth_rate * 100).toFixed(1)}%</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground mb-1">Precio en 12 meses</p>
              <p className="text-lg font-bold text-emerald-600">
                {Math.round(project.base_price * Math.pow(1.03, 12)).toLocaleString()} 🫧
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Revenue vs Capacity */}
      <Card className="border-emerald-500/20">
        <CardHeader className="bg-emerald-50 dark:bg-emerald-950/20">
          <CardTitle className="text-lg">Recaudación de Fondos</CardTitle>
        </CardHeader>
        <CardContent className="pt-6">
          <div className="space-y-4">
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-semibold">Ingresos Actuales</span>
                <span className="text-sm text-muted-foreground">
                  {currentRevenue.toLocaleString()} / {totalPotentialRevenue.toLocaleString()} 🫧
                </span>
              </div>
              <Progress value={revenuePercentage} />
              <p className="text-xs text-muted-foreground mt-2">{Math.round(revenuePercentage)}% de capacidad</p>
            </div>

            <div className="grid grid-cols-2 gap-4 p-4 bg-secondary/20 rounded-lg">
              <div>
                <p className="text-xs text-muted-foreground mb-2">Fondos Destinados a Conservación</p>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Restauración ecológica:</span>
                    <strong>35%</strong>
                  </div>
                  <div className="flex justify-between">
                    <span>Infraestructura:</span>
                    <strong>25%</strong>
                  </div>
                  <div className="flex justify-between">
                    <span>Monitoreo científico:</span>
                    <strong>20%</strong>
                  </div>
                  <div className="flex justify-between">
                    <span>Vigilancia comunitaria:</span>
                    <strong>20%</strong>
                  </div>
                </div>
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-2">Inversión Acumulada</p>
                <div className="space-y-2 text-sm">
                  <div>
                    <strong className="text-emerald-600">${(currentRevenue * 0.35).toLocaleString()}</strong>
                    <span className="text-muted-foreground"> en conservación</span>
                  </div>
                  <div>
                    <strong className="text-blue-600">${(currentRevenue * 0.25).toLocaleString()}</strong>
                    <span className="text-muted-foreground"> en infraestructura</span>
                  </div>
                  <div>
                    <strong className="text-primary">${(currentRevenue * 0.20).toLocaleString()}</strong>
                    <span className="text-muted-foreground"> en ciencia</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}