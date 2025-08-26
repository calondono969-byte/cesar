import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { 
  DollarSign, 
  TrendingUp, 
  TrendingDown, 
  Users, 
  Building, 
  Calendar,
  AlertTriangle,
  CheckCircle,
  Clock,
  Target,
  BarChart3,
  Activity,
  FileText,
  Plus
} from 'lucide-react';
import { mockProjects, mockBudgetItems, mockProviders, mockRequisitions } from '../data/mockData';
import StatusBadge from './StatusBadge';

export default function Dashboard() {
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

  // Calculate key metrics
  const activeProjects = mockProjects.filter(p => p.projectStatus === 'En ejecución');
  const totalBudget = mockBudgetItems.reduce((sum, item) => sum + item.clientBillingAmount, 0);
  const totalExecuted = mockBudgetItems.reduce((sum, item) => sum + item.valueExec, 0);
  const totalDeviation = mockBudgetItems.reduce((sum, item) => sum + item.deviationAmount, 0);
  const averageMargin = mockProjects.reduce((sum, p) => sum + p.actualMargin, 0) / mockProjects.length;
  const pendingRequisitions = mockRequisitions.filter(r => r.status === 'Pendiente').length;
  const preferredProviders = mockProviders.filter(p => p.isPreferred).length;

  // Project status distribution
  const statusDistribution = mockProjects.reduce((acc, project) => {
    acc[project.projectStatus] = (acc[project.projectStatus] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  // General status distribution
  const generalStatusDistribution = mockProjects.reduce((acc, project) => {
    acc[project.generalStatus] = (acc[project.generalStatus] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  // Recent activity
  const recentProjects = mockProjects.slice(0, 5);
  const criticalItems = mockBudgetItems.filter(item => Math.abs(item.deviationPct) > 10);

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Dashboard</h1>
          <p className="text-muted-foreground">
            Resumen general de proyectos BTL y festivales
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <Button variant="outline">
            <FileText className="h-4 w-4 mr-2" />
            Generar reporte
          </Button>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Nuevo proyecto
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Proyectos Activos
            </CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">{activeProjects.length}</div>
            <p className="text-xs text-muted-foreground">
              de {mockProjects.length} proyectos totales
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Facturación Total
            </CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-success">{formatCurrencyShort(totalBudget)}</div>
            <p className="text-xs text-muted-foreground">
              +12% vs mes anterior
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
            <div className="text-2xl font-bold">{averageMargin.toFixed(1)}%</div>
            <div className="flex items-center space-x-1 text-xs">
              {averageMargin > 20 ? (
                <TrendingUp className="h-3 w-3 text-success" />
              ) : (
                <TrendingDown className="h-3 w-3 text-destructive" />
              )}
              <span className={averageMargin > 20 ? 'text-success' : 'text-destructive'}>
                {averageMargin > 20 ? 'Sobre objetivo' : 'Bajo objetivo'}
              </span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Desviación Total
            </CardTitle>
            <BarChart3 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold ${totalDeviation >= 0 ? 'text-destructive' : 'text-success'}`}>
              {formatCurrencyShort(Math.abs(totalDeviation))}
            </div>
            <p className="text-xs text-muted-foreground">
              {totalDeviation >= 0 ? 'Sobrecosto' : 'Ahorro'} presupuestal
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Project Status Overview */}
        <Card className="col-span-2">
          <CardHeader>
            <CardTitle>Estado de Proyectos</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Tabs defaultValue="project-status">
              <TabsList>
                <TabsTrigger value="project-status">Estado Proyecto</TabsTrigger>
                <TabsTrigger value="general-status">Estado General</TabsTrigger>
              </TabsList>
              
              <TabsContent value="project-status" className="space-y-4">
                {Object.entries(statusDistribution).map(([status, count]) => (
                  <div key={status} className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <StatusBadge status={status} type="project" />
                      <span className="text-sm">{status}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-32">
                        <Progress value={(count / mockProjects.length) * 100} className="h-2" />
                      </div>
                      <span className="text-sm font-medium w-8">{count}</span>
                    </div>
                  </div>
                ))}
              </TabsContent>

              <TabsContent value="general-status" className="space-y-4">
                {Object.entries(generalStatusDistribution).slice(0, 6).map(([status, count]) => (
                  <div key={status} className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <StatusBadge status={status} type="general" />
                      <span className="text-sm">{status}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-32">
                        <Progress value={(count / mockProjects.length) * 100} className="h-2" />
                      </div>
                      <span className="text-sm font-medium w-8">{count}</span>
                    </div>
                  </div>
                ))}
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>

        {/* Quick Stats */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Alertas y Notificaciones</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between p-2 rounded-lg bg-destructive/10">
                <div className="flex items-center space-x-2">
                  <AlertTriangle className="h-4 w-4 text-destructive" />
                  <span className="text-sm">Desviaciones críticas</span>
                </div>
                <Badge variant="destructive">{criticalItems.length}</Badge>
              </div>

              <div className="flex items-center justify-between p-2 rounded-lg bg-warning/10">
                <div className="flex items-center space-x-2">
                  <Clock className="h-4 w-4 text-warning" />
                  <span className="text-sm">Requisiciones pendientes</span>
                </div>
                <Badge className="bg-warning text-warning-foreground">{pendingRequisitions}</Badge>
              </div>

              <div className="flex items-center justify-between p-2 rounded-lg bg-success/10">
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-4 w-4 text-success" />
                  <span className="text-sm">Proveedores preferidos</span>
                </div>
                <Badge className="bg-success text-success-foreground">{preferredProviders}</Badge>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Métricas del Sistema</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Total proveedores</span>
                <span className="font-medium">{mockProviders.length}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Ítems presupuestales</span>
                <span className="font-medium">{mockBudgetItems.length}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Requisiciones totales</span>
                <span className="font-medium">{mockRequisitions.length}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Ejecución promedio</span>
                <span className="font-medium">
                  {((totalExecuted / mockBudgetItems.reduce((sum, item) => sum + item.valuePlan, 0)) * 100).toFixed(1)}%
                </span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Recent Projects & Critical Items */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Proyectos Recientes</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentProjects.map((project) => (
                <div key={project.id} className="flex items-center justify-between p-3 rounded-lg border">
                  <div className="space-y-1">
                    <p className="font-medium text-sm">{project.name}</p>
                    <div className="flex items-center space-x-2">
                      <span className="text-xs text-muted-foreground">{project.client.name}</span>
                      <StatusBadge status={project.projectStatus} type="project" />
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium">{formatCurrencyShort(project.briefBudgetAmount)}</p>
                    <p className="text-xs text-muted-foreground">{project.city}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <AlertTriangle className="h-4 w-4 text-destructive" />
              <span>Desviaciones Críticas</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {criticalItems.slice(0, 5).map((item) => (
                <div key={item.id} className="flex items-center justify-between p-3 rounded-lg border border-destructive/20">
                  <div className="space-y-1">
                    <p className="font-medium text-sm">{item.resource}</p>
                    <div className="flex items-center space-x-2">
                      <Badge className="text-xs">{item.category}</Badge>
                      <span className="text-xs text-muted-foreground">{item.itemDetail.substring(0, 30)}...</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={`text-sm font-medium ${item.deviationAmount >= 0 ? 'text-destructive' : 'text-success'}`}>
                      {item.deviationPct >= 0 ? '+' : ''}{item.deviationPct.toFixed(1)}%
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {formatCurrencyShort(Math.abs(item.deviationAmount))}
                    </p>
                  </div>
                </div>
              ))}
              {criticalItems.length === 0 && (
                <div className="text-center py-8">
                  <CheckCircle className="h-8 w-8 text-success mx-auto mb-2" />
                  <p className="text-sm text-muted-foreground">No hay desviaciones críticas</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}