import React, { useState } from 'react';
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Separator } from "./ui/separator";
import StatusBadge from "./StatusBadge";
import BudgetTable from "./BudgetTable";
import CategorySummary from "./CategorySummary";
import RequisitionsList from "./RequisitionsList";
import FinancialSummary from "./FinancialSummary";
import ClientPresentation from "./ClientPresentation";
import ExcelImportModal from "./ExcelImportModal";
import { 
  ArrowLeft, 
  Edit, 
  Plus, 
  ShoppingCart,
  MapPin,
  User,
  Target,
  Calendar,
  Upload,
  DollarSign,
  FileText,
  Presentation
} from 'lucide-react';
import { Project, BudgetItem } from '../types';
import { mockBudgetItems } from '../data/mockData';

interface ProjectDetailProps {
  project: Project;
  onBack: () => void;
}

export default function ProjectDetail({ project, onBack }: ProjectDetailProps) {
  const [activeTab, setActiveTab] = useState('budget');
  
  const projectBudgetItems = mockBudgetItems.filter(item => item.projectId === project.id);
  
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const calculateTotals = (items: BudgetItem[]) => {
    const totalPlan = items.reduce((sum, item) => sum + item.valuePlan, 0);
    const totalExec = items.reduce((sum, item) => sum + item.valueExec, 0);
    const totalClientBilling = items.reduce((sum, item) => sum + item.clientBillingAmount, 0);
    const totalDeviation = totalExec - totalPlan;
    const deviationPct = totalPlan > 0 ? (totalDeviation / totalPlan) * 100 : 0;
    const agencyFee = totalClientBilling * (project.agencyFeePercentage / 100);
    const finalInvoice = totalClientBilling + agencyFee;
    
    return { 
      totalPlan, 
      totalExec, 
      totalClientBilling,
      totalDeviation, 
      deviationPct,
      agencyFee,
      finalInvoice
    };
  };

  const totals = calculateTotals(projectBudgetItems);

  const handleExcelImport = (importData: any) => {
    console.log('Excel import completed:', importData);
    // Here you would handle the imported data
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-4">
        <Button variant="ghost" onClick={onBack}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Volver a proyectos
        </Button>
      </div>

      {/* Project Header */}
      <div className="space-y-4">
        <div className="flex items-start justify-between">
          <div className="space-y-2">
            <div className="flex items-center space-x-3 flex-wrap">
              <h1 className="text-2xl font-semibold">{project.name}</h1>
              <StatusBadge status={project.pepStatus} type="pep" />
              <StatusBadge status={project.projectStatus} type="project" />
              <StatusBadge status={project.generalStatus} type="general" />
            </div>
            
            <div className="flex items-center space-x-4 text-sm text-muted-foreground">
              <span>{project.client.name}</span>
              <span>•</span>
              <span>{project.mondayId}</span>
            </div>

            <div className="flex flex-wrap gap-2">
              {project.client.brands.map(brand => (
                <Badge key={brand.id} variant="outline" style={{ backgroundColor: brand.color + '20', borderColor: brand.color, color: brand.color }}>
                  {brand.name}
                </Badge>
              ))}
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <ExcelImportModal onImportComplete={handleExcelImport} />
            <Button variant="outline">
              <Edit className="h-4 w-4 mr-2" />
              Editar
            </Button>
            <Button variant="outline">
              <Plus className="h-4 w-4 mr-2" />
              Agregar ítem
            </Button>
            <Button>
              <ShoppingCart className="h-4 w-4 mr-2" />
              Crear requisición
            </Button>
          </div>
        </div>

        {/* Project Metadata */}
        <Card>
          <CardContent className="pt-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="space-y-1">
                <div className="flex items-center text-sm text-muted-foreground">
                  <MapPin className="h-4 w-4 mr-1" />
                  Venue
                </div>
                <p className="font-medium">{project.venue}</p>
                <p className="text-sm text-muted-foreground">{project.city}</p>
              </div>
              
              <div className="space-y-1">
                <div className="flex items-center text-sm text-muted-foreground">
                  <User className="h-4 w-4 mr-1" />
                  Project Manager
                </div>
                <p className="font-medium">{project.projectManager}</p>
                <p className="text-sm text-muted-foreground">{project.businessLine}</p>
              </div>
              
              <div className="space-y-1">
                <div className="flex items-center text-sm text-muted-foreground">
                  <Calendar className="h-4 w-4 mr-1" />
                  Evento
                </div>
                <p className="font-medium">{project.eventType}</p>
                <p className="text-sm text-muted-foreground">Brief: {formatCurrency(project.briefBudgetAmount)}</p>
              </div>
              
              <div className="space-y-1">
                <div className="flex items-center text-sm text-muted-foreground">
                  <Target className="h-4 w-4 mr-1" />
                  Configuración Financiera
                </div>
                <p className="font-medium">
                  Markup Default: {project.defaultMarkupPercentage}%
                </p>
                <p className="text-sm text-muted-foreground">
                  Fee Agencia: {project.agencyFeePercentage}%
                </p>
              </div>
            </div>
            
            <Separator className="my-4" />
            
            <div className="space-y-2">
              <div className="flex items-center text-sm text-muted-foreground">
                <Target className="h-4 w-4 mr-1" />
                Objetivo Comercial
              </div>
              <p className="text-sm">{project.commercialGoal}</p>
            </div>
          </CardContent>
        </Card>

        {/* Enhanced Budget Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Costo Planeado
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-xl font-semibold">
                {formatCurrency(totals.totalPlan)}
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                Base de cálculo
              </p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Costo Ejecutado
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-xl font-semibold">
                {formatCurrency(totals.totalExec)}
              </div>
              <p className={`text-xs mt-1 ${totals.totalDeviation >= 0 ? 'text-destructive' : 'text-success'}`}>
                {totals.totalDeviation >= 0 ? '+' : ''}{totals.deviationPct.toFixed(1)}%
              </p>
            </CardContent>
          </Card>

          <Card className="border-primary/20 bg-primary/5">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Subtotal Cliente
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-xl font-semibold text-primary">
                {formatCurrency(totals.totalClientBilling)}
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                Con markup por item
              </p>
            </CardContent>
          </Card>

          <Card className="border-warning/20 bg-warning/5">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Fee Agencia
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-xl font-semibold text-warning">
                {formatCurrency(totals.agencyFee)}
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                {project.agencyFeePercentage}% sobre subtotal
              </p>
            </CardContent>
          </Card>

          <Card className="border-success/20 bg-success/5">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground flex items-center">
                <DollarSign className="h-4 w-4 mr-1" />
                Total Facturación
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-xl font-semibold text-success">
                {formatCurrency(totals.finalInvoice)}
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                Total a cliente
              </p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Desviación Ejecución
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className={`text-xl font-semibold ${totals.totalDeviation >= 0 ? 'text-destructive' : 'text-success'}`}>
                {formatCurrency(Math.abs(totals.totalDeviation))}
              </div>
              <div className={`text-xs ${totals.totalDeviation >= 0 ? 'text-destructive' : 'text-success'}`}>
                {totals.totalDeviation >= 0 ? 'Sobrecosto' : 'Ahorro'}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Tabs Section */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-7">
          <TabsTrigger value="budget">Presupuesto</TabsTrigger>
          <TabsTrigger value="client-presentation">
            <Presentation className="h-4 w-4 mr-2" />
            Presentación Cliente
          </TabsTrigger>
          <TabsTrigger value="financial">Financiero</TabsTrigger>
          <TabsTrigger value="purchases">Compras</TabsTrigger>
          <TabsTrigger value="freelos">Freelos</TabsTrigger>
          <TabsTrigger value="checkpoints">Checkpoints</TabsTrigger>
          <TabsTrigger value="files">Archivos</TabsTrigger>
        </TabsList>

        <TabsContent value="budget" className="space-y-6">
          <BudgetTable items={projectBudgetItems} />
          <CategorySummary items={projectBudgetItems} />
        </TabsContent>

        <TabsContent value="client-presentation">
          <ClientPresentation project={project} budgetItems={projectBudgetItems} />
        </TabsContent>

        <TabsContent value="financial">
          <FinancialSummary project={project} budgetItems={projectBudgetItems} />
        </TabsContent>

        <TabsContent value="purchases">
          <RequisitionsList projectId={project.id} />
        </TabsContent>

        <TabsContent value="freelos">
          <Card>
            <CardHeader>
              <CardTitle>Freelancers</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Lista de freelancers asignados al proyecto...
              </p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="checkpoints">
          <Card>
            <CardHeader>
              <CardTitle>Checkpoints del Proyecto</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="text-sm text-muted-foreground mb-4">
                  Seguimiento del estado general del proyecto según la metodología establecida
                </div>
                
                {/* Status Timeline */}
                <div className="space-y-3">
                  {[
                    { status: 'Sin Iniciar', completed: true, date: '2024-01-10' },
                    { status: 'Licitación proveedor', completed: true, date: '2024-01-15' },
                    { status: 'CP 1', completed: true, date: '2024-01-22' },
                    { status: 'Cierre Proveedores', completed: false, date: '2024-02-05' },
                    { status: 'CP 2', completed: false, date: null },
                    { status: 'Montaje', completed: false, date: null },
                    { status: 'CP 3', completed: false, date: null },
                    { status: 'Kick Off Ejecución', completed: false, date: null },
                    { status: 'Presentado', completed: false, date: null },
                    { status: 'Desmontaje', completed: false, date: null },
                    { status: 'Cerrado', completed: false, date: null }
                  ].map((checkpoint, index) => (
                    <div key={checkpoint.status} className="flex items-center space-x-4 p-3 rounded-lg border">
                      <div className={`w-4 h-4 rounded-full flex-shrink-0 ${
                        checkpoint.completed ? 'bg-success' : 'bg-muted'
                      }`} />
                      <div className="flex-1">
                        <div className="font-medium">{checkpoint.status}</div>
                        {checkpoint.date && (
                          <div className="text-sm text-muted-foreground">
                            {new Date(checkpoint.date).toLocaleDateString('es-CO')}
                          </div>
                        )}
                      </div>
                      {checkpoint.status === project.generalStatus && (
                        <Badge variant="outline">Actual</Badge>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="files">
          <Card>
            <CardHeader>
              <CardTitle>Archivos y Documentos</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Archivos y documentos del proyecto...
              </p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}