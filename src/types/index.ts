export interface FormData {
  appointmentRequired: boolean;
  readyToBill: boolean;
  recurrence: boolean;
  orderTemplate: boolean;
  isProject: boolean;
  customer: string;
  governmentContract?: string;
  serviceOffering: string;
  salesRep: string;
  insideSalesRep: string;
  generator: string;
  serviceAddress: string;
  generatorRequirements: string;
  orderInstructions: string;
  oracleLocation?: string;
  projectId: string;
  existingProjectId: string;
  generatedProjectNumber: string;
  workorderNumber: string;
  statusCode: string;
  workorderDate: string;
  customerSalesChannel: string;
  paymentTerms: string;
  accountSalesRep: string;
  tam: string;
  cxr: string;
  requestedStartDate: string;
  requestedEndDate: string;
  scheduledDate: string;
  serviceDate: string;
  orderRevenue: string;
  minimumExempt: boolean;
  feeExempt: boolean;
  poRequired: boolean;
  poNumber: string;
  taxExemptionStatus: string;
  eeIPercentage: string;
  eafPercentage: string;
  priceList: string;
  source: {
    type: 'user' | 'system' | 'import';
    method: 'manual' | 'template' | 'recurring' | 'api';
    createdBy: string;
    createdAt: string;
  };
}

export interface OrderDetailLine {
  id: string;
  profile: string;
  item: string;
  containers: string;
  type: string;
  containerSize?: string;
  quantity: string;
  shippingUom: string;
  billingUom: string;
  serviceRequestId?: string;
  program: string;
  serviceAddress: string;
  unitPrice: string;
  linePrice: string;
  manifestTrackingNumber?: string;
  manifestLineNumber?: number;
}

export interface OrderDetailForm {
  countOfContainers: string;
  typeOfContainer: string;
  quantity: string;
  shippingUom: string;
  billingUom: string;
  profile: string;
  item: string;
  unitPrice: string;
  serviceAddress: string;
  program: string;
}

export interface ServiceRequest {
  id: string;
  orderLines?: string[];
  requestedServiceDate: string;
  technicianNotes: string;
  status: 'New' | 'Submitted' | 'Pending' | 'Approved' | 'Completed' | 'Cancelled';
  createdAt: string;
  createdBy: string;
  serviceRequestType?: 'FTL' | 'LTL' | 'Broker';
  transporter?: string;
  storeNumber?: string;
  equipment?: string;
  specialInstructions?: string;
  serviceWindow?: string;
  impactType?: string;
  escalated?: boolean;
}

export interface TrackingFilters {
  status: string;
  customer: string;
  type: string;
  dateFrom: string;
  dateTo: string;
}

export interface SortConfig {
  key: string;
  direction: 'asc' | 'desc';
}

export interface UserPermissions {
  canAddInvoice: boolean;
  canEditManifest: boolean;
  canGenerateCDs: boolean;
  canOverrideMinimumExempt: boolean;
  canOverrideFeeExempt: boolean;
  canOverrideEEI: boolean;
  canOverrideEAF: boolean;
}

export interface AuditEntry {
  id: string;
  field: string;
  oldValue: string;
  newValue: string;
  changedBy: string;
  changedAt: string;
  reason: string;
}

export interface CustomerAttribute {
  minimumExempt: boolean;
  feeExempt: boolean;
  poRequired: boolean;
  taxExemptionStatus?: string;
  eeIPercentage?: number;
  eafPercentage?: number;
  priceList?: string;
}

export interface Order {
  id: string;
  customer: string;
  type: string;
  status: string;
  amount: number;
  date: string;
  description: string;
  priority: 'Low' | 'Medium' | 'High' | 'Critical';
  assignedTo: string;
  estimatedCompletion: string;
  progress: number;
  tags: string[];
  lastUpdated: string;
  revenue: number;
  cost: number;
  profit: number;
  location: string;
  serviceType: string;
  equipment: string[];
  customerContact: string;
  projectManager: string;
  riskLevel: string;
  complianceStatus: string;
  documentsRequired: string[];
  specialInstructions: string;
  // New fields for enhanced filtering and table display
  job?: string;
  facility?: string;
  readyToBill?: boolean;
  csr?: string;
  salesRep?: string;
  generator?: string;
  profile?: string;
  requestedStartDate?: string;
  requestedEndDate?: string;
  invoice?: string;
  jobName?: string;
  tracking?: {
    progress?: number;
    owner?: string;
    nextAction?: string;
    dueDate?: string;
  };
}

export interface RecurringService {
  id: string;
  name: string;
  customer: string;
  frequency: string;
  nextService: string;
  status: 'Active' | 'Paused' | 'Completed' | 'Cancelled';
  value: number;
  description: string;
  serviceType: string;
  assignedTechnician: string;
  location: string;
  equipment: string[];
  lastService: string;
  totalServices: number;
  completedServices: number;
  contractStart: string;
  contractEnd: string;
  autoRenewal: boolean;
  specialRequirements: string;
  billingCycle: string;
  paymentTerms: string;
}

export interface Discrepancy {
  id: string;
  type: string;
  description: string;
  orderId: string;
  customer: string;
  status: 'Open' | 'In Review' | 'Resolved' | 'Closed';
  priority: 'Low' | 'Medium' | 'High' | 'Critical';
  reportedBy: string;
  reportedDate: string;
  assignedTo: string;
  expectedResolution: string;
  actualCost: number;
  estimatedCost: number;
  variance: number;
  category: string;
  impact: string;
  rootCause: string;
  correctiveAction: string;
  preventiveMeasure: string;
  approvalRequired: boolean;
  documentsAttached: string[];
  relatedOrders: string[];
  riskAssessment: string;
  complianceImpact: string;
}

export interface Notification {
  id: string;
  type: 'info' | 'success' | 'warning' | 'error';
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  actionUrl?: string;
  relatedId?: string;
}