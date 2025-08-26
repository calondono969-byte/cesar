import React, { useState } from 'react';
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Input } from "./ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { 
  MoreHorizontal, 
  Edit, 
  Trash2, 
  ArrowUpDown,
  Filter,
  Plus,
  Percent
} from 'lucide-react';
import { BudgetItem } from '../types';

interface BudgetTableProps {
  items: BudgetItem[];
}

export default function BudgetTable({ items }: BudgetTableProps) {
  const [sortBy, setSortBy] = useState<keyof BudgetItem>('category');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');
  const [filterCategory, setFilterCategory] = useState<string>('');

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
      return `$${(amount / 1000).toFixed(0)}K`;
    }
    return formatCurrency(amount);
  };

  const getDeviationBadge = (amount: number, pct: number) => {
    if (Math.abs(pct) < 1) {
      return <Badge variant="secondary">Neutro</Badge>;
    } else if (amount < 0) {
      return <Badge className="bg-success text-success-foreground">Ahorro</Badge>;
    } else {
      return <Badge className="bg-destructive text-destructive-foreground">Sobrecosto</Badge>;
    }
  };

  const getTypeOfSpendBadge = (type: string) => {
    const colors = {
      'Fijo': 'bg-blue-500 text-white',
      'Variable': 'bg-green-500 text-white',
      'Activo': 'bg-purple-500 text-white',
      'Interno': 'bg-orange-500 text-white',
      'Externo': 'bg-cyan-500 text-white'
    };
    return <Badge className={colors[type as keyof typeof colors] || 'bg-neutral-500 text-white'}>{type}</Badge>;
  };

  const getCategoryBadge = (category: string) => {
    const colors = {
      'Escenografía': 'bg-indigo-500 text-white',
      'Audio/Video': 'bg-red-500 text-white',
      'Talento': 'bg-yellow-600 text-white',
      'Seguridad': 'bg-gray-600 text-white',
      'Venue': 'bg-green-600 text-white',
      'Producción': 'bg-purple-600 text-white',
      'Montaje': 'bg-blue-600 text-white',
      'Transporte': 'bg-orange-600 text-white',
      'Marketing': 'bg-pink-600 text-white',
      'Catering': 'bg-emerald-600 text-white'
    };
    return <Badge className={colors[category as keyof typeof colors] || 'bg-neutral-600 text-white'}>{category}</Badge>;
  };

  const sortedItems = [...items].sort((a, b) => {
    const aValue = a[sortBy];
    const bValue = b[sortBy];
    
    if (typeof aValue === 'string' && typeof bValue === 'string') {
      return sortOrder === 'asc' 
        ? aValue.localeCompare(bValue)
        : bValue.localeCompare(aValue);
    }
    
    if (typeof aValue === 'number' && typeof bValue === 'number') {
      return sortOrder === 'asc' ? aValue - bValue : bValue - aValue;
    }
    
    return 0;
  });

  const filteredItems = sortedItems.filter(item => 
    filterCategory === '' || item.category === filterCategory
  );

  const handleSort = (column: keyof BudgetItem) => {
    if (sortBy === column) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(column);
      setSortOrder('asc');
    }
  };

  const uniqueCategories = Array.from(new Set(items.map(item => item.category)));

  return (
    <div className="space-y-4">
      {/* Controls */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <Filter className="h-4 w-4 text-muted-foreground" />
            <select 
              value={filterCategory} 
              onChange={(e) => setFilterCategory(e.target.value)}
              className="border border-border rounded px-3 py-1 text-sm"
            >
              <option value="">Todas las categorías</option>
              {uniqueCategories.map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
          </div>
          
          {filterCategory && (
            <Badge variant="secondary">
              Filtrando: {filterCategory}
              <button 
                onClick={() => setFilterCategory('')}
                className="ml-2 hover:text-destructive"
              >
                ×
              </button>
            </Badge>
          )}
        </div>

        <Button size="sm">
          <Plus className="h-4 w-4 mr-2" />
          Agregar ítem
        </Button>
      </div>

      {/* Table */}
      <div className="border rounded-lg overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead 
                className="cursor-pointer hover:bg-muted/50"
                onClick={() => handleSort('typeOfSpend')}
              >
                <div className="flex items-center space-x-1">
                  <span>Tipo</span>
                  <ArrowUpDown className="h-3 w-3" />
                </div>
              </TableHead>
              <TableHead 
                className="cursor-pointer hover:bg-muted/50"
                onClick={() => handleSort('category')}
              >
                <div className="flex items-center space-x-1">
                  <span>Categoría</span>
                  <ArrowUpDown className="h-3 w-3" />
                </div>
              </TableHead>
              <TableHead>Recurso</TableHead>
              <TableHead>Detalle</TableHead>
              <TableHead className="text-center">Cant. Plan</TableHead>
              <TableHead className="text-right">Valor Plan</TableHead>
              <TableHead className="text-center">Cant. Ejec</TableHead>
              <TableHead className="text-right">Valor Ejec</TableHead>
              <TableHead className="text-center">
                <div className="flex items-center justify-center space-x-1">
                  <Percent className="h-3 w-3" />
                  <span>Markup</span>
                </div>
              </TableHead>
              <TableHead className="text-right">Valor Cliente</TableHead>
              <TableHead className="text-center">Desviación</TableHead>
              <TableHead className="text-center">Estado</TableHead>
              <TableHead className="w-12"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredItems.map((item) => (
              <TableRow key={item.id} className="hover:bg-muted/50">
                <TableCell>
                  {getTypeOfSpendBadge(item.typeOfSpend)}
                </TableCell>
                <TableCell>
                  {getCategoryBadge(item.category)}
                </TableCell>
                <TableCell className="font-medium">{item.resource}</TableCell>
                <TableCell className="max-w-xs">
                  <div className="truncate" title={item.itemDetail}>
                    {item.itemDetail}
                  </div>
                </TableCell>
                <TableCell className="text-center">{item.qtyPlan}</TableCell>
                <TableCell className="text-right font-mono">
                  {formatCurrencyShort(item.valuePlan)}
                </TableCell>
                <TableCell className="text-center">{item.qtyExec}</TableCell>
                <TableCell className="text-right font-mono">
                  {formatCurrencyShort(item.valueExec)}
                </TableCell>
                <TableCell className="text-center">
                  <Badge 
                    variant={item.markupPercentage === 0 ? "secondary" : "outline"}
                    className="text-xs"
                  >
                    {item.markupPercentage}%
                  </Badge>
                </TableCell>
                <TableCell className="text-right font-mono font-medium text-primary">
                  {formatCurrencyShort(item.clientBillingAmount)}
                </TableCell>
                <TableCell className="text-center">
                  <div className="space-y-1">
                    {getDeviationBadge(item.deviationAmount, item.deviationPct)}
                    <div className={`text-xs ${item.deviationAmount >= 0 ? 'text-destructive' : 'text-success'}`}>
                      {formatCurrencyShort(Math.abs(item.deviationAmount))}
                    </div>
                  </div>
                </TableCell>
                <TableCell className="text-center">
                  {item.requisitionId ? (
                    <Badge className="bg-success text-success-foreground">Con OC</Badge>
                  ) : (
                    <Badge variant="outline">Pendiente</Badge>
                  )}
                </TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="sm">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuLabel>Acciones</DropdownMenuLabel>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem>
                        <Edit className="h-4 w-4 mr-2" />
                        Editar ítem
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <Plus className="h-4 w-4 mr-2" />
                        Crear requisición
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem className="text-destructive">
                        <Trash2 className="h-4 w-4 mr-2" />
                        Eliminar
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Summary */}
      <div className="flex justify-between items-center p-4 bg-muted/50 rounded-lg">
        <div className="text-sm text-muted-foreground">
          {filteredItems.length} ítems • {uniqueCategories.length} categorías
        </div>
        <div className="flex items-center space-x-6 text-sm">
          <div>
            <span className="text-muted-foreground">Plan: </span>
            <span className="font-medium">
              {formatCurrency(filteredItems.reduce((sum, item) => sum + item.valuePlan, 0))}
            </span>
          </div>
          <div>
            <span className="text-muted-foreground">Ejecutado: </span>
            <span className="font-medium">
              {formatCurrency(filteredItems.reduce((sum, item) => sum + item.valueExec, 0))}
            </span>
          </div>
          <div>
            <span className="text-muted-foreground">Cliente: </span>
            <span className="font-medium text-primary">
              {formatCurrency(filteredItems.reduce((sum, item) => sum + item.clientBillingAmount, 0))}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}