import React, { useState } from 'react';
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { 
  Layout, 
  Palette, 
  Component, 
  FileText, 
  Square, 
  Smartphone,
  Monitor,
  Eye,
  Code
} from 'lucide-react';

type FrameType = 'wireframes' | 'prototype' | 'ui-kit' | 'docs';
type FrameView = 
  | '1_ProjectsList' 
  | '2_ProjectDetail' 
  | '3_BudgetTable' 
  | '4_CategorySummary' 
  | '5_Requisitions'
  | 'empty-states'
  | 'modals';

interface FrameNavigatorProps {
  currentFrame: FrameType;
  currentView: FrameView;
  wireframeMode: boolean;
  onFrameChange: (frame: FrameType) => void;
  onViewChange: (view: FrameView) => void;
  onWireframeModeToggle: () => void;
}

export default function FrameNavigator({
  currentFrame,
  currentView,
  wireframeMode,
  onFrameChange,
  onViewChange,
  onWireframeModeToggle
}: FrameNavigatorProps) {
  const frames = [
    { id: 'wireframes', label: 'Wireframes', icon: Square, description: 'Low-fi estructura' },
    { id: 'prototype', label: 'Prototype', icon: Smartphone, description: 'High-fi clickable' },
    { id: 'ui-kit', label: 'UI Kit', icon: Component, description: 'Design System' },
    { id: 'docs', label: 'Docs', icon: FileText, description: 'Guidelines' }
  ] as const;

  const views = [
    { id: '1_ProjectsList', label: '1. Projects List', description: 'Tabla de proyectos con filtros' },
    { id: '2_ProjectDetail', label: '2. Project Detail', description: 'Header + metadata + tabs' },
    { id: '3_BudgetTable', label: '3. Budget Table', description: 'Tabla ítems con desviaciones' },
    { id: '4_CategorySummary', label: '4. Category Summary', description: 'Cards + gráficas por categoría' },
    { id: '5_Requisitions', label: '5. Requisitions', description: 'Flujo de estados de compras' },
    { id: 'empty-states', label: 'Empty States', description: 'Estados vacíos' },
    { id: 'modals', label: 'Modals', description: 'Nuevos proyecto, adjuntos' }
  ] as const;

  return (
    <div className="border-b border-border bg-card">
      <div className="p-4">
        {/* Frame Selector */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <h2 className="text-lg font-semibold">Design System</h2>
            <Badge variant="outline">Ops OS BTL/Festivales</Badge>
          </div>
          
          <div className="flex items-center space-x-2">
            <Button
              variant={wireframeMode ? "default" : "outline"}
              size="sm"
              onClick={onWireframeModeToggle}
            >
              <Square className="h-4 w-4 mr-2" />
              Wireframe Mode
            </Button>
          </div>
        </div>

        {/* Frame Tabs */}
        <Tabs value={currentFrame} onValueChange={(value) => onFrameChange(value as FrameType)}>
          <TabsList className="grid w-full grid-cols-4">
            {frames.map((frame) => {
              const Icon = frame.icon;
              return (
                <TabsTrigger key={frame.id} value={frame.id} className="flex items-center space-x-2">
                  <Icon className="h-4 w-4" />
                  <span>{frame.label}</span>
                </TabsTrigger>
              );
            })}
          </TabsList>
        </Tabs>

        {/* View Selector - Only show for wireframes and prototype */}
        {(currentFrame === 'wireframes' || currentFrame === 'prototype') && (
          <div className="mt-4">
            <div className="flex items-center space-x-2 mb-2">
              <Monitor className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm font-medium text-muted-foreground">Frame Navigation</span>
            </div>
            
            <div className="flex flex-wrap gap-2">
              {views.map((view) => (
                <Button
                  key={view.id}
                  variant={currentView === view.id ? "default" : "outline"}
                  size="sm"
                  onClick={() => onViewChange(view.id as FrameView)}
                  className="text-xs"
                >
                  {view.label}
                </Button>
              ))}
            </div>
          </div>
        )}

        {/* Current Frame Description */}
        <div className="mt-4 p-3 bg-muted rounded-lg">
          <div className="flex items-center space-x-2">
            <Eye className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm font-medium">
              {currentFrame === 'wireframes' && 'Wireframes - Estructura y flujo sin colores'}
              {currentFrame === 'prototype' && 'Prototype - Versión interactiva con design tokens'}
              {currentFrame === 'ui-kit' && 'UI Kit - Componentes atómicos del design system'}
              {currentFrame === 'docs' && 'Documentación - Guidelines y mapa de navegación'}
            </span>
          </div>
          
          {(currentFrame === 'wireframes' || currentFrame === 'prototype') && (
            <div className="mt-2 text-xs text-muted-foreground">
              Vista actual: {views.find(v => v.id === currentView)?.description}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}