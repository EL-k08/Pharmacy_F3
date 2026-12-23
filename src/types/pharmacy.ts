export interface Pharmacy {
  id: string;
  name: string;
  pharmacist: string;
  address: string;
  phone: string;
  hours: string;
  status: 'active' | 'busy' | 'closed';
  rating: number;
  deliveryTimeMins: number;
}

export interface MedicationItem {
  name: string;
  dosage: string;
  form: string;
  quantity: string;
  instructions: string;
  priceEstimate: number;
  inStock: boolean;
  urgency?: string;
  rawLine?: string;
  confidence?: number;
  textType?: 'چاپی' | 'دست‌نویس' | 'ترکیبی';
  location?: string;
}

export interface OcrLineItem {
  lineNumber: number;
  text: string;
  textType?: 'چاپی' | 'دست‌نویس' | 'ترکیبی';
  location?: string;
  inkColor?: string;
  confidence: number;
}

export interface OcrResult {
  rawText: string;
  lines?: OcrLineItem[];
  doctorName?: string;
  patientNationalId?: string;
  date?: string;
  diagnosis?: string;
  medications: MedicationItem[];
  estimatedTotal?: number;
  pharmacistAdvice?: string;
  isAuthentic?: boolean;
  engine?: string;
  preprocessing?: {
    originalWidth: number;
    originalHeight: number;
    processedWidth: number;
    processedHeight: number;
    upscaled: boolean;
    steps: string[];
  };
  qualityMetrics?: {
    width: number;
    height: number;
    sharpness: number;
    contrast: number;
    avgConfidence?: number;
  };
}

export type PrescriptionType = 'electronic_code' | 'paper_image' | 'direct_purchase';
export type PaymentMethod = 'online' | 'installment' | 'counter';

export interface PrescriptionOrder {
  id: string;
  trackingCode: string;
  patientCode: string; // STRICTLY numerical code - NO patient name in public queue
  patientPhone: string;
  patientNationalId: string;
  pharmacyId: string;
  pharmacyName: string;
  type: PrescriptionType;
  prescriptionCode?: string;
  imageUrl?: string;
  pickupTime: string;
  paymentMethod: PaymentMethod;
  status: 'registered' | 'doctor_review' | 'inventory_check' | 'packing' | 'invoice_ready' | 'ready_for_pickup' | 'delivered';
  currentStepIndex: number;
  createdAt: string;
  estimatedWaitMinutes: number;
  items: MedicationItem[];
  finalAmount: number;
  insuranceShare: number;
  patientShare: number;
  installmentMonths?: number;
  monthlyInstallment?: number;
  isInstallmentApproved?: boolean;
}

export interface FunnelStep {
  step: number;
  title: string;
  badge: string;
  desc: string;
  channel: string;
  impact: string;
  percent: number;
}

export interface QuestionData {
  num: number;
  title: string;
  category: string;
  desc: string;
  insight: string;
  status: string;
}

export interface BmcCard {
  id: string;
  category: 'ops' | 'value' | 'customer' | 'finance';
  categoryLabel: string;
  title: string;
  icon: string;
  items: string[];
  span2?: boolean;
  strategicDetail: string;
}

export interface FrictionItem {
  id: number;
  titleProblem: string;
  categoryProblem: string;
  descProblem: string;
  iconProblem: string;
  solutionTitle: string;
  solutionDesc: string;
  solutionTag: string;
}

// ==========================================
// Phase 2 Types: RBAC, Estimator, Chat, Dashboards
// ==========================================

export type UserRole = 'patient' | 'pharmacy' | 'admin';

export interface AuthSession {
  token: string;
  role: UserRole;
  username: string;
  displayName: string;
  patientCode?: string;
  assignedPharmacyId?: string;
}

export interface DrugCatalogItem {
  id: string;
  brandNameFa: string;
  genericNameEn: string;
  category: string;
  section?: 'medications' | 'hygiene' | 'supplements' | 'equipment';
  dosage: string;
  form: string;
  unitPrice: number;
  insuranceCoverageRate: number; // e.g., 0.65 for 65%
  requiresRx: boolean;
  availablePharmacyIds: string[];
  stockStatus: 'in_stock' | 'low_stock';
}

export interface CartDrugItem {
  drug: DrugCatalogItem;
  quantity: number;
}

export interface PatientProfile {
  fullName: string;
  nationalId: string;
  phoneNumber: string;
  neighborhood: string;
  insuranceType: 'tamin' | 'salamat' | 'none';
  patientCode: string;
}

export interface SecureChatMessage {
  id: string;
  orderId: string;
  trackingCode: string;
  senderRole: 'patient' | 'pharmacy';
  senderLabel: string;
  content: string;
  timestamp: string;
  wasFiltered?: boolean;
}

