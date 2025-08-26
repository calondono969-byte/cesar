export type PEPStatus = 'Pendiente' | 'Solicitado' | 'Asignado' | 'En actualización' | 'Cerrado';

// New comprehensive project status system from the image
export type ProjectGeneralStatus = 
  | 'Sin Iniciar'
  | 'Licitación proveedor'
  | 'CP 1'
  | 'Cierre Proveedores'
  | 'CP 2'
  | 'Montaje'
  | 'CP 3'
  | 'Desmontaje'
  | 'Presentado'
  | 'Cerrado'
  | 'Kick Off Ejecución';

export type ProjectStatus = 'Borrador' | 'Aprobado' | 'En ejecución' | 'Cerrado';
export type RequisitionStatus = 'Pendiente' | 'Solicitada' | 'OC';
export type TypeOfSpend = 'Fijo' | 'Variable' | 'Activo' | 'Interno' | 'Externo';
export type Category = 'Transporte' | 'Montaje' | 'Escenografía' | 'Talento' | 'Venue' | 'Producción' | 'Marketing' | 'Catering' | 'Seguridad' | 'Audio/Video';
export type BusinessLine = 'BTL' | 'Eventos' | 'Digital' | 'Activaciones';
export type EventType = 'Lanzamiento' | 'Promocional' | 'Corporativo' | 'Festival' | 'Concierto' | 'Exhibición';

export interface Brand {
  id: string;
  name: string;
  color: string;
}

export interface Client {
  id: string;
  name: string;
  brands: Brand[];
}

export interface Project {
  id: string;
  name: string;
  client: Client;
  mondayId: string;
  pepStatus: PEPStatus;
  projectStatus: ProjectStatus;
  generalStatus: ProjectGeneralStatus;
  venue: string;
  city: string;
  briefBudgetAmount: number;
  businessLine: BusinessLine;
  projectManager: string;
  commercialGoal: string;
  eventType: EventType;
  targetMargin: number;
  actualMargin: number;
  // Updated financial fields
  agencyFeePercentage: number; // Fee de agencia %
  defaultMarkupPercentage: number; // Markup por defecto para nuevos items
}

export interface RateCard {
  id: string;
  type: 'product' | 'provider' | 'venue';
  category: Category;
  name: string;
  description: string;
  unitPrice: number;
  unit: string;
  markupPercentage: number;
  providerId?: string;
  isActive: boolean;
  lastUpdated: string;
}

export interface BudgetItem {
  id: string;
  projectId: string;
  typeOfSpend: TypeOfSpend;
  category: Category;
  resource: string;
  itemDetail: string;
  qtyPlan: number;
  costDay1Plan: number;
  costAdditionalPlan: number;
  valuePlan: number; // Total planned cost (qty * unit cost)
  qtyExec: number;
  costDay1Exec: number;
  costAdditionalExec: number;
  valueExec: number; // Total executed cost
  deviationAmount: number;
  deviationPct: number;
  requisitionId?: string;
  providerId?: string;
  // Updated financial fields - item-level markup
  markupPercentage: number; // Markup específico para este item
  clientBillingAmount: number; // valuePlan * (1 + markupPercentage/100)
  rateCardId?: string;
}

export interface Requisition {
  id: string;
  projectId: string;
  budgetItemId: string;
  status: RequisitionStatus;
  amount: number;
  providerId?: string;
  requestedBy: string;
  requestedDate: string;
  attachments?: string[];
}

export interface Provider {
  id: string;
  name: string;
  category: Category;
  rating: number;
  email: string;
  phone: string;
  defaultMarkup: number; // Markup por defecto para este proveedor
  isPreferred: boolean;
}

// Excel import types
export interface ExcelImportData {
  products: RateCard[];
  providers: Provider[];
  venues: RateCard[];
  errors: string[];
}

export interface ExcelUploadStatus {
  isUploading: boolean;
  progress: number;
  success: boolean;
  error?: string;
  importedCount: number;
}

// Category summary for client presentation
export interface CategorySummaryItem {
  category: Category;
  totalPlannedCost: number;
  totalClientBilling: number;
  totalMarkup: number;
  averageMarkupPercentage: number;
  itemCount: number;
  items: BudgetItem[];
}

// Client presentation types
export type PresentationMode = 'client' | 'internal';

export interface ClientPresentationData {
  projectInfo: {
    name: string;
    client: string;
    venue: string;
    eventType: string;
  };
  categorySummary: CategorySummaryItem[];
  financialSummary: {
    totalPlannedCost: number;
    totalClientBilling: number;
    agencyFee: number;
    finalInvoiceAmount: number;
  };
  itemDetails: BudgetItem[];
}