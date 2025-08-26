import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { BudgetItem, Category } from '../types';

interface CategorySummaryProps {
  items: BudgetItem[];
}

export default function CategorySummary({ items }: CategorySummaryProps) {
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
    } else if (amount >= 1000) {
      return `$${(amount / 1000).toFixed(1)}K`;
    }
    return formatCurrency(amount);
  };

  // Group items by category
  const categoryData = items.reduce((acc, item) => {
    const category = item.category;
    if (!acc[category]) {
      acc[category] = {
        category,
        totalPlan: 0,
        totalExec: 0,
        items: [],
        deviation: 0,
        deviationPct: 0
      };
    }
    
    acc[category].totalPlan += item.valuePlan;
    acc[category].totalExec += item.valueExec;
    acc[category].items.push(item);
    acc[category].deviation = acc[category].totalExec - acc[category].totalPlan;
    acc[category].deviationPct = acc[category].totalPlan > 0 
      ? (acc[category].deviation / acc[category].totalPlan) * 100 
      : 0;
    
    return acc;
  }, {} as Record<Category, any>);

  const categoryArray = Object.values(categoryData);

  // Prepare data for charts
  const chartData = categoryArray.map(cat => ({
    category: cat.category,
    planeado: cat.totalPlan,
    ejecutado: cat.totalExec,
    desviacion: cat.deviation
  }));

  const pieData = categoryArray.map(cat => ({
    name: cat.category,
    value: cat.totalExec,
    fill: getColorByCategory(cat.category)
  }));

  function getColorByCategory(category: Category) {
    const colors = {
      'Transporte': '#8B5CF6',
      'Montaje': '#06B6D4',
      'Escenografía': '#10B981',
      'Talento': '#F59E0B',
      'Venue': '#EF4444',
      'Producción': '#6366F1',
      'Marketing': '#EC4899',
      'Catering': '#84CC16',
      'Seguridad': '#64748B',
      'Audio/Video': '#F97316'
    };
    return colors[category] || '#6B7280';
  }

  const getDeviationColor = (deviation: number) => {
    if (Math.abs(deviation) < 1000000) return 'text-muted-foreground';
    return deviation > 0 ? 'text-destructive' : 'text-success';
  };

  const totalPlan = categoryArray.reduce((sum, cat) => sum + cat.totalPlan, 0);
  const totalExec = categoryArray.reduce((sum, cat) => sum + cat.totalExec, 0);
  const totalDeviation = totalExec - totalPlan;

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Categorías con Mayor Sobrecosto
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {categoryArray
                .filter(cat => cat.deviation > 0)
                .sort((a, b) => b.deviation - a.deviation)
                .slice(0, 3)
                .map(cat => (
                  <div key={cat.category} className="flex justify-between items-center">
                    <span className="text-sm">{cat.category}</span>
                    <span className="text-sm text-destructive font-medium">
                      +{formatCurrencyShort(cat.deviation)}
                    </span>
                  </div>
                ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Categorías con Mayor Ahorro
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {categoryArray
                .filter(cat => cat.deviation < 0)
                .sort((a, b) => a.deviation - b.deviation)
                .slice(0, 3)
                .map(cat => (
                  <div key={cat.category} className="flex justify-between items-center">
                    <span className="text-sm">{cat.category}</span>
                    <span className="text-sm text-success font-medium">
                      {formatCurrencyShort(Math.abs(cat.deviation))}
                    </span>
                  </div>
                ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Resumen Global
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-sm">Total Planeado</span>
                <span className="text-sm font-medium">{formatCurrencyShort(totalPlan)}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm">Total Ejecutado</span>
                <span className="text-sm font-medium">{formatCurrencyShort(totalExec)}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm">Desviación</span>
                <span className={`text-sm font-medium ${getDeviationColor(totalDeviation)}`}>
                  {totalDeviation >= 0 ? '+' : ''}{formatCurrencyShort(Math.abs(totalDeviation))}
                </span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Bar Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Presupuesto vs Ejecutado por Categoría</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis 
                  dataKey="category" 
                  angle={-45}
                  textAnchor="end"
                  height={80}
                  fontSize={12}
                />
                <YAxis tickFormatter={formatCurrencyShort} fontSize={12} />
                <Tooltip 
                  formatter={(value: number) => formatCurrency(value)}
                  labelStyle={{ color: '#000' }}
                />
                <Bar dataKey="planeado" fill="#94A3B8" name="Planeado" />
                <Bar dataKey="ejecutado" fill="#6F4AE6" name="Ejecutado" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Pie Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Distribución del Gasto por Categoría</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  dataKey="value"
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(1)}%`}
                  labelLine={false}
                  fontSize={12}
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Pie>
                <Tooltip formatter={(value: number) => formatCurrency(value)} />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Category Table */}
      <Card>
        <CardHeader>
          <CardTitle>Resumen Detallado por Categoría</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-2">Categoría</th>
                  <th className="text-right py-2">Ítems</th>
                  <th className="text-right py-2">Valor Planeado</th>
                  <th className="text-right py-2">Valor Ejecutado</th>
                  <th className="text-right py-2">Desviación</th>
                  <th className="text-right py-2">% Desviación</th>
                  <th className="text-center py-2">Estado</th>
                </tr>
              </thead>
              <tbody>
                {categoryArray.map((cat) => (
                  <tr key={cat.category} className="border-b">
                    <td className="py-3">
                      <div className="flex items-center space-x-2">
                        <div 
                          className="w-3 h-3 rounded"
                          style={{ backgroundColor: getColorByCategory(cat.category) }}
                        />
                        <span className="font-medium">{cat.category}</span>
                      </div>
                    </td>
                    <td className="text-right py-3">{cat.items.length}</td>
                    <td className="text-right py-3 font-medium">
                      {formatCurrency(cat.totalPlan)}
                    </td>
                    <td className="text-right py-3 font-medium">
                      {formatCurrency(cat.totalExec)}
                    </td>
                    <td className={`text-right py-3 font-medium ${getDeviationColor(cat.deviation)}`}>
                      {cat.deviation >= 0 ? '+' : ''}{formatCurrency(Math.abs(cat.deviation))}
                    </td>
                    <td className={`text-right py-3 ${getDeviationColor(cat.deviation)}`}>
                      {cat.deviation >= 0 ? '+' : ''}{cat.deviationPct.toFixed(1)}%
                    </td>
                    <td className="text-center py-3">
                      <Badge className={Math.abs(cat.deviationPct) < 5 
                        ? 'bg-success text-success-foreground' 
                        : cat.deviation > 0 
                          ? 'bg-destructive text-destructive-foreground' 
                          : 'bg-info text-info-foreground'
                      }>
                        {Math.abs(cat.deviationPct) < 5 
                          ? 'En presupuesto' 
                          : cat.deviation > 0 
                            ? 'Sobrecosto' 
                            : 'Ahorro'
                        }
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}