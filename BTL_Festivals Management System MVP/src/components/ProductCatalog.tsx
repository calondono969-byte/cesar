import React, { useState } from 'react';
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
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
  DropdownMenuCheckboxItem,
} from "./ui/dropdown-menu";
import ExcelImportModal from "./ExcelImportModal";
import { 
  Search, 
  Filter, 
  Plus, 
  Download,
  MoreHorizontal,
  Edit,
  Trash2,
  Package,
  Building,
  MapPin,
  DollarSign,
  Percent,
  Eye,
  Upload
} from 'lucide-react';
import { RateCard, Category } from '../types';
import { mockRateCards } from '../data/mockData';

export default function ProductCatalog() {
  const [products, setProducts] = useState<RateCard[]>(mockRateCards);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('');
  const [typeFilter, setTypeFilter] = useState<string>('');
  const [activeTab, setActiveTab] = useState('products');

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const formatCurrencyShort = (amount: number) => {
    if (amount >= 1000000) {
      return `$${(amount / 1000000).toFixed(1)}M`;
    } else if (amount >= 1000) {
      return `$${(amount / 1000).toFixed(0)}K`;
    }
    return formatCurrency(amount);
  };

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCategory = categoryFilter === '' || product.category === categoryFilter;
    const matchesType = typeFilter === '' || product.type === typeFilter;

    return matchesSearch && matchesCategory && matchesType;
  });

  const categories = Array.from(new Set(products.map(p => p.category)));
  const types = Array.from(new Set(products.map(p => p.type)));

  const getTypeBadge = (type: string) => {
    const colors = {
      'product': 'bg-blue-500 text-white',
      'provider': 'bg-green-500 text-white',
      'venue': 'bg-purple-500 text-white'
    };
    return colors[type as keyof typeof colors] || 'bg-gray-500 text-white';
  };

  const getCategoryBadge = (category: string) => {
    const colors = {
      'Escenografía': 'bg-indigo-500 text-white',
      'Audio/Video': 'bg-red-500 text-white',
      'Venue': 'bg-green-600 text-white',
      'Producción': 'bg-purple-600 text-white',
      'Montaje': 'bg-blue-600 text-white',
      'Transporte': 'bg-orange-600 text-white',
      'Marketing': 'bg-pink-600 text-white',
      'Catering': 'bg-emerald-600 text-white',
      'Seguridad': 'bg-gray-600 text-white',
      'Talento': 'bg-yellow-600 text-white'
    };
    return colors[category as keyof typeof colors] || 'bg-neutral-600 text-white';
  };

  const handleExcelImport = (importData: any) => {
    console.log('Excel import completed:', importData);
    // Handle the imported data
  };

  const productsByType = filteredProducts.reduce((acc, product) => {
    if (!acc[product.type]) acc[product.type] = [];
    acc[product.type].push(product);
    return acc;
  }, {} as Record<string, RateCard[]>);

  const typeLabels = {
    'product': 'Productos',
    'provider': 'Servicios de Proveedor',
    'venue': 'Venues'
  };

  const renderProductTable = (products: RateCard[], type: string) => (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-medium">{typeLabels[type as keyof typeof typeLabels]} ({products.length})</h3>
        <Button size="sm">
          <Plus className="h-4 w-4 mr-2" />
          Agregar {type === 'product' ? 'producto' : type === 'venue' ? 'venue' : 'servicio'}
        </Button>
      </div>

      <div className="border rounded-lg overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Nombre</TableHead>
              <TableHead>Categoría</TableHead>
              <TableHead>Descripción</TableHead>
              <TableHead className="text-right">Precio Unitario</TableHead>
              <TableHead>Unidad</TableHead>
              <TableHead className="text-center">Markup</TableHead>
              <TableHead>Estado</TableHead>
              <TableHead className="w-12"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {products.map((product) => (
              <TableRow key={product.id} className="hover:bg-muted/50">
                <TableCell>
                  <div className="space-y-1">
                    <p className="font-medium">{product.name}</p>
                    <p className="text-xs text-muted-foreground">ID: {product.id}</p>
                  </div>
                </TableCell>
                
                <TableCell>
                  <Badge className={getCategoryBadge(product.category)}>
                    {product.category}
                  </Badge>
                </TableCell>
                
                <TableCell className="max-w-xs">
                  <div className="truncate" title={product.description}>
                    {product.description}
                  </div>
                </TableCell>
                
                <TableCell className="text-right font-mono">
                  {formatCurrencyShort(product.unitPrice)}
                </TableCell>
                
                <TableCell>
                  <Badge variant="outline" className="text-xs">
                    {product.unit}
                  </Badge>
                </TableCell>
                
                <TableCell className="text-center">
                  <Badge 
                    variant={product.markupPercentage === 0 ? "secondary" : "outline"}
                    className="text-xs"
                  >
                    <Percent className="h-3 w-3 mr-1" />
                    {product.markupPercentage}%
                  </Badge>
                </TableCell>
                
                <TableCell>
                  <Badge variant={product.isActive ? "default" : "secondary"}>
                    {product.isActive ? 'Activo' : 'Inactivo'}
                  </Badge>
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
                        <Eye className="h-4 w-4 mr-2" />
                        Ver detalles
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <Edit className="h-4 w-4 mr-2" />
                        Editar
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <DollarSign className="h-4 w-4 mr-2" />
                        Actualizar precio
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
    </div>
  );

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Catálogo de Productos y Tarifarios</h1>
          <p className="text-muted-foreground">
            Gestiona productos, servicios y venues con sus respectivos precios y markup
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <ExcelImportModal 
            onImportComplete={handleExcelImport}
            trigger={
              <Button variant="outline">
                <Upload className="h-4 w-4 mr-2" />
                Importar Excel
              </Button>
            }
          />
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Exportar tarifario
          </Button>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Nuevo ítem
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Package className="h-4 w-4 text-blue-500" />
              <span className="text-sm text-muted-foreground">Productos</span>
            </div>
            <div className="text-2xl font-semibold mt-1 text-blue-500">
              {products.filter(p => p.type === 'product').length}
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Building className="h-4 w-4 text-green-500" />
              <span className="text-sm text-muted-foreground">Servicios</span>
            </div>
            <div className="text-2xl font-semibold mt-1 text-green-500">
              {products.filter(p => p.type === 'provider').length}
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <MapPin className="h-4 w-4 text-purple-500" />
              <span className="text-sm text-muted-foreground">Venues</span>
            </div>
            <div className="text-2xl font-semibold mt-1 text-purple-500">
              {products.filter(p => p.type === 'venue').length}
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Percent className="h-4 w-4 text-orange-500" />
              <span className="text-sm text-muted-foreground">Markup Promedio</span>
            </div>
            <div className="text-2xl font-semibold mt-1 text-orange-500">
              {(products.reduce((sum, p) => sum + p.markupPercentage, 0) / products.length).toFixed(1)}%
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex-1 min-w-64">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Buscar productos, servicios o venues..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            
            <select 
              value={typeFilter} 
              onChange={(e) => setTypeFilter(e.target.value)}
              className="border border-border rounded px-3 py-2 text-sm bg-background"
            >
              <option value="">Todos los tipos</option>
              <option value="product">Productos</option>
              <option value="provider">Servicios</option>
              <option value="venue">Venues</option>
            </select>

            <select 
              value={categoryFilter} 
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="border border-border rounded px-3 py-2 text-sm bg-background"
            >
              <option value="">Todas las categorías</option>
              {categories.map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>

            {(searchTerm || categoryFilter || typeFilter) && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setSearchTerm('');
                  setCategoryFilter('');
                  setTypeFilter('');
                }}
              >
                Limpiar filtros
              </Button>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Products Tables by Type */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="products">Productos</TabsTrigger>
          <TabsTrigger value="services">Servicios</TabsTrigger>
          <TabsTrigger value="venues">Venues</TabsTrigger>
          <TabsTrigger value="all">Ver Todo</TabsTrigger>
        </TabsList>

        <TabsContent value="products">
          {renderProductTable(filteredProducts.filter(p => p.type === 'product'), 'product')}
        </TabsContent>

        <TabsContent value="services">
          {renderProductTable(filteredProducts.filter(p => p.type === 'provider'), 'provider')}
        </TabsContent>

        <TabsContent value="venues">
          {renderProductTable(filteredProducts.filter(p => p.type === 'venue'), 'venue')}
        </TabsContent>

        <TabsContent value="all" className="space-y-8">
          {Object.entries(productsByType).map(([type, products]) => (
            <div key={type}>
              {renderProductTable(products, type)}
            </div>
          ))}
        </TabsContent>
      </Tabs>

      {/* Summary */}
      <Card>
        <CardContent className="p-4">
          <div className="flex justify-between items-center text-sm text-muted-foreground">
            <span>
              Mostrando {filteredProducts.length} de {products.length} ítems
            </span>
            <div className="flex items-center space-x-4">
              <span>Categorías: {categories.length}</span>
              <span>Ítems activos: {filteredProducts.filter(p => p.isActive).length}</span>
              <span>Última actualización: {new Date().toLocaleDateString('es-CO')}</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}