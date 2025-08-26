import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Progress } from "./ui/progress";
import { 
  Calculator, 
  DollarSign, 
  TrendingUp, 
  Building, 
  Eye,
  EyeOff,
  Percent,
  FileText
} from 'lucide-react';
import { Project, BudgetItem } from '../types';

interface FinancialSummaryProps {
  project: Project;
  budgetItems: BudgetItem[];
}

export default function FinancialSummary({ project, budgetItems }: FinancialSummaryProps) {
  const [viewMode, setViewMode] = useState<'client' | 'internal'>('client');

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const calculateFinancials = () => {
    // Sum of all planned costs (base costs)
    const totalPlannedCosts = budgetItems.reduce((sum, item) => sum + item.valuePlan, 0);
    
    // Sum of all executed costs
    const totalExecutedCosts = budgetItems.reduce((sum, item) => sum + item.valueExec, 0);
    
    // Sum of client billing amounts (with item-level markup applied)
    const totalClientBilling = budgetItems.reduce((sum, item) => sum + item.clientBillingAmount, 0);
    
    // Total markup amount
    const totalMarkupAmount = totalClientBilling - totalPlannedCosts;
    
    // Agency fee calculation
    const agencyFeeAmount = totalClientBilling * (project.agencyFeePercentage / 100);
    
    // Final billing amount (presented to client)
    const finalBillingAmount = totalClientBilling + agencyFeeAmount;
    
    // Average markup percentage
    const averageMarkup = totalPlannedCosts > 0 ? (totalMarkupAmount / totalPlannedCosts) * 100 : 0;
    
    // Total margin calculation
    const totalMargin = finalBillingAmount > 0 ? ((finalBillingAmount - totalPlannedCosts) / finalBillingAmount) * 100 : 0;
    
    // Execution deviation
    const executionDeviation = totalExecutedCosts - totalPlannedCosts;
    const executionDeviationPct = totalPlannedCosts > 0 ? (executionDeviation / totalPlannedCosts) * 100 : 0;

    return {
      totalPlannedCosts,
      totalExecutedCosts,
      totalClientBilling,
      totalMarkupAmount,
      agencyFeeAmount,
      finalBillingAmount,
      averageMarkup,
      totalMargin,
      executionDeviation,
      executionDeviationPct
    };
  };

  const financials = calculateFinancials();

  // Calculate markup distribution by category
  const markupByCategory = budgetItems.reduce((acc, item) => {
    const category = item.category;
    if (!acc[category]) {
      acc[category] = {
        totalPlanned: 0,
        totalClientBilling: 0,
        markupAmount: 0,
        averageMarkup: 0,
        itemCount: 0
      };
    }
    
    acc[category].totalPlanned += item.valuePlan;
    acc[category].totalClientBilling += item.clientBillingAmount;
    acc[category].markupAmount += (item.clientBillingAmount - item.valuePlan);
    acc[category].itemCount += 1;
    
    return acc;
  }, {} as Record<string, any>);

  // Calculate average markup for each category
  Object.values(markupByCategory).forEach((cat: any) => {
    if (cat.totalPlanned > 0) {
      cat.averageMarkup = (cat.markupAmount / cat.totalPlanned) * 100;
    }
  });

  return (
    <div className="space-y-6">
      {/* View Mode Toggle */}
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">Análisis Financiero</h3>
        <div className="flex items-center space-x-2">
          <Button
            variant={viewMode === 'client' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setViewMode('client')}
          >
            <FileText className="h-4 w-4 mr-2" />
            Vista Cliente
          </Button>
          <Button
            variant={viewMode === 'internal' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setViewMode('internal')}
          >
            <Eye className="h-4 w-4 mr-2" />
            Análisis Interno
          </Button>
        </div>
      </div>

      <Tabs value={viewMode} onValueChange={(value) => setViewMode(value as 'client' | 'internal')}>
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="client">Presentación Cliente</TabsTrigger>
          <TabsTrigger value="internal">Análisis Interno</TabsTrigger>
        </TabsList>

        <TabsContent value="client" className="space-y-4">
          {/* Client View - What the client sees */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card className="border-primary/20 bg-primary/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground flex items-center">
                  <Calculator className="h-4 w-4 mr-2" />
                  Servicios y Productos
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-semibold text-primary">
                  {formatCurrency(financials.totalClientBilling)}
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  Subtotal antes de fee de gestión
                </p>
              </CardContent>
            </Card>

            <Card className="border-warning/20 bg-warning/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground flex items-center">
                  <Building className="h-4 w-4 mr-2" />
                  Fee de Gestión ({project.agencyFeePercentage}%)
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-semibold text-warning">
                  {formatCurrency(financials.agencyFeeAmount)}
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  Coordinación y administración
                </p>
              </CardContent>
            </Card>

            <Card className="border-success/20 bg-success/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground flex items-center">
                  <DollarSign className="h-4 w-4 mr-2" />
                  Total Inversión
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-semibold text-success">
                  {formatCurrency(financials.finalBillingAmount)}
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  Monto final a facturar
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Client Breakdown */}
          <Card>
            <CardHeader>
              <CardTitle>Desglose para Cliente</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex justify-between items-center p-3 bg-muted rounded-lg">
                  <span className="font-medium">Servicios y Productos</span>
                  <span className="font-semibold">{formatCurrency(financials.totalClientBilling)}</span>
                </div>
                
                <div className="flex justify-between items-center p-3 bg-warning/10 rounded-lg">
                  <div className="flex items-center space-x-2">
                    <Building className="h-4 w-4 text-warning" />
                    <span className="font-medium">Fee de Gestión ({project.agencyFeePercentage}%)</span>
                  </div>
                  <span className="font-semibold text-warning">{formatCurrency(financials.agencyFeeAmount)}</span>
                </div>

                <div className="border-t pt-3">
                  <div className="flex justify-between items-center text-lg font-bold">
                    <span>TOTAL</span>
                    <span className="text-success">{formatCurrency(financials.finalBillingAmount)}</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="internal" className="space-y-4">
          {/* Internal View - Full cost analysis */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            <Card className="border-muted">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Costos Planeados
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-semibold">
                  {formatCurrency(financials.totalPlannedCosts)}
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  Base de cálculo
                </p>
              </CardContent>
            </Card>

            <Card className="border-info/20 bg-info/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Costos Ejecutados
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-semibold text-info">
                  {formatCurrency(financials.totalExecutedCosts)}
                </div>
                <p className={`text-xs mt-1 ${
                  financials.executionDeviation >= 0 ? 'text-destructive' : 'text-success'
                }`}>
                  {financials.executionDeviation >= 0 ? '+' : ''}{financials.executionDeviationPct.toFixed(1)}% vs plan
                </p>
              </CardContent>
            </Card>

            <Card className="border-primary/20 bg-primary/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Markup Total
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-semibold text-primary">
                  {formatCurrency(financials.totalMarkupAmount)}
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  {financials.averageMarkup.toFixed(1)}% promedio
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
                <div className="text-2xl font-semibold text-warning">
                  {formatCurrency(financials.agencyFeeAmount)}
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  {project.agencyFeePercentage}% sobre subtotal
                </p>
              </CardContent>
            </Card>

            <Card className="border-success/20 bg-success/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Margen Total
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-semibold text-success">
                  {financials.totalMargin.toFixed(1)}%
                </div>
                <div className="text-sm text-success mt-1">
                  {formatCurrency(financials.finalBillingAmount - financials.totalPlannedCosts)}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Internal Analysis */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Análisis de Markup por Categoría</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {Object.entries(markupByCategory).map(([category, data]: [string, any]) => (
                    <div key={category} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium">{category}</span>
                        <div className="text-right">
                          <Badge variant="outline">{data.averageMarkup.toFixed(1)}%</Badge>
                          <div className="text-xs text-muted-foreground mt-1">
                            {formatCurrency(data.markupAmount)}
                          </div>
                        </div>
                      </div>
                      <Progress value={Math.min(data.averageMarkup, 100)} className="h-2" />
                      <div className="text-xs text-muted-foreground">
                        {data.itemCount} items • {formatCurrency(data.totalPlanned)} → {formatCurrency(data.totalClientBilling)}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Comparativo Presupuestario</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center p-3 bg-muted rounded-lg">
                    <span>Presupuesto Brief</span>
                    <span className="font-semibold">{formatCurrency(project.briefBudgetAmount)}</span>
                  </div>
                  
                  <div className="flex justify-between items-center p-3 bg-primary/10 rounded-lg">
                    <span>Total a Facturar</span>
                    <span className="font-semibold text-primary">{formatCurrency(financials.finalBillingAmount)}</span>
                  </div>

                  <div className="flex justify-between items-center p-3 bg-success/10 rounded-lg">
                    <span>Diferencia</span>
                    <span className={`font-semibold ${
                      financials.finalBillingAmount <= project.briefBudgetAmount 
                        ? 'text-success' 
                        : 'text-destructive'
                    }`}>
                      {financials.finalBillingAmount <= project.briefBudgetAmount ? '✓ ' : '⚠ '}
                      {formatCurrency(Math.abs(financials.finalBillingAmount - project.briefBudgetAmount))}
                    </span>
                  </div>

                  {financials.finalBillingAmount > project.briefBudgetAmount && (
                    <div className="p-3 bg-destructive/10 rounded-lg border border-destructive/20">
                      <div className="flex items-center space-x-2 text-destructive text-sm">
                        <TrendingUp className="h-4 w-4" />
                        <span>Excede presupuesto del brief</span>
                      </div>
                    </div>
                  )}

                  <div className="pt-2 border-t">
                    <div className="text-sm text-muted-foreground mb-2">Distribución de Ingresos:</div>
                    <div className="space-y-1">
                      <div className="flex justify-between text-sm">
                        <span>Costos Base</span>
                        <span>{((financials.totalPlannedCosts / financials.finalBillingAmount) * 100).toFixed(1)}%</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Markup</span>
                        <span>{((financials.totalMarkupAmount / financials.finalBillingAmount) * 100).toFixed(1)}%</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Fee Agencia</span>
                        <span>{((financials.agencyFeeAmount / financials.finalBillingAmount) * 100).toFixed(1)}%</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}