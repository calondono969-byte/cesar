import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  Area,
  AreaChart
} from 'recharts';
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  Target,
  Calendar,
  Users,
  Building,
  BarChart3,
  PieChart as PieChartIcon,
  Activity,
  Download,
  Filter
} from 'lucide-react';
import { mockProjects, mockBudgetItems, mockProviders } from '../data/mockData';

export default function Analytics() {
  const [selectedPeriod, setSelectedPeriod] = useState('6months');
  const [selectedMetric, setSelectedMetric] = useState('revenue');

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const formatCurrencyShort = (amount: number) => {
    if (amount >= 1000000000) {
      return `$${(amount / 1000000000).toFixed(1)}B`;
    } else if (amount >= 1000000) {
      return `$${(amount / 1000000).toFixed(1)}M`;
    }
    return formatCurrency(amount);
  };

  // Revenue by Month (mocked data)
  const monthlyRevenue = [
    { month: 'Ene', revenue: 350000000, projects: 2 },
    { month: 'Feb', revenue: 420000000, projects: 3 },
    { month: 'Mar', revenue: 280000000, projects: 2 },
    { month: 'Abr', revenue: 650000000, projects: 4 },
    { month: 'May', revenue: 580000000, projects: 3 },
    { month: 'Jun', revenue: 720000000, projects: 5 }
  ];

  // Budget vs Execution Analysis
  const budgetAnalysis = mockBudgetItems.map(item => ({
    id: item.id,
    category: item.category,
    planned: item.valuePlan,
    executed: item.valueExec,
    deviation: item.deviationAmount,
    deviationPct: item.deviationPct
  }));

  // Category Distribution
  const categoryData = mockBudgetItems.reduce((acc, item) => {
    const existing = acc.find(cat => cat.category === item.category);
    if (existing) {
      existing.value += item.clientBillingAmount;
      existing.count += 1;
    } else {
      acc.push({
        category: item.category,
        value: item.clientBillingAmount,
        count: 1
      });
    }
    return acc;
  }, [] as Array<{ category: string; value: number; count: number }>);

  // Project Status Distribution
  const statusData = mockProjects.reduce((acc, project) => {
    const existing = acc.find(s => s.status === project.projectStatus);
    if (existing) {
      existing.count += 1;
      existing.value += project.briefBudgetAmount;
    } else {
      acc.push({
        status: project.projectStatus,
        count: 1,
        value: project.briefBudgetAmount
      });
    }
    return acc;
  }, [] as Array<{ status: string; count: number; value: number }>);

  // Provider Performance
  const providerPerformance = mockProviders.map(provider => {
    const providerItems = mockBudgetItems.filter(item => item.providerId === provider.id);
    const totalValue = providerItems.reduce((sum, item) => sum + item.valueExec, 0);
    const avgDeviation = providerItems.length > 0 
      ? providerItems.reduce((sum, item) => sum + item.deviationPct, 0) / providerItems.length 
      : 0;
    
    return {
      name: provider.name,
      category: provider.category,
      totalValue,
      itemCount: providerItems.length,
      avgDeviation,
      rating: provider.rating,
      isPreferred: provider.isPreferred
    };
  }).filter(p => p.itemCount > 0);

  // Margin Analysis by Business Line
  const marginByLine = mockProjects.reduce((acc, project) => {
    const existing = acc.find(l => l.line === project.businessLine);
    if (existing) {
      existing.targetMargin = (existing.targetMargin + project.targetMargin) / 2;
      existing.actualMargin = (existing.actualMargin + project.actualMargin) / 2;
      existing.projectCount += 1;
    } else {
      acc.push({
        line: project.businessLine,
        targetMargin: project.targetMargin,
        actualMargin: project.actualMargin,
        projectCount: 1
      });
    }
    return acc;
  }, [] as Array<{ line: string; targetMargin: number; actualMargin: number; projectCount: number }>);

  const COLORS = ['#6F4AE6', '#2FB67E', '#E5484D', '#0A84FF', '#FF9500', '#AF52DE', '#FF2D92', '#5AC8FA'];

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Análisis y Métricas</h1>
          <p className="text-muted-foreground">
            Dashboard de análisis para la toma de decisiones basada en datos
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <select 
            value={selectedPeriod} 
            onChange={(e) => setSelectedPeriod(e.target.value)}
            className="border border-border rounded px-3 py-2 text-sm bg-background"
          >
            <option value="3months">Últimos 3 meses</option>
            <option value="6months">Últimos 6 meses</option>
            <option value="year">Último año</option>
          </select>
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Exportar reporte
          </Button>
        </div>
      </div>

      {/* Key Performance Indicators */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Facturación Total
            </CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">
              {formatCurrencyShort(monthlyRevenue.reduce((sum, m) => sum + m.revenue, 0))}
            </div>
            <p className="text-xs text-muted-foreground flex items-center">
              <TrendingUp className="h-3 w-3 mr-1 text-success" />
              +23% vs período anterior
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Margen Promedio
            </CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {(mockProjects.reduce((sum, p) => sum + p.actualMargin, 0) / mockProjects.length).toFixed(1)}%
            </div>
            <p className="text-xs text-muted-foreground flex items-center">
              <TrendingDown className="h-3 w-3 mr-1 text-destructive" />
              -2.1% vs objetivo
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Proyectos Activos
            </CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {mockProjects.filter(p => p.projectStatus === 'En ejecución').length}
            </div>
            <p className="text-xs text-muted-foreground">
              de {mockProjects.length} proyectos totales
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Eficiencia Ejecución
            </CardTitle>
            <BarChart3 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {(
                (mockBudgetItems.reduce((sum, item) => sum + item.valueExec, 0) / 
                 mockBudgetItems.reduce((sum, item) => sum + item.valuePlan, 0)) * 100
              ).toFixed(1)}%
            </div>
            <p className="text-xs text-muted-foreground">
              Ejecución vs planeado
            </p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="revenue" className="space-y-6">
        <TabsList>
          <TabsTrigger value="revenue">Ingresos</TabsTrigger>
          <TabsTrigger value="categories">Categorías</TabsTrigger>
          <TabsTrigger value="providers">Proveedores</TabsTrigger>
          <TabsTrigger value="margins">Márgenes</TabsTrigger>
          <TabsTrigger value="deviations">Desviaciones</TabsTrigger>
        </TabsList>

        <TabsContent value="revenue" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Ingresos Mensuales</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={monthlyRevenue}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis tickFormatter={(value) => formatCurrencyShort(value)} />
                    <Tooltip formatter={(value: number) => [formatCurrency(value), "Ingresos"]} />
                    <Area type="monotone" dataKey="revenue" stroke="#6F4AE6" fill="#6F4AE6" fillOpacity={0.3} />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Distribución por Estado de Proyecto</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={statusData}
                      cx="50%"
                      cy="50%"
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                      label={({ status, percent }) => `${status} ${(percent * 100).toFixed(0)}%`}
                    >
                      {statusData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value: number) => [formatCurrency(value), "Valor"]} />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="categories" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Análisis por Categoría</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={categoryData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="category" angle={-45} textAnchor="end" height={100} />
                  <YAxis tickFormatter={(value) => formatCurrencyShort(value)} />
                  <Tooltip formatter={(value: number) => [formatCurrency(value), "Valor"]} />
                  <Bar dataKey="value" fill="#6F4AE6" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {categoryData.slice(0, 3).map((cat, index) => (
              <Card key={cat.category}>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-medium text-sm">{cat.category}</h3>
                    <Badge variant="outline">{cat.count} ítems</Badge>
                  </div>
                  <div className="mt-2">
                    <div className="text-lg font-semibold">{formatCurrencyShort(cat.value)}</div>
                    <div className="text-xs text-muted-foreground">
                      {((cat.value / categoryData.reduce((sum, c) => sum + c.value, 0)) * 100).toFixed(1)}% del total
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="providers" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Rendimiento de Proveedores</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {providerPerformance.slice(0, 8).map((provider) => (
                  <div key={provider.name} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div>
                        <div className="flex items-center space-x-2">
                          <span className="font-medium">{provider.name}</span>
                          {provider.isPreferred && (
                            <Badge variant="default" className="text-xs">Preferido</Badge>
                          )}
                        </div>
                        <div className="text-sm text-muted-foreground">{provider.category}</div>
                      </div>
                    </div>
                    <div className="text-right space-y-1">
                      <div className="font-medium">{formatCurrencyShort(provider.totalValue)}</div>
                      <div className="text-xs text-muted-foreground">{provider.itemCount} ítems</div>
                    </div>
                    <div className="text-right">
                      <div className={`text-sm font-medium ${provider.avgDeviation >= 0 ? 'text-destructive' : 'text-success'}`}>
                        {provider.avgDeviation >= 0 ? '+' : ''}{provider.avgDeviation.toFixed(1)}%
                      </div>
                      <div className="text-xs text-muted-foreground">desviación</div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="margins" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Análisis de Márgenes por Línea de Negocio</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={marginByLine}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="line" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="targetMargin" fill="#E5E7EB" name="Margen Objetivo" />
                  <Bar dataKey="actualMargin" fill="#6F4AE6" name="Margen Real" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {marginByLine.map((line) => (
              <Card key={line.line}>
                <CardContent className="p-4">
                  <h3 className="font-medium text-sm mb-2">{line.line}</h3>
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs">
                      <span className="text-muted-foreground">Objetivo:</span>
                      <span>{line.targetMargin.toFixed(1)}%</span>
                    </div>
                    <div className="flex justify-between text-xs">
                      <span className="text-muted-foreground">Real:</span>
                      <span className={line.actualMargin >= line.targetMargin ? 'text-success' : 'text-destructive'}>
                        {line.actualMargin.toFixed(1)}%
                      </span>
                    </div>
                    <div className="flex justify-between text-xs">
                      <span className="text-muted-foreground">Proyectos:</span>
                      <span>{line.projectCount}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="deviations" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Análisis de Desviaciones Presupuestales</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={budgetAnalysis.filter(item => Math.abs(item.deviationPct) > 5)}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="category" />
                  <YAxis />
                  <Tooltip />
                  <Bar 
                    dataKey="deviationPct" 
                    fill={(entry: any) => entry.deviationPct >= 0 ? "#E5484D" : "#2FB67E"}
                    name="Desviación %"
                  />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-destructive">Mayores Sobrecostos</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {budgetAnalysis
                    .filter(item => item.deviation > 0)
                    .sort((a, b) => b.deviation - a.deviation)
                    .slice(0, 5)
                    .map((item) => (
                      <div key={item.id} className="flex items-center justify-between p-2 border-l-4 border-destructive">
                        <div>
                          <div className="font-medium text-sm">{item.category}</div>
                          <div className="text-xs text-muted-foreground">+{item.deviationPct.toFixed(1)}%</div>
                        </div>
                        <div className="text-right">
                          <div className="text-destructive font-medium">
                            {formatCurrencyShort(item.deviation)}
                          </div>
                        </div>
                      </div>
                    ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-success">Mayores Ahorros</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {budgetAnalysis
                    .filter(item => item.deviation < 0)
                    .sort((a, b) => a.deviation - b.deviation)
                    .slice(0, 5)
                    .map((item) => (
                      <div key={item.id} className="flex items-center justify-between p-2 border-l-4 border-success">
                        <div>
                          <div className="font-medium text-sm">{item.category}</div>
                          <div className="text-xs text-muted-foreground">{item.deviationPct.toFixed(1)}%</div>
                        </div>
                        <div className="text-right">
                          <div className="text-success font-medium">
                            {formatCurrencyShort(Math.abs(item.deviation))}
                          </div>
                        </div>
                      </div>
                    ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}