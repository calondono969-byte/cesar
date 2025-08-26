import { Badge } from "./ui/badge";
import { PEPStatus, ProjectStatus, ProjectGeneralStatus, RequisitionStatus } from '../types';

interface StatusBadgeProps {
  status: PEPStatus | ProjectStatus | ProjectGeneralStatus | RequisitionStatus;
  type: 'pep' | 'project' | 'general' | 'requisition';
}

export default function StatusBadge({ status, type }: StatusBadgeProps) {
  const getStatusConfig = () => {
    if (type === 'pep') {
      switch (status as PEPStatus) {
        case 'Pendiente':
          return { color: 'bg-neutral-500 text-white', label: 'Pendiente' };
        case 'Solicitado':
          return { color: 'bg-info text-info-foreground', label: 'Solicitado' };
        case 'Asignado':
          return { color: 'bg-primary text-primary-foreground', label: 'Asignado' };
        case 'En actualización':
          return { color: 'bg-warning text-warning-foreground', label: 'En actualización' };
        case 'Cerrado':
          return { color: 'bg-success text-success-foreground', label: 'Cerrado' };
      }
    }

    if (type === 'project') {
      switch (status as ProjectStatus) {
        case 'Borrador':
          return { color: 'bg-neutral-400 text-white', label: 'Borrador' };
        case 'Aprobado':
          return { color: 'bg-info text-info-foreground', label: 'Aprobado' };
        case 'En ejecución':
          return { color: 'bg-warning text-warning-foreground', label: 'En ejecución' };
        case 'Cerrado':
          return { color: 'bg-success text-success-foreground', label: 'Cerrado' };
      }
    }

    // New comprehensive general status system
    if (type === 'general') {
      switch (status as ProjectGeneralStatus) {
        case 'Sin Iniciar':
          return { color: 'bg-neutral-500 text-white', label: 'Sin Iniciar' };
        case 'Licitación proveedor':
          return { color: 'bg-pink-500 text-white', label: 'Licitación proveedor' };
        case 'CP 1':
          return { color: 'bg-yellow-500 text-black', label: 'CP 1' };
        case 'Cierre Proveedores':
          return { color: 'bg-yellow-600 text-white', label: 'Cierre Proveedores' };
        case 'CP 2':
          return { color: 'bg-purple-500 text-white', label: 'CP 2' };
        case 'Montaje':
          return { color: 'bg-orange-500 text-white', label: 'Montaje' };
        case 'CP 3':
          return { color: 'bg-red-600 text-white', label: 'CP 3' };
        case 'Desmontaje':
          return { color: 'bg-neutral-700 text-white', label: 'Desmontaje' };
        case 'Presentado':
          return { color: 'bg-blue-500 text-white', label: 'Presentado' };
        case 'Cerrado':
          return { color: 'bg-green-500 text-white', label: 'Cerrado' };
        case 'Kick Off Ejecución':
          return { color: 'bg-cyan-500 text-white', label: 'Kick Off Ejecución' };
      }
    }

    if (type === 'requisition') {
      switch (status as RequisitionStatus) {
        case 'Pendiente':
          return { color: 'bg-neutral-500 text-white', label: 'Pendiente' };
        case 'Solicitada':
          return { color: 'bg-info text-info-foreground', label: 'Solicitada' };
        case 'OC':
          return { color: 'bg-success text-success-foreground', label: 'OC' };
      }
    }

    return { color: 'bg-neutral-500 text-white', label: status };
  };

  const config = getStatusConfig();

  return (
    <Badge className={`${config.color} font-medium text-xs px-2 py-1 whitespace-nowrap`}>
      {config.label}
    </Badge>
  );
}