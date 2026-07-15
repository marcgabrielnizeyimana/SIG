declare module "*.jpg";
declare module "*.png";
declare module "*.jpeg";
declare module "*.svg";

export type ClientType = 'particular' | 'empresa' | 'ong' | 'outro';
export type RequestType = 'general' | 'auto_concierge' | 'procurement' | 'property_mgmt' | 'business_hub';

export type RequestStatus = 'pending' | 'analyzing' | 'approved' | 'in_progress' | 'completed' | 'canceled';
export type AIPriority = 'low' | 'medium' | 'high';

export interface AIAnalysis {
  guidance: string;
  recommendedPartners: string[];
  operationalComplexity: 'baixa' | 'media' | 'alta';
  procurementSources?: string[];
  estimatedTime?: string;
  suggestedAction?: string;
}

export interface BaseOrder {
  id: string; // Formatting: SIG-2026-XXXX
  createdAt: string;
  type: RequestType;
  status: RequestStatus;
  clientName: string;
  clientPhone: string;
  clientEmail: string;
  clientCity: string;
  clientType: ClientType;
  adminNotes?: string;
  aiAnalysis?: AIAnalysis;
  aiPriority?: AIPriority;
}

export interface GeneralOrder extends BaseOrder {
  type: 'general';
  serviceOfInterest: string;
  message: string;
}

export interface AutoConciergeOrder extends BaseOrder {
  type: 'auto_concierge';
  vehicleMake: string;
  vehicleModel: string;
  vehicleYear: string;
  vehicleMileage: string;
  issueDescription: string;
  canCirculate: boolean;
  urgency: 'baixa' | 'media' | 'alta';
  preferredService: string;
}

export interface ProcurementOrder extends BaseOrder {
  type: 'procurement';
  company?: string;
  productDescription: string;
  quantity: string;
  preferredCountry: 'Moçambique' | 'Internacional' | 'Outro';
  desiredDeadline: string;
  estimatedBudget?: string;
  observations?: string;
}

export interface PropertyOrder extends BaseOrder {
  type: 'property_mgmt';
  interestType: 'procurando_espaco' | 'proprietario' | 'empresa_tudo_em_um';
  preferredLocation: string;
  spaceType: string;
  numberOfPeople: string;
  requiredServices: string[];
  occupationPeriod: string;
  observations?: string;
}

export interface BusinessHubOrder extends BaseOrder {
  type: 'business_hub';
  requestedDate: string;
  numberOfPeople: string;
  spaceType: 'estacao_trabalho' | 'sala_reuniao' | 'escritorio_privado';
  duration: 'horas' | 'dia' | 'semana' | 'mes';
  additionalServices: string[];
  observations?: string;
}

export type Order = GeneralOrder | AutoConciergeOrder | ProcurementOrder | PropertyOrder | BusinessHubOrder;
