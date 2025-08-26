import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Input } from "./ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Calendar } from "./ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { 
  FileText, 
  Download, 
  Calendar as CalendarIcon,
  Filter,
  TrendingUp,
  DollarSign,
  BarChart3,
  PieChart,
  Users,
  Building,
  Eye,
  Clock,
  CheckCircle,
  AlertTriangle,
  Settings
} from 'lucide-react';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import { mockProjects, mockBudgetItems, mockProviders } from '../data/mockData';

interface ReportTemplate {
  id: string;
  name: string;
  description: string;
  category: 'financial' | 'operational' | 'strategic' | 'compliance';
  icon: React.ReactNode;
  frequency: string;
  lastGenerated?: string;
  status: 'active' | 'draft' | 'scheduled';
}

export default function Reports() {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const [selectedTemplate, setSelectedTemplate] = useState<string>('');
  const [selectedPeriod, setSelectedPeriod] = useState('month');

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

  const reportTemplates: ReportTemplate[] = [
    {
      id: 'financial-summary',
      name: 'Resumen Financiero',
      description: 'Análisis completo de ingresos, costos, márgenes y rentabilidad',
      category: 'financial',
      icon: <DollarSign className="h-4 w-4" />,
      frequency: 'Mensual',
      lastGenerated: '2024-01-28',
      status: 'active'
    },
    {
      id: 'project-performance',
      name: 'Rendimiento de Proyectos',
      description: 'Estado de proyectos, cumplimiento de deadlines y KPIs',
      category: 'operational',
      icon: <BarChart3 className="h-4 w-4" />,
      frequency: 'Semanal',
      lastGenerated: '2024-01-26',
      status: 'active'
    },
    {
      id: 'budget-deviation',
      name: 'Análisis de Desviaciones',
      description: 'Detalle de sobrecostos y ahorros por categoría y proveedor',
      category: 'financial',
      icon: <TrendingUp className="h-4 w-4" />,
      frequency: 'Quincenal',
      lastGenerated: '2024-01-20',
      status: 'active'
    },
    {
      id: 'provider-analysis',
      name: 'Evaluación de Proveedores',
      description: 'Performance, calificaciones y recomendaciones de proveedores',
      category: 'operational',
      icon: <Building className="h-4 w-4" />,
      frequency: 'Trimestral',
      lastGenerated: '2024-01-15',
      status: 'active'
    },
    {
      id: 'category-breakdown',
      name: 'Desglose por Categoría',
      description: 'Análisis detallado de gastos y performance por categoría',
      category: 'financial',
      icon: <PieChart className="h-4 w-4" />,
      frequency: 'Mensual',
      lastGenerated: '2024-01-25',
      status: 'active'
    },
    {
      id: 'executive-dashboard',
      name: 'Dashboard Ejecutivo',
      description: 'Resumen ejecutivo con métricas clave y tendencias',
      category: 'strategic',
      icon: <Eye className="h-4 w-4" />,
      frequency: 'Mensual',
      status: 'draft'
    },
    {
      id: 'compliance-report',
      name: 'Reporte de Cumplimiento',
      description: 'Cumplimiento de políticas internas y regulaciones',
      category: 'compliance',
      icon: <CheckCircle className="h-4 w-4" />,
      frequency: 'Trimestral',
      status: 'scheduled'
    },
    {
      id: 'client-presentation',
      name: 'Presentación Cliente',
      description: 'Reporte customizado para presentación a clientes',
      category: 'strategic',
      icon: <Users className="h-4 w-4" />,
      frequency: 'Ad-hoc',
      status: 'active'
    }
  ];

  const getCategoryColor = (category: string) => {
    const colors = {
      'financial': 'bg-green-500 text-white',
      'operational': 'bg-blue-500 text-white',
      'strategic': 'bg-purple-500 text-white',
      'compliance': 'bg-orange-500 text-white'
    };
    return colors[category as keyof typeof colors] || 'bg-gray-500 text-white';
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return <Badge className="bg-success text-success-foreground">Activo</Badge>;
      case 'draft':
        return <Badge variant="secondary">Borrador</Badge>;
      case 'scheduled':
        return <Badge className="bg-warning text-warning-foreground">Programado</Badge>;
      default:
        return <Badge variant="outline">Desconocido</Badge>;
    }
  };

  const quickReports = [
    {
      id: 'current-month',
      name: 'Resumen Mes Actual',
      description: 'Estado financiero y operacional del mes en curso',
      estimatedTime: '2 min'
    },
    {
      id: 'active-projects',
      name: 'Proyectos Activos',
      description: 'Lista y estado de todos los proyectos en ejecución',
      estimatedTime: '1 min'
    },
    {
      id: 'budget-alerts',
      name: 'Alertas Presupuestales',
      description: 'Ítems con desviaciones significativas',
      estimatedTime: '30 seg'
    },
    {
      id: 'provider-performance',
      name: 'Top Proveedores',
      description: 'Ranking de proveedores por performance',
      estimatedTime: '1 min'
    }
  ];

  const scheduledReports = [
    {
      name: 'Reporte Financiero Mensual',
      nextRun: '2024-02-01',
      recipients: ['maria.gonzalez@empresa.com', 'carlos.ruiz@empresa.com'],
      status: 'scheduled'
    },
    {
      name: 'Dashboard Ejecutivo',
      nextRun: '2024-02-05',
      recipients: ['direccion@empresa.com'],
      status: 'scheduled'
    },
    {
      name: 'Análisis de Proveedores',
      nextRun: '2024-02-15',
      recipients: ['compras@empresa.com'],
      status: 'scheduled'
    }
  ];

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Sistema de Reportes</h1>
          <p className="text-muted-foreground">
            Genera reportes automáticos y análisis personalizados
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <Button variant="outline">
            <Settings className="h-4 w-4 mr-2" />
            Configurar
          </Button>
          <Button>
            <FileText className="h-4 w-4 mr-2" />
            Nuevo reporte
          </Button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <FileText className="h-4 w-4 text-blue-500" />
              <span className="text-sm text-muted-foreground">Reportes Activos</span>
            </div>
            <div className="text-2xl font-semibold mt-1 text-blue-500">
              {reportTemplates.filter(r => r.status === 'active').length}
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Clock className="h-4 w-4 text-orange-500" />
              <span className="text-sm text-muted-foreground">Programados</span>
            </div>
            <div className="text-2xl font-semibold mt-1 text-orange-500">
              {scheduledReports.length}
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Download className="h-4 w-4 text-green-500" />
              <span className="text-sm text-muted-foreground">Generados este mes</span>
            </div>
            <div className="text-2xl font-semibold mt-1 text-green-500">
              47
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Users className="h-4 w-4 text-purple-500" />
              <span className="text-sm text-muted-foreground">Usuarios suscritos</span>
            </div>
            <div className="text-2xl font-semibold mt-1 text-purple-500">
              12
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="templates" className="space-y-6">
        <TabsList>
          <TabsTrigger value="templates">Plantillas de Reportes</TabsTrigger>
          <TabsTrigger value="quick">Reportes Rápidos</TabsTrigger>
          <TabsTrigger value="scheduled">Reportes Programados</TabsTrigger>
          <TabsTrigger value="custom">Reporte Personalizado</TabsTrigger>
        </TabsList>

        <TabsContent value="templates" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reportTemplates.map((template) => (
              <Card key={template.id} className="hover:shadow-md transition-shadow">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center space-x-2">
                      {template.icon}
                      <CardTitle className="text-base">{template.name}</CardTitle>
                    </div>
                    {getStatusBadge(template.status)}
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground">
                    {template.description}
                  </p>
                  
                  <div className="flex items-center justify-between text-xs">
                    <Badge className={getCategoryColor(template.category)} variant="outline">
                      {template.category}
                    </Badge>
                    <span className="text-muted-foreground">{template.frequency}</span>
                  </div>
                  
                  {template.lastGenerated && (
                    <div className="text-xs text-muted-foreground">
                      Último: {format(new Date(template.lastGenerated), 'dd/MM/yyyy', { locale: es })}
                    </div>
                  )}
                  
                  <div className="flex space-x-2">
                    <Button size="sm" className="flex-1">
                      <Download className="h-3 w-3 mr-1" />
                      Generar
                    </Button>
                    <Button size="sm" variant="outline">
                      <Eye className="h-3 w-3" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="quick" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Reportes Rápidos</CardTitle>
              <p className="text-sm text-muted-foreground">
                Genera reportes instantáneos con un solo clic
              </p>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {quickReports.map((report) => (
                  <div key={report.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50">
                    <div className="space-y-1">
                      <h4 className="font-medium">{report.name}</h4>
                      <p className="text-sm text-muted-foreground">{report.description}</p>
                      <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                        <Clock className="h-3 w-3" />
                        <span>{report.estimatedTime}</span>
                      </div>
                    </div>
                    <Button size="sm">
                      <Download className="h-3 w-3 mr-1" />
                      Generar
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="scheduled" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Reportes Programados</CardTitle>
              <p className="text-sm text-muted-foreground">
                Reportes que se generan automáticamente según programación
              </p>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {scheduledReports.map((report, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="space-y-1">
                      <h4 className="font-medium">{report.name}</h4>
                      <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                        <div className="flex items-center space-x-1">
                          <CalendarIcon className="h-3 w-3" />
                          <span>Próximo: {format(new Date(report.nextRun), 'dd/MM/yyyy', { locale: es })}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Users className="h-3 w-3" />
                          <span>{report.recipients.length} destinatarios</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge className="bg-success text-success-foreground">Activo</Badge>
                      <Button size="sm" variant="outline">
                        Editar
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="custom" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Reporte Personalizado</CardTitle>
              <p className="text-sm text-muted-foreground">
                Crea un reporte personalizado seleccionando métricas específicas
              </p>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium">Período de Análisis</label>
                    <select 
                      value={selectedPeriod} 
                      onChange={(e) => setSelectedPeriod(e.target.value)}
                      className="w-full mt-1 border border-border rounded px-3 py-2 text-sm bg-background"
                    >
                      <option value="week">Última semana</option>
                      <option value="month">Último mes</option>
                      <option value="quarter">Último trimestre</option>
                      <option value="year">Último año</option>
                      <option value="custom">Personalizado</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-sm font-medium">Fecha específica</label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button variant="outline" className="w-full justify-start text-left font-normal mt-1">
                          <CalendarIcon className="mr-2 h-4 w-4" />
                          {selectedDate ? format(selectedDate, "PPP", { locale: es }) : "Seleccionar fecha"}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0">
                        <Calendar
                          mode="single"
                          selected={selectedDate}
                          onSelect={setSelectedDate}
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>
                  </div>

                  <div>
                    <label className="text-sm font-medium">Filtros</label>
                    <div className="space-y-2 mt-1">
                      <div className="flex items-center space-x-2">
                        <input type="checkbox" id="active-projects" />
                        <label htmlFor="active-projects" className="text-sm">Solo proyectos activos</label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <input type="checkbox" id="preferred-providers" />
                        <label htmlFor="preferred-providers" className="text-sm">Solo proveedores preferidos</label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <input type="checkbox" id="critical-deviations" />
                        <label htmlFor="critical-deviations" className="text-sm">Solo desviaciones críticas</label>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium">Métricas a incluir</label>
                    <div className="grid grid-cols-2 gap-2 mt-1">
                      {[
                        'Ingresos totales',
                        'Costos por categoría',
                        'Márgenes por proyecto',
                        'Desviaciones presupuestales',
                        'Performance de proveedores',
                        'Estado de proyectos',
                        'Análisis de tendencias',
                        'Recomendaciones'
                      ].map((metric) => (
                        <div key={metric} className="flex items-center space-x-2">
                          <input type="checkbox" id={metric} defaultChecked />
                          <label htmlFor={metric} className="text-xs">{metric}</label>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="text-sm font-medium">Formato de salida</label>
                    <select className="w-full mt-1 border border-border rounded px-3 py-2 text-sm bg-background">
                      <option value="pdf">PDF</option>
                      <option value="excel">Excel</option>
                      <option value="powerpoint">PowerPoint</option>
                      <option value="html">HTML</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="flex justify-end space-x-3">
                <Button variant="outline">
                  Vista previa
                </Button>
                <Button>
                  <Download className="h-4 w-4 mr-2" />
                  Generar reporte
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}