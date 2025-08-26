import React, { useState } from 'react';
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import StatusBadge from "./StatusBadge";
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
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { 
  MoreHorizontal, 
  Plus, 
  FileText, 
  Download,
  Calendar,
  User,
  Building,
  CheckCircle,
  Clock,
  AlertCircle
} from 'lucide-react';
import { mockRequisitions, mockBudgetItems, mockProviders } from '../data/mockData';
import { RequisitionStatus } from '../types';

interface RequisitionsListProps {
  projectId: string;
}

export default function RequisitionsList({ projectId }: RequisitionsListProps) {
  const [statusFilter, setStatusFilter] = useState<RequisitionStatus | 'all'>('all');
  
  const projectRequisitions = mockRequisitions.filter(req => req.projectId === projectId);
  
  const filteredRequisitions = statusFilter === 'all' 
    ? projectRequisitions 
    : projectRequisitions.filter(req => req.status === statusFilter);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('es-CO', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const getBudgetItemName = (budgetItemId: string) => {
    const item = mockBudgetItems.find(item => item.id === budgetItemId);
    return item ? `${item.resource} - ${item.category}` : 'Ítem no encontrado';
  };

  const getProviderName = (providerId?: string) => {
    if (!providerId) return '-';
    const provider = mockProviders.find(p => p.id === providerId);
    return provider?.name || 'Proveedor no encontrado';
  };

  const getStatusIcon = (status: RequisitionStatus) => {
    switch (status) {
      case 'Pendiente':
        return <Clock className="h-4 w-4 text-neutral-500" />;
      case 'Solicitada':
        return <AlertCircle className="h-4 w-4 text-info" />;
      case 'OC':
        return <CheckCircle className="h-4 w-4 text-success" />;
    }
  };

  const statusCounts = {
    all: projectRequisitions.length,
    Pendiente: projectRequisitions.filter(r => r.status === 'Pendiente').length,
    Solicitada: projectRequisitions.filter(r => r.status === 'Solicitada').length,
    OC: projectRequisitions.filter(r => r.status === 'OC').length,
  };

  const totalAmount = projectRequisitions.reduce((sum, req) => sum + req.amount, 0);
  const approvedAmount = projectRequisitions
    .filter(req => req.status === 'OC')
    .reduce((sum, req) => sum + req.amount, 0);

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreforeground">
              Total Requisiciones
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center space-x-2">
              <span className="text-2xl font-semibold">{statusCounts.all}</span>
              <FileText className="h-5 w-5 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Monto Total
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold">
              {formatCurrency(totalAmount)}
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Aprobado (OC)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold text-success">
              {formatCurrency(approvedAmount)}
            </div>
            <div className="text-sm text-muted-foreground">
              {statusCounts.OC} de {statusCounts.all} requisiciones
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Pendientes
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-sm">Pendiente</span>
                <Badge variant="secondary">{statusCounts.Pendiente}</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Solicitada</span>
                <Badge className="bg-info text-info-foreground">{statusCounts.Solicitada}</Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Button
            variant={statusFilter === 'all' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setStatusFilter('all')}
          >
            Todas ({statusCounts.all})
          </Button>
          <Button
            variant={statusFilter === 'Pendiente' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setStatusFilter('Pendiente')}
          >
            Pendiente ({statusCounts.Pendiente})
          </Button>
          <Button
            variant={statusFilter === 'Solicitada' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setStatusFilter('Solicitada')}
          >
            Solicitada ({statusCounts.Solicitada})
          </Button>
          <Button
            variant={statusFilter === 'OC' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setStatusFilter('OC')}
          >
            OC ({statusCounts.OC})
          </Button>
        </div>
        
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          Nueva Requisición
        </Button>
      </div>

      {/* Requisitions Table */}
      <Card>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Estado</TableHead>
                <TableHead>Ítem Vinculado</TableHead>
                <TableHead>Proveedor</TableHead>
                <TableHead className="text-right">Monto</TableHead>
                <TableHead>Solicitante</TableHead>
                <TableHead>Fecha Solicitud</TableHead>
                <TableHead>Adjuntos</TableHead>
                <TableHead className="w-12"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredRequisitions.map((requisition) => (
                <TableRow key={requisition.id}>
                  <TableCell>
                    <div className="flex items-center space-x-2">
                      {getStatusIcon(requisition.status)}
                      <StatusBadge status={requisition.status} type="requisition" />
                    </div>
                  </TableCell>
                  <TableCell className="font-medium">
                    {getBudgetItemName(requisition.budgetItemId)}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-2">
                      <Building className="h-4 w-4 text-muted-foreground" />
                      <span>{getProviderName(requisition.providerId)}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-right font-medium">
                    {formatCurrency(requisition.amount)}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-2">
                      <User className="h-4 w-4 text-muted-foreground" />
                      <span>{requisition.requestedBy}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-2">
                      <Calendar className="h-4 w-4 text-muted-foreground" />
                      <span>{formatDate(requisition.requestedDate)}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    {requisition.attachments && requisition.attachments.length > 0 ? (
                      <div className="flex items-center space-x-1">
                        <FileText className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm">{requisition.attachments.length} archivo{requisition.attachments.length > 1 ? 's' : ''}</span>
                      </div>
                    ) : (
                      <span className="text-sm text-muted-foreground">-</span>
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
                        <DropdownMenuItem>
                          <FileText className="h-4 w-4 mr-2" />
                          Ver detalles
                        </DropdownMenuItem>
                        {requisition.attachments && requisition.attachments.length > 0 && (
                          <DropdownMenuItem>
                            <Download className="h-4 w-4 mr-2" />
                            Descargar adjuntos
                          </DropdownMenuItem>
                        )}
                        {requisition.status === 'Pendiente' && (
                          <DropdownMenuItem>
                            <CheckCircle className="h-4 w-4 mr-2" />
                            Marcar como solicitada
                          </DropdownMenuItem>
                        )}
                        {requisition.status === 'Solicitada' && (
                          <DropdownMenuItem>
                            <CheckCircle className="h-4 w-4 mr-2" />
                            Convertir a OC
                          </DropdownMenuItem>
                        )}
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
        
        {filteredRequisitions.length === 0 && (
          <div className="p-8 text-center">
            <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-medium mb-2">No hay requisiciones</h3>
            <p className="text-muted-foreground mb-4">
              {statusFilter === 'all' 
                ? 'No se han creado requisiciones para este proyecto'
                : `No hay requisiciones con estado "${statusFilter}"`
              }
            </p>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Crear primera requisición
            </Button>
          </div>
        )}
      </Card>

      {/* Workflow Help */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <AlertCircle className="h-5 w-5" />
            <span>Flujo de Requisiciones</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center space-x-4 text-sm">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded-full bg-neutral-500"></div>
              <span>Pendiente</span>
            </div>
            <span>→</span>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded-full bg-info"></div>
              <span>Solicitada</span>
            </div>
            <span>→</span>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded-full bg-success"></div>
              <span>Orden de Compra (OC)</span>
            </div>
          </div>
          <p className="text-sm text-muted-foreground mt-2">
            Las requisiciones avanzan únicamente hacia adelante en el flujo. Una vez aprobada una OC, no puede regresar a estados anteriores.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}