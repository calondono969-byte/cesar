import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { Separator } from "../ui/separator";
import { 
  ArrowRight, 
  FileText, 
  Layout, 
  Table, 
  BarChart, 
  ShoppingCart,
  AlertCircle
} from 'lucide-react';

export default function Documentation() {
  const navigationMap = [
    {
      id: '1_ProjectsList',
      name: 'Projects List',
      description: 'Tabla de proyectos con filtros avanzados',
      icon: Table,
      flows: ['2_ProjectDetail']
    },
    {
      id: '2_ProjectDetail',
      name: 'Project Detail',
      description: 'Header + metadata + tabs de proyecto',
      icon: Layout,
      flows: ['3_BudgetTable', '5_Requisitions']
    },
    {
      id: '3_BudgetTable',
      name: 'Budget Table',
      description: 'Tabla de ítems con análisis de desviaciones',
      icon: Table,
      flows: ['4_CategorySummary']
    },
    {
      id: '4_CategorySummary',
      name: 'Category Summary',
      description: 'Cards + gráficas por categoría',
      icon: BarChart,
      flows: []
    },
    {
      id: '5_Requisitions',
      name: 'Requisitions',
      description: 'Flujo de estados de compras',
      icon: ShoppingCart,
      flows: []
    }
  ];

  const componentGuidelines = [
    {
      component: 'Buttons',
      usage: 'Usar Primary para acciones principales, Outline para secundarias, Ghost para navegación',
      examples: ['Nuevo proyecto (Primary)', 'Exportar CSV (Outline)', 'Ver más (Ghost)']
    },
    {
      component: 'Status Badges',
      usage: 'Colores específicos para cada tipo de estado. No intercambiar colores entre categorías',
      examples: ['PEP: Gris→Azul→Violeta→Ámbar→Verde', 'Desviación: Verde(ahorro)→Gris(neutro)→Rojo(sobrecosto)']
    },
    {
      component: 'Tables',
      usage: 'Scroll horizontal permitido. Columnas editables con hover states',
      examples: ['Selector de columnas visibles', 'Filtros contextuales', 'Acciones por fila']
    },
    {
      component: 'Cards',
      usage: 'Para resúmenes y métricas. Incluir título y valor numérico cuando aplique',
      examples: ['Resumen presupuestario', 'Métricas por categoría', 'Estados de proyecto']
    }
  ];

  const upcomingSprints = [
    'Conectar frames con prototype navegable',
    'Implementar estados vacíos (empty states)',
    'Crear modales para Nuevo Proyecto y adjuntos',
    'Añadir micro-interacciones y transiciones',
    'Validar responsive behavior en tablet'
  ];

  return (
    <div className="p-6 space-y-8">
      {/* Navigation Map */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Layout className="h-5 w-5" />
            <span>Mapa de Navegación</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {navigationMap.map((frame, index) => {
              const Icon = frame.icon;
              return (
                <div key={frame.id}>
                  <div className="flex items-center space-x-4 p-4 border border-border rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                        <Icon className="h-5 w-5 text-primary-foreground" />
                      </div>
                      <div>
                        <h4 className="font-medium">{frame.name}</h4>
                        <p className="text-sm text-muted-foreground">{frame.description}</p>
                      </div>
                    </div>
                    
                    {frame.flows.length > 0 && (
                      <div className="flex items-center space-x-2 ml-auto">
                        <ArrowRight className="h-4 w-4 text-muted-foreground" />
                        <div className="flex space-x-2">
                          {frame.flows.map(flowId => {
                            const targetFrame = navigationMap.find(f => f.id === flowId);
                            return (
                              <Badge key={flowId} variant="outline" className="text-xs">
                                {targetFrame?.name}
                              </Badge>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                  
                  {index < navigationMap.length - 1 && (
                    <div className="flex justify-center py-2">
                      <ArrowRight className="h-4 w-4 text-muted-foreground" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Component Guidelines */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <FileText className="h-5 w-5" />
            <span>Guidelines de Componentes</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {componentGuidelines.map((guideline, index) => (
              <div key={guideline.component}>
                <div className="flex items-start space-x-4">
                  <div className="w-20 font-medium text-sm">{guideline.component}</div>
                  <div className="flex-1">
                    <p className="text-sm mb-2">{guideline.usage}</p>
                    <div className="space-y-1">
                      {guideline.examples.map((example, i) => (
                        <Badge key={i} variant="outline" className="mr-2 text-xs">
                          {example}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
                {index < componentGuidelines.length - 1 && <Separator className="mt-4" />}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Design Specifications */}
      <Card>
        <CardHeader>
          <CardTitle>Especificaciones de Diseño</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-medium mb-3">Grid & Layout</h4>
              <ul className="space-y-2 text-sm">
                <li>• Desktop-first: 1440×900px</li>
                <li>• Grid de 12 columnas</li>
                <li>• Gutter: 24px</li>
                <li>• Padding containers: 24px</li>
                <li>• Radius: 10px</li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-medium mb-3">Spacing</h4>
              <ul className="space-y-2 text-sm">
                <li>• Elementos relacionados: 16px</li>
                <li>• Secciones: 24px</li>
                <li>• Cards padding: 24px</li>
                <li>• Table cells: 12px</li>
                <li>• Button padding: 12px 24px</li>
              </ul>
            </div>

            <div>
              <h4 className="font-medium mb-3">Typography</h4>
              <ul className="space-y-2 text-sm">
                <li>• Font: Inter (Google Fonts)</li>
                <li>• Scale: 12/14/16/20/24/32px</li>
                <li>• Line height: 120%–140%</li>
                <li>• Weights: 400, 500, 600, 700</li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-medium mb-3">Interactions</h4>
              <ul className="space-y-2 text-sm">
                <li>• Hover: reducir opacity 90%</li>
                <li>• Active: scale 98%</li>
                <li>• Focus: ring 2px primary</li>
                <li>• Transitions: 150ms ease</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Upcoming Sprints */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <AlertCircle className="h-5 w-5" />
            <span>Próximos Sprints</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {upcomingSprints.map((item, index) => (
              <div key={index} className="flex items-center space-x-3">
                <div className="w-6 h-6 bg-muted rounded-full flex items-center justify-center text-xs font-medium">
                  {index + 1}
                </div>
                <span className="text-sm">{item}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* File Organization */}
      <Card>
        <CardHeader>
          <CardTitle>Organización de Archivos</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="bg-muted p-4 rounded-lg font-mono text-sm">
            <div>📁 /components</div>
            <div className="ml-4">📁 /wireframes (low-fi versions)</div>
            <div className="ml-4">📁 /ui-kit (atomic components)</div>
            <div className="ml-4">📁 /docs (documentation)</div>
            <div className="ml-4">📄 Layout.tsx</div>
            <div className="ml-4">📄 ProjectsList.tsx (1_)</div>
            <div className="ml-4">📄 ProjectDetail.tsx (2_)</div>
            <div className="ml-4">📄 BudgetTable.tsx (3_)</div>
            <div className="ml-4">📄 CategorySummary.tsx (4_)</div>
            <div className="ml-4">📄 RequisitionsList.tsx (5_)</div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}