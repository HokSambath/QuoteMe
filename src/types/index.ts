export type Language = 'en' | 'km';
export type Currency = 'USD' | 'KHR';
export type DisplayCurrencyMode = 'USD' | 'KHR' | 'DUAL';
export type CurrencyDisplayMode = DisplayCurrencyMode;

export type LandingCategory = 'all' | 'features' | 'preview' | 'banks' | 'pricing';

export type ViewMode =
  | 'landing'
  | 'categories'
  | 'login'
  | 'register'
  | 'onboarding'
  | 'dashboard'
  | 'quotes'
  | 'create-quote'
  | 'edit-quote'
  | 'preview-quote'
  | 'invoices'
  | 'create-invoice'
  | 'edit-invoice'
  | 'preview-invoice'
  | 'clients'
  | 'client-details'
  | 'services'
  | 'payments'
  | 'templates'
  | 'settings'
  | 'business-profile'
  | 'public-quote'
  | 'public-invoice';

export type QuotationStatus = 
  | 'draft' 
  | 'sent' 
  | 'viewed' 
  | 'accepted' 
  | 'declined' 
  | 'expired' 
  | 'cancelled';

export type InvoiceStatus = 
  | 'unpaid' 
  | 'partially_paid' 
  | 'paid' 
  | 'overdue' 
  | 'cancelled';

export type PaymentMethod = 
  | 'aba_bank' 
  | 'acleda_bank' 
  | 'wing' 
  | 'truemoney' 
  | 'cash' 
  | 'bank_transfer' 
  | 'other';

export type TemplateStyle = 'minimal' | 'creator' | 'professional';

export interface User {
  id: string;
  email: string;
  name: string;
  avatarUrl?: string;
  createdAt: string;
}

export interface PaymentDetails {
  bankName: string; // e.g. ABA Bank, ACLEDA Bank
  accountName: string;
  accountNumber: string;
  khqrCodeUrl?: string; // Image URL or base64
  bakongAccountId?: string; // e.g. username@ababank
  qrString?: string;
  currency?: Currency;
  additionalInstructions?: string;
}

export interface Business {
  id: string;
  userId: string;
  name: string; // Business or Creator name
  ownerName: string; // Owner or Representative name
  khmerName?: string; // Khmer script name
  tagline?: string;
  contactPerson?: string;
  logoUrl?: string;
  email: string;
  phone: string; // Cambodian phone e.g. "+855 12 345 678"
  address: string; // e.g. "Street 2004, Sen Sok, Phnom Penh"
  province: string; // e.g. "Phnom Penh"
  website?: string;
  socialLinks?: {
    facebook?: string;
    tiktok?: string;
    youtube?: string;
    instagram?: string;
    telegram?: string;
  };
  defaultCurrency: Currency;
  currencyDisplayMode: DisplayCurrencyMode; // 'USD' | 'KHR' | 'DUAL'
  khrExchangeRate: number; // e.g. 4100 KHR per 1 USD
  defaultLanguage: Language;
  paymentDetails: PaymentDetails;
  bankAccount?: PaymentDetails; // Convenient alias for paymentDetails
  quotationPrefix: string; // e.g. "QUO-2026-"
  invoicePrefix: string; // e.g. "INV-2026-"
  defaultTemplate: TemplateStyle;
  defaultPaymentTerms?: string; // e.g. "50% deposit before start, 50% upon final delivery"
  taxPercentage?: number; // Optional VAT percentage, 0 if not applicable
  signatureUrl?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Client {
  id: string;
  businessId: string;
  name: string;
  company?: string;
  contactPerson?: string;
  email: string;
  phone: string;
  address?: string;
  cityProvince?: string;
  notes?: string;
  createdAt: string;
  updatedAt?: string;
}

export interface Service {
  id: string;
  businessId: string;
  name: string; // e.g. "YouTube Product Review"
  description?: string;
  defaultPrice: number;
  currency: Currency;
  category?: string; // e.g. "Video", "Social Media", "Design"
  turnaroundTime?: string;
  createdAt: string;
}

export interface QuotationItem {
  id: string;
  quotationId?: string;
  serviceId?: string;
  name: string;
  description?: string;
  quantity: number;
  unitPrice: number;
  amount: number; // quantity * unitPrice
}

export interface Quotation {
  id: string;
  businessId: string;
  clientId: string;
  quoteNumber: string; // e.g. "QUO-2026-001"
  issueDate: string; // YYYY-MM-DD
  validUntil: string; // YYYY-MM-DD
  items: QuotationItem[];
  subtotal: number;
  discount: number; // amount or calculated
  discountType: 'percentage' | 'fixed';
  discountValue: number;
  tax: number; // optional tax amount
  taxPercentage: number;
  total: number;
  currency: Currency;
  khrExchangeRate: number;
  paymentTerms: string;
  notes?: string;
  status: QuotationStatus;
  templateStyle: TemplateStyle;
  publicShareId: string; // Unique token for public URL /q/:id
  acceptedAt?: string;
  acceptedByName?: string;
  acceptanceSignature?: string;
  acceptanceIp?: string;
  declinedAt?: string;
  declinedReason?: string;
  convertedToInvoiceId?: string;
  createdAt: string;
  updatedAt: string;
}

export interface InvoiceItem {
  id: string;
  invoiceId?: string;
  serviceId?: string;
  name: string;
  description?: string;
  quantity: number;
  unitPrice: number;
  amount: number;
}

export interface Invoice {
  id: string;
  businessId: string;
  clientId: string;
  quotationId?: string; // Reference to original quotation if converted
  invoiceNumber: string; // e.g. "INV-2026-001"
  issueDate: string;
  dueDate: string;
  items: InvoiceItem[];
  subtotal: number;
  discount: number;
  discountType: 'percentage' | 'fixed';
  discountValue: number;
  tax: number;
  taxPercentage: number;
  total: number;
  paidAmount: number;
  outstandingBalance: number;
  currency: Currency;
  khrExchangeRate: number;
  paymentTerms: string;
  notes?: string;
  status: InvoiceStatus;
  templateStyle: TemplateStyle;
  publicShareId: string;
  createdAt: string;
  updatedAt: string;
}

export interface Payment {
  id: string;
  invoiceId: string;
  businessId: string;
  amount: number;
  currency: Currency;
  date: string;
  paymentMethod: PaymentMethod;
  customPaymentMethod?: string; // Custom method label when paymentMethod === 'other'
  reference?: string; // Transaction ID / Slip number / ABA Ref
  notes?: string;
  receiptUrl?: string;
  createdAt: string;
}

export interface DocumentTemplate {
  id: TemplateStyle;
  name: string;
  description: string;
  previewColor: string;
}

export interface DashboardMetrics {
  totalInvoiced: number;
  totalPaid: number;
  outstandingAmount: number;
  overdueAmount: number;
  totalQuotationsCount: number;
  totalInvoicesCount: number;
  pendingQuotesCount: number;
  currency: Currency;
}

export interface DashboardStats {
  revenueThisMonth: number;
  paidTotal: number;
  outstandingBalance: number;
  overdueAmount: number;
  totalQuotations: number;
  totalInvoices: number;
  acceptedQuotations: number;
  totalRevenueCollected: number;
  totalInvoiced: number;
}
