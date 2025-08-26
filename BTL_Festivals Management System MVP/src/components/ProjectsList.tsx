import React, { useState, useMemo } from 'react';
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";
import StatusBadge from "./StatusBadge";
import { Card } from "./ui/card";
import { Separator } from "./ui/separator";
import ExcelImportModal from "./ExcelImportModal";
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
import { 
  Plus, 
  Download, 
  Filter, 
  Search, 
  MoreHorizontal,
  Eye,
  Edit,
  Columns3,
  Upload,
  DollarSign
} from 'lucide-react';
import { mockProjects } from '../data/mockData';
import { Project, ProjectGeneralStatus } from '../types';

interface ProjectsListProps {
  onProjectSelect: (project: Project) => void;
}

export default function ProjectsList({ onProjectSelect }: ProjectsListProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string[]>([]);
  const [pepFilter, setPepFilter] = useState<string[]>([]);
  const [generalStatusFilter, setGeneralStatusFilter] = useState<string[]>([]);
  const [cityFilter, setCityFilter] = useState<string[]>([]);
  const [visibleColumns, setVisibleColumns] = useState({
    client: true,
    mondayId: true,
    pepStatus: true,
    generalStatus: true,
    venue: true,
    city: true,
    budget: true,
    businessLine: true,
    pm: true,
    goal: true,
    eventType: true,
    status: true,
    financials: true,
    margin: true
  });

  const filteredProjects = useMemo(() => {
    return mockProjects.filter(project => {
      const matchesSearch = project.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           project.client.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           project.venue.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesStatus = statusFilter.length === 0 || statusFilter.includes(project.projectStatus);
      const matchesPep = pepFilter.length === 0 || pepFilter.includes(project.pepStatus);
      const matchesGeneralStatus = generalStatusFilter.length === 0 || generalStatusFilter.includes(project.generalStatus);
      const matchesCity = cityFilter.length === 0 || cityFilter.includes(project.city);

      return matchesSearch && matchesStatus && matchesPep && matchesGeneralStatus && matchesCity;
    });
  }, [searchTerm, statusFilter, pepFilter, generalStatusFilter, cityFilter]);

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

  const formatMargin = (target: number, actual: number) => {
    const diff = actual - target;
    const color = diff >= 0 ? 'text-success' : 'text-destructive';
    return (
      <span className={color}>
        {actual.toFixed(1)}% ({diff >= 0 ? '+' : ''}{diff.toFixed(1)}%)
      </span>
    );
  };

  const handleExcelImport = (importData: any) => {
    console.log('Excel import completed:', importData);
    // Handle the imported data
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Proyectos</h1>
          <p className="text-muted-foreground">
            Gestiona todos tus proyectos de BTL y festivales
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <ExcelImportModal onImportComplete={handleExcelImport} />
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Exportar CSV
          </Button>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Nuevo proyecto
          </Button>
        </div>
      </div>

      {/* Filters */}
      <Card className="p-4">
        <div className="flex items-center space-x-4 mb-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Buscar proyectos, clientes, venues..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline">
                <Filter className="h-4 w-4 mr-2" />
                Estado Proyecto
                {statusFilter.length > 0 && (
                  <Badge variant="secondary" className="ml-2">
                    {statusFilter.length}
                  </Badge>
                )}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuLabel>Estado del Proyecto</DropdownMenuLabel>
              <DropdownMenuSeparator />
              {['Borrador', 'Aprobado', 'En ejecución', 'Cerrado'].map((status) => (
                <DropdownMenuCheckboxItem
                  key={status}
                  checked={statusFilter.includes(status)}
                  onCheckedChange={(checked) => {
                    if (checked) {
                      setStatusFilter([...statusFilter, status]);
                    } else {
                      setStatusFilter(statusFilter.filter(s => s !== status));
                    }
                  }}
                >
                  {status}
                </DropdownMenuCheckboxItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline">
                <Filter className="h-4 w-4 mr-2" />
                Estado General
                {generalStatusFilter.length > 0 && (
                  <Badge variant="secondary" className="ml-2">
                    {generalStatusFilter.length}
                  </Badge>
                )}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuLabel>Estado General</DropdownMenuLabel>
              <DropdownMenuSeparator />
              {['Sin Iniciar', 'Licitación proveedor', 'CP 1', 'Cierre Proveedores', 'CP 2', 'Montaje', 'CP 3', 'Desmontaje', 'Presentado', 'Cerrado', 'Kick Off Ejecución'].map((status) => (
                <DropdownMenuCheckboxItem
                  key={status}
                  checked={generalStatusFilter.includes(status)}
                  onCheckedChange={(checked) => {
                    if (checked) {
                      setGeneralStatusFilter([...generalStatusFilter, status]);
                    } else {
                      setGeneralStatusFilter(generalStatusFilter.filter(s => s !== status));
                    }
                  }}
                >
                  {status}
                </DropdownMenuCheckboxItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline">
                <Filter className="h-4 w-4 mr-2" />
                Estado PEP
                {pepFilter.length > 0 && (
                  <Badge variant="secondary" className="ml-2">
                    {pepFilter.length}
                  </Badge>
                )}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuLabel>Estado PEP</DropdownMenuLabel>
              <DropdownMenuSeparator />
              {['Pendiente', 'Solicitado', 'Asignado', 'En actualización', 'Cerrado'].map((status) => (
                <DropdownMenuCheckboxItem
                  key={status}
                  checked={pepFilter.includes(status)}
                  onCheckedChange={(checked) => {
                    if (checked) {
                      setPepFilter([...pepFilter, status]);
                    } else {
                      setPepFilter(pepFilter.filter(s => s !== status));
                    }
                  }}
                >
                  {status}
                </DropdownMenuCheckboxItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline">
                <Columns3 className="h-4 w-4 mr-2" />
                Columnas
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuLabel>Columnas Visibles</DropdownMenuLabel>
              <DropdownMenuSeparator />
              {Object.entries({
                client: 'Cliente',
                mondayId: 'Monday ID',
                pepStatus: 'Estado PEP',
                generalStatus: 'Estado General',
                venue: 'Venue',
                city: 'Ciudad',
                budget: 'Presupuesto',
                businessLine: 'Línea de Negocio',
                pm: 'Project Manager',
                goal: 'Objetivo Comercial',
                eventType: 'Tipo de Evento',
                status: 'Estado Proyecto',
                financials: 'Financiero',
                margin: 'Margen'
              }).map(([key, label]) => (
                <DropdownMenuCheckboxItem
                  key={key}
                  checked={visibleColumns[key as keyof typeof visibleColumns]}
                  onCheckedChange={(checked) => {
                    setVisibleColumns(prev => ({
                      ...prev,
                      [key]: checked
                    }));
                  }}
                >
                  {label}
                </DropdownMenuCheckboxItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {/* Active filters */}
        {(statusFilter.length > 0 || pepFilter.length > 0 || generalStatusFilter.length > 0 || cityFilter.length > 0) && (
          <div className="flex items-center space-x-2 text-sm">
            <span className="text-muted-foreground">Filtros activos:</span>
            {statusFilter.map(status => (
              <Badge key={status} variant="secondary">
                Estado: {status}
              </Badge>
            ))}
            {pepFilter.map(status => (
              <Badge key={status} variant="secondary">
                PEP: {status}
              </Badge>
            ))}
            {generalStatusFilter.map(status => (
              <Badge key={status} variant="secondary">
                General: {status}
              </Badge>
            ))}
            {cityFilter.map(city => (
              <Badge key={city} variant="secondary">
                Ciudad: {city}
              </Badge>
            ))}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setStatusFilter([]);
                setPepFilter([]);
                setGeneralStatusFilter([]);
                setCityFilter([]);
              }}
            >
              Limpiar filtros
            </Button>
          </div>
        )}
      </Card>

      {/* Projects Table */}
      <Card>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Proyecto</TableHead>
                {visibleColumns.client && <TableHead>Cliente</TableHead>}
                {visibleColumns.mondayId && <TableHead>Monday ID</TableHead>}
                {visibleColumns.pepStatus && <TableHead>Estado PEP</TableHead>}
                {visibleColumns.generalStatus && <TableHead>Estado General</TableHead>}
                {visibleColumns.venue && <TableHead>Venue</TableHead>}
                {visibleColumns.city && <TableHead>Ciudad</TableHead>}
                {visibleColumns.budget && <TableHead>Presupuesto Brief</TableHead>}
                {visibleColumns.financials && <TableHead>Facturación Cliente</TableHead>}
                {visibleColumns.businessLine && <TableHead>Línea de Negocio</TableHead>}
                {visibleColumns.pm && <TableHead>Project Manager</TableHead>}
                {visibleColumns.goal && <TableHead>Objetivo Comercial</TableHead>}
                {visibleColumns.eventType && <TableHead>Tipo de Evento</TableHead>}
                {visibleColumns.status && <TableHead>Estado Proyecto</TableHead>}
                {visibleColumns.margin && <TableHead>Margen</TableHead>}
                <TableHead className="w-12"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredProjects.map((project) => (
                <TableRow 
                  key={project.id} 
                  className="cursor-pointer hover:bg-muted/50"
                  onClick={() => onProjectSelect(project)}
                >
                  <TableCell className="font-medium">{project.name}</TableCell>
                  {visibleColumns.client && (
                    <TableCell>
                      <div>
                        <div>{project.client.name}</div>
                        <div className="flex flex-wrap gap-1 mt-1">
                          {project.client.brands.slice(0, 2).map(brand => (
                            <Badge key={brand.id} variant="outline" className="text-xs">
                              {brand.name}
                            </Badge>
                          ))}
                          {project.client.brands.length > 2 && (
                            <Badge variant="outline" className="text-xs">
                              +{project.client.brands.length - 2}
                            </Badge>
                          )}
                        </div>
                      </div>
                    </TableCell>
                  )}
                  {visibleColumns.mondayId && <TableCell>{project.mondayId}</TableCell>}
                  {visibleColumns.pepStatus && (
                    <TableCell>
                      <StatusBadge status={project.pepStatus} type="pep" />
                    </TableCell>
                  )}
                  {visibleColumns.generalStatus && (
                    <TableCell>
                      <StatusBadge status={project.generalStatus} type="general" />
                    </TableCell>
                  )}
                  {visibleColumns.venue && <TableCell>{project.venue}</TableCell>}
                  {visibleColumns.city && <TableCell>{project.city}</TableCell>}
                  {visibleColumns.budget && <TableCell>{formatCurrencyShort(project.briefBudgetAmount)}</TableCell>}
                  {visibleColumns.financials && (
                    <TableCell>
                      <div className="flex items-center space-x-1">
                        <DollarSign className="h-3 w-3 text-primary" />
                        <span className="font-medium text-primary">
                          {formatCurrencyShort(project.briefBudgetAmount * 1.2)} {/* Estimación basada en markup promedio */}
                        </span>
                      </div>
                      <div className="text-xs text-muted-foreground">
                        Fee: {project.agencyFeePercentage}%
                      </div>
                    </TableCell>
                  )}
                  {visibleColumns.businessLine && <TableCell>{project.businessLine}</TableCell>}
                  {visibleColumns.pm && <TableCell>{project.projectManager}</TableCell>}
                  {visibleColumns.goal && (
                    <TableCell className="max-w-xs">
                      <div className="truncate" title={project.commercialGoal}>
                        {project.commercialGoal}
                      </div>
                    </TableCell>
                  )}
                  {visibleColumns.eventType && <TableCell>{project.eventType}</TableCell>}
                  {visibleColumns.status && (
                    <TableCell>
                      <StatusBadge status={project.projectStatus} type="project" />
                    </TableCell>
                  )}
                  {visibleColumns.margin && (
                    <TableCell>
                      {formatMargin(project.targetMargin, project.actualMargin)}
                    </TableCell>
                  )}
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => onProjectSelect(project)}>
                          <Eye className="h-4 w-4 mr-2" />
                          Ver detalle
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Edit className="h-4 w-4 mr-2" />
                          Editar
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </Card>

      {/* Results summary */}
      <div className="flex justify-between items-center text-sm text-muted-foreground">
        <div>
          Mostrando {filteredProjects.length} de {mockProjects.length} proyectos
        </div>
        <div className="flex items-center space-x-4">
          <span>Total Facturación: {formatCurrencyShort(filteredProjects.reduce((sum, p) => sum + (p.briefBudgetAmount * 1.2), 0))}</span>
        </div>
      </div>
    </div>
  );
}