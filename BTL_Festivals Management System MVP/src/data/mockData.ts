import { Project, BudgetItem, Requisition, Provider, Client, RateCard } from '../types';

export const mockClients: Client[] = [
  {
    id: '1',
    name: 'Coca-Cola Company',
    brands: [
      { id: '1', name: 'Coca-Cola', color: '#FF0000' },
      { id: '2', name: 'Sprite', color: '#00FF00' },
      { id: '3', name: 'Fanta', color: '#FF8000' }
    ]
  },
  {
    id: '2',
    name: 'Unilever',
    brands: [
      { id: '4', name: 'Dove', color: '#0066CC' },
      { id: '5', name: 'Axe', color: '#000000' }
    ]
  },
  {
    id: '3',
    name: 'P&G',
    brands: [
      { id: '6', name: 'Pantene', color: '#FFD700' },
      { id: '7', name: 'Head & Shoulders', color: '#4169E1' }
    ]
  }
];

export const mockProjects: Project[] = [
  {
    id: '1',
    name: 'Festival de Música Coca-Cola 2024',
    client: mockClients[0],
    mondayId: 'MON-2024-001',
    pepStatus: 'Asignado',
    projectStatus: 'En ejecución',
    generalStatus: 'CP 2',
    venue: 'Estadio Nacional',
    city: 'Bogotá',
    briefBudgetAmount: 850000000,
    businessLine: 'Eventos',
    projectManager: 'María González',
    commercialGoal: 'Incrementar brand awareness de Coca-Cola en segmento joven (18-25 años) en un 15% durante Q4',
    eventType: 'Festival',
    targetMargin: 18.5,
    actualMargin: 16.2,
    agencyFeePercentage: 12, // 12% fee de agencia
    defaultMarkupPercentage: 20, // 20% markup por defecto para nuevos items
  },
  {
    id: '2',
    name: 'Lanzamiento Dove Men+Care',
    client: mockClients[1],
    mondayId: 'MON-2024-002',
    pepStatus: 'En actualización',
    projectStatus: 'Aprobado',
    generalStatus: 'Licitación proveedor',
    venue: 'Centro Comercial Andino',
    city: 'Bogotá',
    briefBudgetAmount: 320000000,
    businessLine: 'BTL',
    projectManager: 'Carlos Ruiz',
    commercialGoal: 'Posicionar nueva línea masculina de Dove con activaciones experienciales en 5 ciudades principales',
    eventType: 'Lanzamiento',
    targetMargin: 22.0,
    actualMargin: 24.5,
    agencyFeePercentage: 15,
    defaultMarkupPercentage: 25,
  },
  {
    id: '3',
    name: 'Activación Pantene Fashion Week',
    client: mockClients[2],
    mondayId: 'MON-2024-003',
    pepStatus: 'Cerrado',
    projectStatus: 'Cerrado',
    generalStatus: 'Cerrado',
    venue: 'Hotel Tequendama',
    city: 'Bogotá',
    briefBudgetAmount: 180000000,
    businessLine: 'Activaciones',
    projectManager: 'Ana Morales',
    commercialGoal: 'Asociar marca Pantene con moda y belleza a través de patrocinio de Fashion Week',
    eventType: 'Promocional',
    targetMargin: 25.0,
    actualMargin: 27.3,
    agencyFeePercentage: 10,
    defaultMarkupPercentage: 18,
  }
];

export const mockRateCards: RateCard[] = [
  {
    id: '1',
    type: 'product',
    category: 'Audio/Video',
    name: 'Moving Head LED 200W',
    description: 'Cabeza móvil LED profesional con DMX',
    unitPrice: 350000,
    unit: 'unidad/día',
    markupPercentage: 25,
    providerId: '2',
    isActive: true,
    lastUpdated: '2024-01-15',
  },
  {
    id: '2',
    type: 'product',
    category: 'Escenografía',
    name: 'Truss Triangular 3m',
    description: 'Estructura triangular de aluminio 290mm',
    unitPrice: 85000,
    unit: 'metro/día',
    markupPercentage: 20,
    providerId: '1',
    isActive: true,
    lastUpdated: '2024-01-15',
  },
  {
    id: '3',
    type: 'venue',
    category: 'Venue',
    name: 'Hotel Tequendama - Salón Principal',
    description: 'Salón principal con capacidad para 300 personas',
    unitPrice: 850000,
    unit: 'hora',
    markupPercentage: 15,
    isActive: true,
    lastUpdated: '2024-01-15',
  }
];

