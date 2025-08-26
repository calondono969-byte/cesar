import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Separator } from "./ui/separator";
import { 
  FileText, 
  Download, 
  Printer,
  Eye,
  Building,
  Calendar,
  MapPin,
  ChevronRight,
  ChevronDown
} from 'lucide-react';
import { Project, BudgetItem, CategorySummaryItem } from '../types';

interface ClientPresentationProps {
  project: Project;
  budgetItems: BudgetItem[];
}

export default function ClientPresentation({ project, budgetItems }: ClientPresentationProps) {
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  // Calculate category summaries
  const categoryData = budgetItems.reduce((acc, item) => {
    const category = item.category;
    if (!acc[category]) {
      acc[category] = {
        category,
        totalPlannedCost: 0,
        totalClientBilling: 0,
        totalMarkup: 0,
        averageMarkupPercentage: 0,
        itemCount: 0,
        items: []
      };
    }
    
    acc[category].totalPlannedCost += item.valuePlan;
    acc[category].totalClientBilling += item.clientBillingAmount;
    acc[category].totalMarkup += (item.clientBillingAmount - item.valuePlan);
    acc[category].itemCount += 1;
    acc[category].items.push(item);
    
    return acc;
  }, {} as Record<string, CategorySummaryItem>);

  // Calculate average markup for each category
  Object.values(categoryData).forEach(cat => {
    if (cat.totalPlannedCost > 0) {
      cat.averageMarkupPercentage = (cat.totalMarkup / cat.totalPlannedCost) * 100;
    }
  });

  const categorySummary = Object.values(categoryData);

  // Calculate project totals
  const projectTotals = {
    totalPlannedCost: budgetItems.reduce((sum, item) => sum + item.valuePlan, 0),
    totalClientBilling: budgetItems.reduce((sum, item) => sum + item.clientBillingAmount, 0),
    agencyFee: 0,
    finalInvoiceAmount: 0
  };

  projectTotals.agencyFee = projectTotals.totalClientBilling * (project.agencyFeePercentage / 100);
  projectTotals.finalInvoiceAmount = projectTotals.totalClientBilling + projectTotals.agencyFee;

  const toggleCategory = (category: string) => {
    setExpandedCategory(expandedCategory === category ? null : category);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header for Client Presentation */}
      <div className="bg-primary text-primary-foreground p-8">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-semibold mb-2">{project.name}</h1>
              <div className="flex items-center space-x-4 text-primary-foreground/90">
                <div className="flex items-center space-x-2">
                  <Building className="h-4 w-4" />
                  <span>{project.client.name}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <MapPin className="h-4 w-4" />
                  <span>{project.venue}, {project.city}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Calendar className="h-4 w-4" />
                  <span>{project.eventType}</span>
                </div>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <Button variant="secondary" size="sm">
                <Eye className="h-4 w-4 mr-2" />
                Vista Previa
              </Button>
              <Button variant="secondary" size="sm">
                <Download className="h-4 w-4 mr-2" />
                Exportar PDF
              </Button>
              <Button variant="secondary" size="sm">
                <Printer className="h-4 w-4 mr-2" />
                Imprimir
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="bg-white/10 border-white/20">
              <CardContent className="p-6">
                <div className="text-primary-foreground/70 text-sm mb-1">Subtotal Servicios</div>
                <div className="text-2xl font-semibold">{formatCurrency(projectTotals.totalClientBilling)}</div>
              </CardContent>
            </Card>
            
            <Card className="bg-white/10 border-white/20">
              <CardContent className="p-6">
                <div className="text-primary-foreground/70 text-sm mb-1">
                  Fee de Gestión ({project.agencyFeePercentage}%)
                </div>
                <div className="text-2xl font-semibold">{formatCurrency(projectTotals.agencyFee)}</div>
              </CardContent>
            </Card>
            
            <Card className="bg-white/10 border-white/20">
              <CardContent className="p-6">
                <div className="text-primary-foreground/70 text-sm mb-1">Total Inversión</div>
                <div className="text-2xl font-semibold">{formatCurrency(projectTotals.finalInvoiceAmount)}</div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto p-8 space-y-8">
        {/* Project Objective */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <FileText className="h-5 w-5 text-primary" />
              <span>Objetivo del Proyecto</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground leading-relaxed">
              {project.commercialGoal}
            </p>
          </CardContent>
        </Card>

        {/* Category Summary */}
        <Card>
          <CardHeader>
            <CardTitle>Resumen por Categoría</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {categorySummary.map((category) => (
                <div key={category.category} className="border rounded-lg overflow-hidden">
                  <div 
                    className="p-4 bg-muted/50 cursor-pointer hover:bg-muted/70 transition-colors"
                    onClick={() => toggleCategory(category.category)}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        {expandedCategory === category.category ? (
                          <ChevronDown className="h-4 w-4 text-muted-foreground" />
                        ) : (
                          <ChevronRight className="h-4 w-4 text-muted-foreground" />
                        )}
                        <div>
                          <h4 className="font-medium">{category.category}</h4>
                          <p className="text-sm text-muted-foreground">
                            {category.itemCount} {category.itemCount === 1 ? 'item' : 'items'}
                          </p>
                        </div>
                      </div>
                      
                      <div className="text-right">
                        <div className="font-semibold text-lg">
                          {formatCurrency(category.totalClientBilling)}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {category.averageMarkupPercentage.toFixed(1)}% markup promedio
                        </div>
                      </div>
                    </div>
                  </div>

                  {expandedCategory === category.category && (
                    <div className="border-t">
                      <div className="bg-muted/20 p-3 grid grid-cols-6 gap-4 text-xs font-medium text-muted-foreground">
                        <div>Item</div>
                        <div>Descripción</div>
                        <div>Cantidad</div>
                        <div>Costo Base</div>
                        <div>Markup</div>
                        <div className="text-right">Valor Cliente</div>
                      </div>
                      
                      {category.items.map((item) => (
                        <div key={item.id} className="p-3 grid grid-cols-6 gap-4 text-sm border-t border-border/50">
                          <div className="font-medium">{item.resource}</div>
                          <div className="text-muted-foreground">{item.itemDetail}</div>
                          <div>{item.qtyPlan}</div>
                          <div>{formatCurrency(item.valuePlan)}</div>
                          <div>
                            <Badge variant="outline" className="text-xs">
                              {item.markupPercentage}%
                            </Badge>
                          </div>
                          <div className="text-right font-medium">
                            {formatCurrency(item.clientBillingAmount)}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Financial Summary for Client */}
        <Card>
          <CardHeader>
            <CardTitle>Resumen Financiero</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between items-center p-4 bg-muted/30 rounded-lg">
                <span className="font-medium">Subtotal Servicios y Productos</span>
                <span className="text-lg font-semibold">{formatCurrency(projectTotals.totalClientBilling)}</span>
              </div>
              
              <div className="flex justify-between items-center p-4 bg-warning/10 rounded-lg">
                <div className="flex items-center space-x-2">
                  <Building className="h-4 w-4 text-warning" />
                  <span className="font-medium">Fee de Gestión y Coordinación ({project.agencyFeePercentage}%)</span>
                </div>
                <span className="text-lg font-semibold text-warning">{formatCurrency(projectTotals.agencyFee)}</span>
              </div>

              <Separator />

              <div className="flex justify-between items-center p-4 bg-primary/10 rounded-lg">
                <span className="text-lg font-semibold">TOTAL INVERSIÓN</span>
                <span className="text-2xl font-bold text-primary">{formatCurrency(projectTotals.finalInvoiceAmount)}</span>
              </div>
            </div>

            <div className="mt-6 p-4 bg-muted/20 rounded-lg">
              <p className="text-sm text-muted-foreground leading-relaxed">
                <strong>Nota:</strong> Este presupuesto incluye todos los servicios y productos necesarios para la ejecución 
                exitosa del proyecto. El fee de gestión cubre la coordinación general, supervisión técnica, y 
                administración del proyecto. Los precios son válidos por 30 días calendario.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Project Timeline (Optional) */}
        <Card>
          <CardHeader>
            <CardTitle>Próximos Pasos</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center text-xs font-medium text-primary-foreground">
                  1
                </div>
                <span>Aprobación del presupuesto por parte del cliente</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-6 h-6 bg-muted rounded-full flex items-center justify-center text-xs font-medium">
                  2
                </div>
                <span>Firma de contrato y recepción de anticipo</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-6 h-6 bg-muted rounded-full flex items-center justify-center text-xs font-medium">
                  3
                </div>
                <span>Inicio de pre-producción y contratación de proveedores</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-6 h-6 bg-muted rounded-full flex items-center justify-center text-xs font-medium">
                  4
                </div>
                <span>Ejecución del evento según cronograma establecido</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}