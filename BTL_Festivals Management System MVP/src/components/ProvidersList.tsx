import React, { useState } from 'react';
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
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
import NewProviderForm from "./NewProviderForm";
import { 
  Search, 
  Filter, 
  MoreHorizontal,
  Edit,
  Trash2,
  Star,
  Mail,
  Phone,
  Building,
  Download,
  Eye,
  Heart,
  HeartOff
} from 'lucide-react';
import { Provider, Category } from '../types';
import { mockProviders } from '../data/mockData';

export default function ProvidersList() {
  const [providers, setProviders] = useState<Provider[]>(mockProviders);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('');
  const [preferredFilter, setPreferredFilter] = useState<'all' | 'preferred' | 'standard'>('all');
  const [ratingFilter, setRatingFilter] = useState<number>(0);

  const formatPhone = (phone: string) => {
    return phone.replace(/(\+57)(\d{1})(\d{3})(\d{4})/, '$1 $2 $3-$4');
  };

  const filteredProviders = providers.filter(provider => {
    const matchesSearch = provider.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         provider.email.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCategory = categoryFilter === '' || provider.category === categoryFilter;
    
    const matchesPreferred = preferredFilter === 'all' || 
                           (preferredFilter === 'preferred' && provider.isPreferred) ||
                           (preferredFilter === 'standard' && !provider.isPreferred);
    
    const matchesRating = provider.rating >= ratingFilter;

    return matchesSearch && matchesCategory && matchesPreferred && matchesRating;
  });

  const categories = Array.from(new Set(providers.map(p => p.category)));

  const handleCreateProvider = (newProviderData: Omit<Provider, 'id'>) => {
    const newProvider: Provider = {
      ...newProviderData,
      id: (providers.length + 1).toString()
    };
    setProviders([...providers, newProvider]);
  };

  const togglePreferred = (providerId: string) => {
    setProviders(providers.map(provider => 
      provider.id === providerId 
        ? { ...provider, isPreferred: !provider.isPreferred }
        : provider
    ));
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
    return colors[category as keyof typeof colors] || 'bg-neutral-600 text-white';
  };

  const renderRating = (rating: number) => {
    return (
      <div className="flex items-center space-x-1">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            className={`h-3 w-3 ${
              i < rating ? 'text-yellow-500 fill-current' : 'text-muted-foreground'
            }`}
          />
        ))}
        <span className="text-xs text-muted-foreground ml-1">({rating})</span>
      </div>
    );
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Directorio de Proveedores</h1>
          <p className="text-muted-foreground">
            Gestiona todos los proveedores y sus datos de contacto
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Exportar
          </Button>
          <NewProviderForm onProviderCreate={handleCreateProvider} />
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Building className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">Total Proveedores</span>
            </div>
            <div className="text-2xl font-semibold mt-1">{providers.length}</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Heart className="h-4 w-4 text-red-500" />
              <span className="text-sm text-muted-foreground">Preferidos</span>
            </div>
            <div className="text-2xl font-semibold mt-1 text-red-500">
              {providers.filter(p => p.isPreferred).length}
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Star className="h-4 w-4 text-yellow-500" />
              <span className="text-sm text-muted-foreground">Rating Promedio</span>
            </div>
            <div className="text-2xl font-semibold mt-1 text-yellow-500">
              {(providers.reduce((sum, p) => sum + p.rating, 0) / providers.length).toFixed(1)}
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Filter className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">Categorías</span>
            </div>
            <div className="text-2xl font-semibold mt-1">{categories.length}</div>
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
                  placeholder="Buscar proveedores por nombre o email..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            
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

            <select 
              value={preferredFilter} 
              onChange={(e) => setPreferredFilter(e.target.value as 'all' | 'preferred' | 'standard')}
              className="border border-border rounded px-3 py-2 text-sm bg-background"
            >
              <option value="all">Todos los proveedores</option>
              <option value="preferred">Solo preferidos</option>
              <option value="standard">Solo estándar</option>
            </select>

            <select 
              value={ratingFilter} 
              onChange={(e) => setRatingFilter(Number(e.target.value))}
              className="border border-border rounded px-3 py-2 text-sm bg-background"
            >
              <option value={0}>Cualquier rating</option>
              <option value={4}>4+ estrellas</option>
              <option value={4.5}>4.5+ estrellas</option>
              <option value={5}>5 estrellas</option>
            </select>

            {(searchTerm || categoryFilter || preferredFilter !== 'all' || ratingFilter > 0) && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setSearchTerm('');
                  setCategoryFilter('');
                  setPreferredFilter('all');
                  setRatingFilter(0);
                }}
              >
                Limpiar filtros
              </Button>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Providers Table */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span>Proveedores ({filteredProviders.length})</span>
            <div className="flex items-center space-x-2">
              <Badge variant="secondary" className="text-xs">
                {filteredProviders.filter(p => p.isPreferred).length} preferidos
              </Badge>
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Proveedor</TableHead>
                  <TableHead>Categoría</TableHead>
                  <TableHead>Contacto</TableHead>
                  <TableHead>Rating</TableHead>
                  <TableHead>Markup</TableHead>
                  <TableHead>Estado</TableHead>
                  <TableHead className="w-12"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredProviders.map((provider) => (
                  <TableRow key={provider.id} className="hover:bg-muted/50">
                    <TableCell>
                      <div className="flex items-start space-x-3">
                        <div className="flex-1">
                          <div className="flex items-center space-x-2">
                            <span className="font-medium">{provider.name}</span>
                            {provider.isPreferred && (
                              <Heart className="h-4 w-4 text-red-500 fill-current" />
                            )}
                          </div>
                          <div className="text-sm text-muted-foreground">
                            ID: {provider.id}
                          </div>
                        </div>
                      </div>
                    </TableCell>
                    
                    <TableCell>
                      <Badge className={getCategoryBadge(provider.category)}>
                        {provider.category}
                      </Badge>
                    </TableCell>
                    
                    <TableCell>
                      <div className="space-y-1">
                        <div className="flex items-center space-x-1 text-sm">
                          <Mail className="h-3 w-3 text-muted-foreground" />
                          <span>{provider.email}</span>
                        </div>
                        <div className="flex items-center space-x-1 text-sm">
                          <Phone className="h-3 w-3 text-muted-foreground" />
                          <span>{formatPhone(provider.phone)}</span>
                        </div>
                      </div>
                    </TableCell>
                    
                    <TableCell>
                      {renderRating(provider.rating)}
                    </TableCell>
                    
                    <TableCell>
                      <Badge variant="outline" className="font-mono">
                        {provider.defaultMarkup}%
                      </Badge>
                    </TableCell>
                    
                    <TableCell>
                      <div className="flex items-center space-x-2">
                        <Badge 
                          variant={provider.isPreferred ? "default" : "secondary"}
                          className="text-xs"
                        >
                          {provider.isPreferred ? 'Preferido' : 'Estándar'}
                        </Badge>
                      </div>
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
                          <DropdownMenuItem onClick={() => togglePreferred(provider.id)}>
                            {provider.isPreferred ? (
                              <>
                                <HeartOff className="h-4 w-4 mr-2" />
                                Quitar de preferidos
                              </>
                            ) : (
                              <>
                                <Heart className="h-4 w-4 mr-2" />
                                Marcar como preferido
                              </>
                            )}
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

          {filteredProviders.length === 0 && (
            <div className="text-center py-8">
              <Building className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="font-medium mb-2">No se encontraron proveedores</h3>
              <p className="text-sm text-muted-foreground mb-4">
                {searchTerm || categoryFilter || preferredFilter !== 'all' || ratingFilter > 0
                  ? "Intenta ajustar los filtros de búsqueda"
                  : "Aún no tienes proveedores registrados"
                }
              </p>
              {!searchTerm && !categoryFilter && preferredFilter === 'all' && ratingFilter === 0 && (
                <NewProviderForm 
                  onProviderCreate={handleCreateProvider}
                  trigger={
                    <Button>
                      <Building className="h-4 w-4 mr-2" />
                      Agregar primer proveedor
                    </Button>
                  }
                />
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}