export const mockBudgetItems: BudgetItem[] = [
  // Festival Coca-Cola items with item-level markup
  {
    id: '1',
    projectId: '1',
    typeOfSpend: 'Variable',
    category: 'Escenografía',
    resource: 'Escenario Principal',
    itemDetail: 'Construcción y montaje escenario 40x20m con estructura metálica',
    qtyPlan: 1,
    costDay1Plan: 85000000,
    costAdditionalPlan: 0,
    valuePlan: 85000000, // Costo planeado
    qtyExec: 1,
    costDay1Exec: 92000000,
    costAdditionalExec: 0,
    valueExec: 92000000, // Costo ejecutado
    deviationAmount: 7000000,
    deviationPct: 8.24,
    requisitionId: '1',
    providerId: '1',
    markupPercentage: 20, // 20% markup para este item
    clientBillingAmount: 102000000, // 85000000 * (1 + 0.20) = 102M
    rateCardId: '2',
  },
  {
    id: '2',
    projectId: '1',
    typeOfSpend: 'Variable',
    category: 'Audio/Video',
    resource: 'Sistema de Sonido',
    itemDetail: 'Line Array L-Acoustics K2 + amplificación + técnicos',
    qtyPlan: 1,
    costDay1Plan: 45000000,
    costAdditionalPlan: 5000000,
    valuePlan: 50000000,
    qtyExec: 1,
    costDay1Exec: 45000000,
    costAdditionalExec: 3500000,
    valueExec: 48500000,
    deviationAmount: -1500000,
    deviationPct: -3.0,
    requisitionId: '2',
    providerId: '2',
    markupPercentage: 25, // 25% markup para audio/video
    clientBillingAmount: 62500000, // 50000000 * (1 + 0.25) = 62.5M
    rateCardId: '1',
  },
  {
    id: '3',
    projectId: '1',
    typeOfSpend: 'Variable',
    category: 'Talento',
    resource: 'Artista Principal',
    itemDetail: 'Cachorro de Jesse & Joy - presentación 90 minutos',
    qtyPlan: 1,
    costDay1Plan: 120000000,
    costAdditionalPlan: 0,
    valuePlan: 120000000,
    qtyExec: 1,
    costDay1Exec: 125000000,
    costAdditionalExec: 0,
    valueExec: 125000000,
    deviationAmount: 5000000,
    deviationPct: 4.17,
    requisitionId: '3',
    providerId: '3',
    markupPercentage: 0, // Sin markup para talento (pasa directo)
    clientBillingAmount: 120000000, // 120000000 * (1 + 0.00) = 120M
  },
  {
    id: '4',
    projectId: '1',
    typeOfSpend: 'Fijo',
    category: 'Seguridad',
    resource: 'Personal de Seguridad',
    itemDetail: '50 guardas de seguridad por 12 horas',
    qtyPlan: 50,
    costDay1Plan: 150000,
    costAdditionalPlan: 0,
    valuePlan: 7500000,
    qtyExec: 55,
    costDay1Exec: 150000,
    costAdditionalExec: 0,
    valueExec: 8250000,
    deviationAmount: 750000,
    deviationPct: 10.0,
    requisitionId: '4',
    providerId: '4',
    markupPercentage: 18, // 18% markup para seguridad
    clientBillingAmount: 8850000, // 7500000 * (1 + 0.18) = 8.85M
  },
  {
    id: '5',
    projectId: '1',
    typeOfSpend: 'Variable',
    category: 'Venue',
    resource: 'Alquiler Estadio',
    itemDetail: 'Alquiler Estadio Nacional por 2 días completos',
    qtyPlan: 2,
    costDay1Plan: 15000000,
    costAdditionalPlan: 0,
    valuePlan: 30000000,
    qtyExec: 2,
    costDay1Exec: 15000000,
    costAdditionalExec: 0,
    valueExec: 30000000,
    deviationAmount: 0,
    deviationPct: 0,
    requisitionId: '5',
    providerId: '5',
    markupPercentage: 15, // 15% markup para venue
    clientBillingAmount: 34500000, // 30000000 * (1 + 0.15) = 34.5M
  },
  {
    id: '6',
    projectId: '1',
    typeOfSpend: 'Variable',
    category: 'Producción',
    resource: 'Coordinación General',
    itemDetail: 'Equipo de producción y coordinación general del evento',
    qtyPlan: 1,
    costDay1Plan: 25000000,
    costAdditionalPlan: 0,
    valuePlan: 25000000,
    qtyExec: 1,
    costDay1Exec: 28000000,
    costAdditionalExec: 0,
    valueExec: 28000000,
    deviationAmount: 3000000,
    deviationPct: 12.0,
    requisitionId: '6',
    providerId: '6',
    markupPercentage: 30, // 30% markup para servicios de producción
    clientBillingAmount: 32500000, // 25000000 * (1 + 0.30) = 32.5M
  },
  // Dove Men+Care items
  {
    id: '7',
    projectId: '2',
    typeOfSpend: 'Variable',
    category: 'Montaje',
    resource: 'Stand Interactivo',
    itemDetail: 'Construcción stand 6x4m con experiencia de realidad virtual',
    qtyPlan: 1,
    costDay1Plan: 25000000,
    costAdditionalPlan: 0,
    valuePlan: 25000000,
    qtyExec: 1,
    costDay1Exec: 23000000,
    costAdditionalExec: 0,
    valueExec: 23000000,
    deviationAmount: -2000000,
    deviationPct: -8.0,
    requisitionId: '7',
    providerId: '7',
    markupPercentage: 25, // 25% markup para montaje
    clientBillingAmount: 31250000, // 25000000 * (1 + 0.25) = 31.25M
  }
];

export const mockRequisitions: Requisition[] = [
  {
    id: '1',
    projectId: '1',
    budgetItemId: '1',
    status: 'OC',
    amount: 92000000,
    providerId: '1',
    requestedBy: 'María González',
    requestedDate: '2024-01-15',
    attachments: ['cotizacion_escenario.pdf', 'planos_tecnicos.dwg']
  },
  {
    id: '2',
    projectId: '1',
    budgetItemId: '2',
    status: 'OC',
    amount: 48500000,
    providerId: '2',
    requestedBy: 'María González',
    requestedDate: '2024-01-18',
    attachments: ['cotizacion_audio.pdf']
  },
  {
    id: '3',
    projectId: '1',
    budgetItemId: '3',
    status: 'Solicitada',
    amount: 125000000,
    providerId: '3',
    requestedBy: 'María González',
    requestedDate: '2024-01-20'
  },
  {
    id: '4',
    projectId: '1',
    budgetItemId: '4',
    status: 'Pendiente',
    amount: 8250000,
    providerId: '4',
    requestedBy: 'Carlos Ruiz',
    requestedDate: '2024-01-22'
  }
];

export const mockProviders: Provider[] = [
  {
    id: '1',
    name: 'Escenografías Integrales S.A.S',
    category: 'Escenografía',
    rating: 4.8,
    email: 'contacto@escenografias.com',
    phone: '+57 1 234-5678',
    defaultMarkup: 20,
    isPreferred: true
  },
  {
    id: '2',
    name: 'Pro Audio Colombia',
    category: 'Audio/Video',
    rating: 4.9,
    email: 'ventas@proaudio.co',
    phone: '+57 1 345-6789',
    defaultMarkup: 25,
    isPreferred: true
  },
  {
    id: '3',
    name: 'Talentos & Artistas',
    category: 'Talento',
    rating: 4.7,
    email: 'booking@talentos.com',
    phone: '+57 1 456-7890',
    defaultMarkup: 0, // No markup for talent
    isPreferred: false
  },
  {
    id: '4',
    name: 'Seguridad Integral',
    category: 'Seguridad',
    rating: 4.6,
    email: 'servicios@seguridadintegral.co',
    phone: '+57 1 567-8901',
    defaultMarkup: 18,
    isPreferred: true
  },
  {
    id: '5',
    name: 'Estadio Nacional',
    category: 'Venue',
    rating: 4.8,
    email: 'eventos@estadionacional.co',
    phone: '+57 1 678-9012',
    defaultMarkup: 15,
    isPreferred: true
  },
  {
    id: '6',
    name: 'Productora Creativa',
    category: 'Producción',
    rating: 4.7,
    email: 'info@productoracreativa.com',
    phone: '+57 1 789-0123',
    defaultMarkup: 30,
    isPreferred: true
  },
  {
    id: '7',
    name: 'Montajes Creativos',
    category: 'Montaje',
    rating: 4.5,
    email: 'info@montajescreativos.com',
    phone: '+57 1 890-1234',
    defaultMarkup: 25,
    isPreferred: false
  }
];