import {
  User,
  Business,
  Client,
  Service,
  Quotation,
  Invoice,
  Payment,
  PaymentMethod,
  DashboardMetrics,
  DashboardStats,
  QuotationStatus,
  InvoiceStatus,
} from '../types';

/*
 * =========================================================================
 * POSTGRESQL / SUPABASE SCHEMA SPECIFICATION FOR PRODUCTION READINESS
 * =========================================================================
 * 
 * CREATE TABLE users (
 *   id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
 *   email TEXT UNIQUE NOT NULL,
 *   name TEXT NOT NULL,
 *   avatar_url TEXT,
 *   created_at TIMESTAMPTZ DEFAULT now()
 * );
 * 
 * CREATE TABLE businesses (
 *   id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
 *   user_id UUID REFERENCES users(id) ON DELETE CASCADE,
 *   name TEXT NOT NULL,
 *   owner_name TEXT NOT NULL,
 *   logo_url TEXT,
 *   email TEXT NOT NULL,
 *   phone TEXT NOT NULL,
 *   address TEXT NOT NULL,
 *   province TEXT NOT NULL,
 *   website TEXT,
 *   social_links JSONB,
 *   default_currency VARCHAR(3) DEFAULT 'USD',
 *   currency_display_mode VARCHAR(10) DEFAULT 'DUAL',
 *   khr_exchange_rate NUMERIC(10,2) DEFAULT 4100,
 *   default_language VARCHAR(2) DEFAULT 'en',
 *   payment_details JSONB NOT NULL,
 *   quotation_prefix VARCHAR(20) DEFAULT 'QUO-2026-',
 *   invoice_prefix VARCHAR(20) DEFAULT 'INV-2026-',
 *   default_template VARCHAR(20) DEFAULT 'minimal',
 *   default_payment_terms TEXT,
 *   created_at TIMESTAMPTZ DEFAULT now(),
 *   updated_at TIMESTAMPTZ DEFAULT now()
 * );
 * 
 * CREATE TABLE clients (
 *   id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
 *   business_id UUID REFERENCES businesses(id) ON DELETE CASCADE,
 *   name TEXT NOT NULL,
 *   company TEXT,
 *   contact_person TEXT,
 *   email TEXT NOT NULL,
 *   phone TEXT NOT NULL,
 *   address TEXT,
 *   city_province TEXT,
 *   notes TEXT,
 *   created_at TIMESTAMPTZ DEFAULT now()
 * );
 * 
 * CREATE TABLE services (
 *   id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
 *   business_id UUID REFERENCES businesses(id) ON DELETE CASCADE,
 *   name TEXT NOT NULL,
 *   description TEXT,
 *   default_price NUMERIC(12,2) NOT NULL,
 *   currency VARCHAR(3) DEFAULT 'USD',
 *   category TEXT,
 *   created_at TIMESTAMPTZ DEFAULT now()
 * );
 * 
 * CREATE TABLE quotations (
 *   id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
 *   business_id UUID REFERENCES businesses(id) ON DELETE CASCADE,
 *   client_id UUID REFERENCES clients(id) ON DELETE RESTRICT,
 *   quote_number VARCHAR(50) NOT NULL,
 *   issue_date DATE NOT NULL,
 *   valid_until DATE NOT NULL,
 *   subtotal NUMERIC(12,2) NOT NULL,
 *   discount NUMERIC(12,2) DEFAULT 0,
 *   discount_type VARCHAR(10) DEFAULT 'percentage',
 *   discount_value NUMERIC(10,2) DEFAULT 0,
 *   tax NUMERIC(12,2) DEFAULT 0,
 *   tax_percentage NUMERIC(5,2) DEFAULT 0,
 *   total NUMERIC(12,2) NOT NULL,
 *   currency VARCHAR(3) DEFAULT 'USD',
 *   khr_exchange_rate NUMERIC(10,2) DEFAULT 4100,
 *   payment_terms TEXT NOT NULL,
 *   notes TEXT,
 *   status VARCHAR(20) DEFAULT 'draft',
 *   template_style VARCHAR(20) DEFAULT 'minimal',
 *   public_share_id VARCHAR(50) UNIQUE NOT NULL,
 *   accepted_at TIMESTAMPTZ,
 *   accepted_by_name TEXT,
 *   acceptance_signature TEXT,
 *   declined_at TIMESTAMPTZ,
 *   declined_reason TEXT,
 *   converted_to_invoice_id UUID,
 *   created_at TIMESTAMPTZ DEFAULT now(),
 *   updated_at TIMESTAMPTZ DEFAULT now()
 * );
 * 
 * CREATE TABLE quotation_items (
 *   id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
 *   quotation_id UUID REFERENCES quotations(id) ON DELETE CASCADE,
 *   service_id UUID REFERENCES services(id) ON DELETE SET NULL,
 *   name TEXT NOT NULL,
 *   description TEXT,
 *   quantity NUMERIC(10,2) NOT NULL,
 *   unit_price NUMERIC(12,2) NOT NULL,
 *   amount NUMERIC(12,2) NOT NULL
 * );
 * 
 * CREATE TABLE invoices (
 *   id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
 *   business_id UUID REFERENCES businesses(id) ON DELETE CASCADE,
 *   client_id UUID REFERENCES clients(id) ON DELETE RESTRICT,
 *   quotation_id UUID REFERENCES quotations(id) ON DELETE SET NULL,
 *   invoice_number VARCHAR(50) NOT NULL,
 *   issue_date DATE NOT NULL,
 *   due_date DATE NOT NULL,
 *   subtotal NUMERIC(12,2) NOT NULL,
 *   discount NUMERIC(12,2) DEFAULT 0,
 *   discount_type VARCHAR(10) DEFAULT 'percentage',
 *   discount_value NUMERIC(10,2) DEFAULT 0,
 *   tax NUMERIC(12,2) DEFAULT 0,
 *   tax_percentage NUMERIC(5,2) DEFAULT 0,
 *   total NUMERIC(12,2) NOT NULL,
 *   paid_amount NUMERIC(12,2) DEFAULT 0,
 *   outstanding_balance NUMERIC(12,2) NOT NULL,
 *   currency VARCHAR(3) DEFAULT 'USD',
 *   khr_exchange_rate NUMERIC(10,2) DEFAULT 4100,
 *   payment_terms TEXT NOT NULL,
 *   notes TEXT,
 *   status VARCHAR(20) DEFAULT 'unpaid',
 *   template_style VARCHAR(20) DEFAULT 'minimal',
 *   public_share_id VARCHAR(50) UNIQUE NOT NULL,
 *   created_at TIMESTAMPTZ DEFAULT now(),
 *   updated_at TIMESTAMPTZ DEFAULT now()
 * );
 * 
 * CREATE TABLE invoice_items (
 *   id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
 *   invoice_id UUID REFERENCES invoices(id) ON DELETE CASCADE,
 *   service_id UUID REFERENCES services(id) ON DELETE SET NULL,
 *   name TEXT NOT NULL,
 *   description TEXT,
 *   quantity NUMERIC(10,2) NOT NULL,
 *   unit_price NUMERIC(12,2) NOT NULL,
 *   amount NUMERIC(12,2) NOT NULL
 * );
 * 
 * CREATE TABLE payments (
 *   id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
 *   invoice_id UUID REFERENCES invoices(id) ON DELETE CASCADE,
 *   business_id UUID REFERENCES businesses(id) ON DELETE CASCADE,
 *   amount NUMERIC(12,2) NOT NULL,
 *   currency VARCHAR(3) DEFAULT 'USD',
 *   date DATE NOT NULL,
 *   payment_method VARCHAR(30) NOT NULL,
 *   reference TEXT,
 *   notes TEXT,
 *   receipt_url TEXT,
 *   created_at TIMESTAMPTZ DEFAULT now()
 * );
 */

const STORAGE_KEY_PREFIX = 'quoteme_data_hoksambath_v2';

export interface DatabaseState {
  user: User;
  business: Business;
  clients: Client[];
  services: Service[];
  quotations: Quotation[];
  invoices: Invoice[];
  payments: Payment[];
}

const DEFAULT_SEED_DATA: DatabaseState = {
  user: {
    id: 'usr_hoksambath_01',
    email: 'sambathhok.true@gmail.com',
    name: 'Hok Sambath',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    createdAt: '2026-01-10T08:00:00Z',
  },
  business: {
    id: 'biz_hoksambath_01',
    userId: 'usr_hoksambath_01',
    name: 'B-win Tech',
    khmerName: 'ហុក សម្បត្តិ - B-win Tech',
    ownerName: 'Hok Sambath',
    email: 'sambathhok.true@gmail.com',
    phone: '+855 70 555 882',
    address: 'Phnom Penh, Cambodia',
    province: 'Phnom Penh',
    website: 'https://hoksambath.com',
    tagline: 'Turning Ideas into Visual Stories | Video Director & Tech Review',
    socialLinks: {
      facebook: 'https://www.facebook.com/BwinTech',
      tiktok: 'https://www.tiktok.com/@bwin_tech',
      youtube: 'https://www.youtube.com/@BwinTech',
      telegram: 'https://t.me/hoksambath',
    },
    defaultCurrency: 'USD',
    currencyDisplayMode: 'DUAL',
    khrExchangeRate: 4100,
    defaultLanguage: 'en',
    paymentDetails: {
      bankName: 'ABA Bank',
      accountName: 'HOK SAMBATH',
      accountNumber: '070 555 882',
      bakongAccountId: 'hoksambath@ababank',
      additionalInstructions: 'Please include your Invoice # or Quote # in your ABA Mobile or Bakong transfer remark.',
    },
    quotationPrefix: 'QUO-2026-',
    invoicePrefix: 'INV-2026-',
    defaultTemplate: 'creator',
    defaultPaymentTerms: '50% advance deposit via ABA KHQR before commencement, 50% upon final delivery of master video assets.',
    taxPercentage: 0,
    createdAt: '2026-01-10T08:00:00Z',
    updatedAt: '2026-09-17T09:00:00Z',
  },
  clients: [
    {
      id: 'cli_panasonic_01',
      businessId: 'biz_hoksambath_01',
      name: 'Panasonic Cambodia',
      company: 'Panasonic Appliances Cambodia',
      contactPerson: 'Marketing & Brand Communications',
      email: 'marketing@kh.panasonic.com',
      phone: '+855 23 215 508',
      address: 'Russian Blvd, Sangkat Phsar Depo II',
      cityProvince: 'Phnom Penh',
      notes: 'Brand video production, influencer campaign & Khmer festive cooking video campaign.',
      createdAt: '2026-02-01T10:00:00Z',
    },
    {
      id: 'cli_aupp_02',
      businessId: 'biz_hoksambath_01',
      name: 'American University of Phnom Penh (AUPP)',
      company: 'AUPP High School & University',
      contactPerson: 'Media & Admissions Director',
      email: 'media@aupp.edu.kh',
      phone: '+855 23 990 023',
      address: '278H Street 201R, Kroalkor Village, Sangkat Kilometer 6',
      cityProvince: 'Phnom Penh',
      notes: 'End-to-end video interview production & campus highlight storytelling.',
      createdAt: '2026-03-05T14:30:00Z',
    },
    {
      id: 'cli_yeos_03',
      businessId: 'biz_hoksambath_01',
      name: "Yeo's Cambodia",
      company: 'YHS (Cambodia) Food & Beverage Pte Ltd',
      contactPerson: 'Brand Campaign Manager',
      email: 'cambodia.enquiry@yeos.com',
      phone: '+855 23 881 234',
      address: 'Preah Monivong Blvd, Sangkat Boeung Keng Kang I',
      cityProvince: 'Phnom Penh',
      notes: 'Khmer New Year TVC creative concept and nationwide festive media campaign.',
      createdAt: '2026-04-12T09:15:00Z',
    },
    {
      id: 'cli_ideathon_04',
      businessId: 'biz_hoksambath_01',
      name: 'Ideathon Cambodia by Mars Flag',
      company: 'Mars Flag Event Consortium',
      contactPerson: 'Organizing Committee Lead',
      email: 'ideathon@marsflag.com.kh',
      phone: '+855 77 889 900',
      address: 'Phnom Penh Tech & Innovation Center',
      cityProvince: 'Phnom Penh',
      notes: 'Season 1 to Season 3 event organization, creative visuals, stage management & POSM.',
      createdAt: '2026-05-18T11:00:00Z',
    },
    {
      id: 'cli_infinix_05',
      businessId: 'biz_hoksambath_01',
      name: 'Infinix Mobile Cambodia',
      company: 'Transsion Holdings Cambodia',
      contactPerson: 'Product PR & Marketing Specialist',
      email: 'marketing.kh@infinixmobility.com',
      phone: '+855 12 334 455',
      address: 'Monivong Commercial Zone, Khan Daun Penh',
      cityProvince: 'Phnom Penh',
      notes: 'Tech video reviews, unboxing, benchmark testing on @BwinTech channel.',
      createdAt: '2026-06-20T08:30:00Z',
    },
  ],
  services: [
    {
      id: 'srv_tech_01',
      businessId: 'biz_hoksambath_01',
      name: 'Field-Tested Tech Review & Unboxing Video',
      description: 'Moving beyond spec sheets: hands-on field testing, camera shootouts, benchmark analysis, dedicated brand spotlight on YouTube & TikTok.',
      defaultPrice: 350,
      currency: 'USD',
      category: 'Tech Review',
      createdAt: '2026-01-15T08:00:00Z',
    },
    {
      id: 'srv_brand_02',
      businessId: 'biz_hoksambath_01',
      name: 'Full-Cycle Brand Video Production (4K Cinema)',
      description: 'Concept development, mood board, location scouting, cinema camera shooting, dynamic editing, sound design, and color grading.',
      defaultPrice: 650,
      currency: 'USD',
      category: 'Video Production',
      createdAt: '2026-01-15T08:00:00Z',
    },
    {
      id: 'srv_influencer_03',
      businessId: 'biz_hoksambath_01',
      name: 'Influencer Marketing Campaign & Direction',
      description: 'Influencer outreach, concept development, storyboard creation, filming coordination, and final campaign editing.',
      defaultPrice: 450,
      currency: 'USD',
      category: 'Marketing',
      createdAt: '2026-01-15T08:00:00Z',
    },
    {
      id: 'srv_tvc_04',
      businessId: 'biz_hoksambath_01',
      name: 'Commercial TVC & Festive Campaign Production',
      description: 'Creative concept, production team coordination, and broadcast-ready delivery for TV and social media campaigns (e.g. Khmer New Year).',
      defaultPrice: 850,
      currency: 'USD',
      category: 'TVC Commercial',
      createdAt: '2026-01-15T08:00:00Z',
    },
    {
      id: 'srv_event_05',
      businessId: 'biz_hoksambath_01',
      name: 'Event Media Coverage & POSM Creative Design',
      description: 'On-site video & photo coverage, stage management, creative poster & POSM design, document processing, and highlight recap reel.',
      defaultPrice: 320,
      currency: 'USD',
      category: 'Event Media',
      createdAt: '2026-01-15T08:00:00Z',
    },
  ],
  quotations: [
    {
      id: 'quo_panasonic_01',
      businessId: 'biz_hoksambath_01',
      clientId: 'cli_panasonic_01',
      quoteNumber: 'QUO-2026-001',
      issueDate: '2026-09-01',
      validUntil: '2026-09-20',
      items: [
        {
          id: 'item_q1_1',
          name: 'Influencer Marketing Campaign & Direction',
          description: 'Influencer video campaign for Panasonic Cambodia appliances: outreach, storyboard, and editing.',
          quantity: 1,
          unitPrice: 450,
          amount: 450,
        },
        {
          id: 'item_q1_2',
          name: 'Commercial TVC & Festive Campaign Production',
          description: 'Panasonic New Year festive cooking video campaign showcasing kitchen appliances with warm seasonal storytelling.',
          quantity: 1,
          unitPrice: 400,
          amount: 400,
        },
      ],
      subtotal: 850,
      discount: 50,
      discountType: 'fixed',
      discountValue: 50,
      tax: 0,
      taxPercentage: 0,
      total: 800,
      currency: 'USD',
      khrExchangeRate: 4100,
      paymentTerms: '50% advance deposit via ABA Bank KHQR, 50% upon video release.',
      notes: 'Final 4K deliverables uploaded to Google Drive with raw project archives.',
      status: 'accepted',
      templateStyle: 'creator',
      publicShareId: 'PANASONIC-CAMPAIGN-01',
      acceptedAt: '2026-09-03T11:20:00Z',
      acceptedByName: 'Panasonic Cambodia Marketing',
      acceptanceSignature: 'Panasonic KH Lead',
      convertedToInvoiceId: 'inv_panasonic_01',
      createdAt: '2026-09-01T09:00:00Z',
      updatedAt: '2026-09-03T11:20:00Z',
    },
    {
      id: 'quo_aupp_02',
      businessId: 'biz_hoksambath_01',
      clientId: 'cli_aupp_02',
      quoteNumber: 'QUO-2026-002',
      issueDate: '2026-09-10',
      validUntil: '2026-09-25',
      items: [
        {
          id: 'item_q2_1',
          name: 'Full-Cycle Brand Video Production (4K Cinema)',
          description: 'AUPP student and faculty interview production: mood boards, location scouting, multi-camera shooting & sound mix.',
          quantity: 1,
          unitPrice: 650,
          amount: 650,
        },
      ],
      subtotal: 650,
      discount: 0,
      discountType: 'percentage',
      discountValue: 0,
      tax: 0,
      taxPercentage: 0,
      total: 650,
      currency: 'USD',
      khrExchangeRate: 4100,
      paymentTerms: '50% deposit upon confirmation, 50% on master file delivery.',
      notes: 'Filming scheduled at AUPP Campus main auditorium and library.',
      status: 'sent',
      templateStyle: 'minimal',
      publicShareId: 'AUPP-INTERVIEW-02',
      createdAt: '2026-09-10T10:30:00Z',
      updatedAt: '2026-09-10T10:30:00Z',
    },
    {
      id: 'quo_yeos_03',
      businessId: 'biz_hoksambath_01',
      clientId: 'cli_yeos_03',
      quoteNumber: 'QUO-2026-003',
      issueDate: '2026-09-15',
      validUntil: '2026-09-30',
      items: [
        {
          id: 'item_q3_1',
          name: 'Commercial TVC & Festive Campaign Production',
          description: "Yeo's Khmer New Year TV commercial creative concept, talent coordination, and holiday broadcast production.",
          quantity: 1,
          unitPrice: 850,
          amount: 850,
        },
      ],
      subtotal: 850,
      discount: 50,
      discountType: 'fixed',
      discountValue: 50,
      tax: 0,
      taxPercentage: 0,
      total: 800,
      currency: 'USD',
      khrExchangeRate: 4100,
      paymentTerms: 'Full payment within 15 days of invoice date via ABA / Bakong.',
      notes: 'Includes broadcast TV license and social media digital rights.',
      status: 'draft',
      templateStyle: 'professional',
      publicShareId: 'YEOS-KHMER-NY-03',
      createdAt: '2026-09-15T15:00:00Z',
      updatedAt: '2026-09-15T15:00:00Z',
    },
  ],
  invoices: [
    {
      id: 'inv_panasonic_01',
      businessId: 'biz_hoksambath_01',
      clientId: 'cli_panasonic_01',
      quotationId: 'quo_panasonic_01',
      invoiceNumber: 'INV-2026-001',
      issueDate: '2026-09-04',
      dueDate: '2026-09-24',
      items: [
        {
          id: 'item_inv1_1',
          name: 'Influencer Marketing Campaign & Direction',
          description: 'Influencer video campaign for Panasonic Cambodia appliances: outreach, storyboard, and editing.',
          quantity: 1,
          unitPrice: 450,
          amount: 450,
        },
        {
          id: 'item_inv1_2',
          name: 'Commercial TVC & Festive Campaign Production',
          description: 'Panasonic New Year festive cooking video campaign showcasing kitchen appliances with warm seasonal storytelling.',
          quantity: 1,
          unitPrice: 400,
          amount: 400,
        },
      ],
      subtotal: 850,
      discount: 50,
      discountType: 'fixed',
      discountValue: 50,
      tax: 0,
      taxPercentage: 0,
      total: 800,
      paidAmount: 400,
      outstandingBalance: 400,
      currency: 'USD',
      khrExchangeRate: 4100,
      paymentTerms: '50% advance deposit via ABA Bank KHQR, 50% upon video release.',
      notes: 'Advance deposit received. Remaining balance of $400 (1,640,000 ៛) due upon publication.',
      status: 'partially_paid',
      templateStyle: 'creator',
      publicShareId: 'INV-PANASONIC-01',
      createdAt: '2026-09-04T09:00:00Z',
      updatedAt: '2026-09-04T14:30:00Z',
    },
  ],
  payments: [
    {
      id: 'pay_panasonic_deposit',
      invoiceId: 'inv_panasonic_01',
      businessId: 'biz_hoksambath_01',
      amount: 400,
      currency: 'USD',
      date: '2026-09-04',
      paymentMethod: 'aba_bank',
      reference: 'ABA-KHQR-9921471',
      notes: '50% advance deposit paid via ABA Mobile KHQR by Panasonic Cambodia.',
      createdAt: '2026-09-04T14:30:00Z',
    },
  ],
};

class DatabaseService {
  private state: DatabaseState;
  private listeners: Array<() => void> = [];

  constructor() {
    this.state = this.loadFromStorage();
  }

  private loadFromStorage(): DatabaseState {
    try {
      const stored = localStorage.getItem(STORAGE_KEY_PREFIX);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (parsed.business && Array.isArray(parsed.clients)) {
          return this.syncOverdueState(parsed);
        }
      }
    } catch {
      // Fallback
    }
    const seeded = this.syncOverdueState(JSON.parse(JSON.stringify(DEFAULT_SEED_DATA)));
    this.saveToStorage(seeded);
    return seeded;
  }

  private syncOverdueState(state: DatabaseState): DatabaseState {
    const todayStr = new Date().toISOString().split('T')[0];
    if (Array.isArray(state.invoices)) {
      state.invoices = state.invoices.map((inv) => {
        if (inv.status === 'cancelled') return inv;
        const balance = Math.max(0, Number((inv.total - inv.paidAmount).toFixed(2)));
        let status: InvoiceStatus = inv.status;
        if (balance <= 0) {
          status = 'paid';
        } else if (inv.dueDate && inv.dueDate < todayStr) {
          status = 'overdue';
        } else if (inv.paidAmount > 0) {
          status = 'partially_paid';
        } else {
          status = 'unpaid';
        }
        return { ...inv, outstandingBalance: balance, status };
      });
    }
    return state;
  }

  private saveToStorage(state: DatabaseState) {
    try {
      localStorage.setItem(STORAGE_KEY_PREFIX, JSON.stringify(state));
    } catch {
      // Ignore quota errors
    }
  }

  private notify() {
    this.saveToStorage(this.state);
    this.listeners.forEach((listener) => listener());
  }

  public subscribe(listener: () => void): () => void {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter((l) => l !== listener);
    };
  }

  // --- GETTERS ---
  public getState(): DatabaseState {
    return this.state;
  }

  public getBusiness(): Business {
    return this.state.business;
  }

  public getBusinessProfile(): Business {
    return this.getBusiness();
  }

  public getUser(): User {
    return this.state.user;
  }

  public getClients(): Client[] {
    return this.state.clients;
  }

  public getClientById(id: string): Client | undefined {
    return this.state.clients.find((c) => c.id === id);
  }

  public getServices(): Service[] {
    return this.state.services;
  }

  public getQuotations(): Quotation[] {
    return [...this.state.quotations].sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }

  public getQuotationById(id: string): Quotation | undefined {
    return this.state.quotations.find((q) => q.id === id);
  }

  public getQuotationByPublicId(publicId: string): Quotation | undefined {
    return this.state.quotations.find(
      (q) => q.publicShareId.toLowerCase() === publicId.toLowerCase() || q.id === publicId
    );
  }

  public getInvoices(): Invoice[] {
    return [...this.state.invoices].sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }

  public getInvoiceById(id: string): Invoice | undefined {
    return this.state.invoices.find((i) => i.id === id);
  }

  public getInvoiceByPublicId(publicId: string): Invoice | undefined {
    return this.state.invoices.find(
      (i) => i.publicShareId.toLowerCase() === publicId.toLowerCase() || i.id === publicId
    );
  }

  public getPayments(): Payment[] {
    return [...this.state.payments].sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }

  public getPaymentsByInvoiceId(invoiceId: string): Payment[] {
    return this.state.payments.filter((p) => p.invoiceId === invoiceId);
  }

  public getClientHistory(clientId: string) {
    const quotes = this.state.quotations.filter((q) => q.clientId === clientId);
    const invoices = this.state.invoices.filter((i) => i.clientId === clientId);
    const totalBilled = invoices.reduce((sum, i) => sum + i.total, 0);
    const totalPaid = invoices.reduce((sum, i) => sum + i.paidAmount, 0);
    return {
      quotes,
      invoices,
      totalBilled,
      totalPaid,
      outstandingBalance: totalBilled - totalPaid,
    };
  }

  public getDashboardMetrics(): DashboardMetrics {
    const invoices = this.state.invoices;
    const quotations = this.state.quotations;

    let totalInvoiced = 0;
    let totalPaid = 0;
    let outstandingAmount = 0;
    let overdueAmount = 0;

    const todayStr = new Date().toISOString().split('T')[0];

    invoices.forEach((inv) => {
      if (inv.status !== 'cancelled') {
        totalInvoiced += inv.total;
        totalPaid += inv.paidAmount;
        const balance = inv.outstandingBalance;
        outstandingAmount += balance;

        if (balance > 0 && inv.dueDate < todayStr) {
          overdueAmount += balance;
        }
      }
    });

    const pendingQuotesCount = quotations.filter(
      (q) => q.status === 'draft' || q.status === 'sent' || q.status === 'viewed'
    ).length;

    return {
      totalInvoiced,
      totalPaid,
      outstandingAmount,
      overdueAmount,
      totalQuotationsCount: quotations.length,
      totalInvoicesCount: invoices.length,
      pendingQuotesCount,
      currency: this.state.business.defaultCurrency,
    };
  }

  public getStats(): DashboardStats {
    const quotations = this.state.quotations;
    const invoices = this.state.invoices;
    const payments = this.state.payments;
    const acceptedQuotations = quotations.filter((q) => q.status === 'accepted').length;
    const totalInvoiced = invoices.reduce((sum, i) => sum + (i.status !== 'cancelled' ? i.total : 0), 0);
    const totalRevenueCollected = invoices.reduce((sum, i) => sum + (i.status !== 'cancelled' ? i.paidAmount : 0), 0);
    const outstandingBalance = invoices.reduce((sum, i) => sum + (i.status !== 'cancelled' ? i.outstandingBalance : 0), 0);

    const now = new Date();
    const currentYear = now.getFullYear();
    const currentMonth = now.getMonth();

    // Calculate revenue this month based on actual payments recorded this month
    const thisMonthPayments = payments.filter((p) => {
      const pDate = new Date(p.date || p.createdAt);
      return pDate.getFullYear() === currentYear && pDate.getMonth() === currentMonth;
    });
    const revenueThisMonth = thisMonthPayments.reduce((sum, p) => sum + p.amount, 0);

    // Calculate overdue amount (unpaid/partially_paid/overdue past due date)
    const todayStr = now.toISOString().split('T')[0];
    const overdueAmount = invoices.reduce((sum, i) => {
      if (
        i.status !== 'paid' &&
        i.status !== 'cancelled' &&
        i.outstandingBalance > 0 &&
        (i.status === 'overdue' || (i.dueDate && i.dueDate < todayStr))
      ) {
        return sum + i.outstandingBalance;
      }
      return sum;
    }, 0);

    return {
      revenueThisMonth: Math.round(revenueThisMonth * 100) / 100,
      paidTotal: Math.round(totalRevenueCollected * 100) / 100,
      outstandingBalance: Math.round(outstandingBalance * 100) / 100,
      overdueAmount: Math.round(overdueAmount * 100) / 100,
      totalQuotations: quotations.length,
      totalInvoices: invoices.length,
      acceptedQuotations,
      totalRevenueCollected: Math.round(totalRevenueCollected * 100) / 100,
      totalInvoiced: Math.round(totalInvoiced * 100) / 100,
    };
  }

  // --- MUTATIONS ---

  public updateBusiness(updates: Partial<Business>): Business {
    this.state.business = {
      ...this.state.business,
      ...updates,
      updatedAt: new Date().toISOString(),
    };
    this.notify();
    return this.state.business;
  }

  public updateBusinessProfile(updates: Partial<Business>): Business {
    return this.updateBusiness(updates);
  }

  public updateUser(updates: Partial<User>): User {
    this.state.user = {
      ...this.state.user,
      ...updates,
    };
    this.notify();
    return this.state.user;
  }

  // Clients
  public createClient(clientData: Omit<Client, 'id' | 'businessId' | 'createdAt'>): Client {
    const newClient: Client = {
      ...clientData,
      id: `cli_${Date.now()}`,
      businessId: this.state.business.id,
      createdAt: new Date().toISOString(),
    };
    this.state.clients.unshift(newClient);
    this.notify();
    return newClient;
  }

  public updateClient(id: string, updates: Partial<Client>): Client {
    this.state.clients = this.state.clients.map((c) =>
      c.id === id ? { ...c, ...updates } : c
    );
    this.notify();
    return this.getClientById(id)!;
  }

  public deleteClient(id: string): boolean {
    this.state.clients = this.state.clients.filter((c) => c.id !== id);
    this.notify();
    return true;
  }

  // Services
  public createService(serviceData: Omit<Service, 'id' | 'businessId' | 'createdAt'>): Service {
    const newService: Service = {
      ...serviceData,
      id: `srv_${Date.now()}`,
      businessId: this.state.business.id,
      createdAt: new Date().toISOString(),
    };
    this.state.services.unshift(newService);
    this.notify();
    return newService;
  }

  public updateService(id: string, updates: Partial<Service>): Service {
    this.state.services = this.state.services.map((s) =>
      s.id === id ? { ...s, ...updates } : s
    );
    this.notify();
    return this.state.services.find((s) => s.id === id)!;
  }

  public deleteService(id: string): boolean {
    this.state.services = this.state.services.filter((s) => s.id !== id);
    this.notify();
    return true;
  }

  // Quotations
  public getNextQuotationNumber(): string {
    const prefix = this.state.business.quotationPrefix || 'QUO-2026-';
    let maxNum = 0;
    this.state.quotations.forEach((q) => {
      if (q.quoteNumber && q.quoteNumber.startsWith(prefix)) {
        const numPart = q.quoteNumber.slice(prefix.length);
        const parsed = parseInt(numPart, 10);
        if (!isNaN(parsed) && parsed > maxNum) {
          maxNum = parsed;
        }
      }
    });
    const nextNum = maxNum > 0 ? maxNum + 1 : (this.state.quotations.length > 0 ? this.state.quotations.length + 1 : 1);
    return `${prefix}${String(nextNum).padStart(3, '0')}`;
  }

  public createQuotation(
    quoteData: Omit<Quotation, 'id' | 'businessId' | 'createdAt' | 'updatedAt' | 'publicShareId'>
  ): Quotation {
    const shareToken = Math.random().toString(36).substring(2, 8).toUpperCase();
    const newQuotation: Quotation = {
      ...quoteData,
      id: `quo_${Date.now()}`,
      businessId: this.state.business.id,
      publicShareId: `Q-${shareToken}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    this.state.quotations.unshift(newQuotation);
    this.notify();
    return newQuotation;
  }

  public duplicateQuotation(id: string): Quotation {
    const original = this.getQuotationById(id);
    if (!original) throw new Error('Quotation not found');

    const nextQuoteNumber = this.getNextQuotationNumber();
    const shareToken = Math.random().toString(36).substring(2, 8).toUpperCase();
    const today = new Date().toISOString().split('T')[0];
    const validUntilDate = new Date();
    validUntilDate.setDate(validUntilDate.getDate() + 14);
    const validUntil = validUntilDate.toISOString().split('T')[0];

    const duplicated: Quotation = {
      ...original,
      id: `quo_${Date.now()}`,
      quoteNumber: nextQuoteNumber,
      status: 'draft',
      issueDate: today,
      validUntil: validUntil,
      publicShareId: `Q-${shareToken}`,
      items: original.items.map((item) => ({
        ...item,
        id: `item_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
      })),
      acceptedAt: undefined,
      acceptedByName: undefined,
      acceptanceSignature: undefined,
      declinedAt: undefined,
      declinedReason: undefined,
      convertedToInvoiceId: undefined,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    this.state.quotations.unshift(duplicated);
    this.notify();
    return duplicated;
  }

  public updateQuotation(id: string, updates: Partial<Quotation>): Quotation {
    this.state.quotations = this.state.quotations.map((q) =>
      q.id === id ? { ...q, ...updates, updatedAt: new Date().toISOString() } : q
    );
    this.notify();
    return this.getQuotationById(id)!;
  }

  public updateQuotationStatus(id: string, status: QuotationStatus): Quotation {
    return this.updateQuotation(id, { status });
  }

  public markQuotationAsSent(id: string): Quotation {
    return this.updateQuotation(id, { status: 'sent' });
  }

  public markQuotationAsViewed(idOrPublicId: string): Quotation | null {
    const quote = this.getQuotationByPublicId(idOrPublicId);
    if (!quote) return null;
    // Only upgrade to 'viewed' if current status is 'sent' or 'draft'
    if (quote.status === 'sent' || quote.status === 'draft') {
      return this.updateQuotation(quote.id, { status: 'viewed' });
    }
    return quote;
  }

  public markQuotationAsCancelled(id: string): Quotation {
    return this.updateQuotation(id, { status: 'cancelled' });
  }

  public deleteQuotation(id: string): boolean {
    this.state.quotations = this.state.quotations.filter((q) => q.id !== id);
    this.notify();
    return true;
  }

  public clientAcceptQuotation(
    idOrPublicId: string,
    acceptedByName: string,
    signature: string
  ): Quotation | null {
    const quote = this.getQuotationByPublicId(idOrPublicId);
    if (!quote) return null;

    const updated = this.updateQuotation(quote.id, {
      status: 'accepted',
      acceptedAt: new Date().toISOString(),
      acceptedByName,
      acceptanceSignature: signature,
    });
    return updated;
  }

  public clientDeclineQuotation(
    idOrPublicId: string,
    reason: string
  ): Quotation | null {
    const quote = this.getQuotationByPublicId(idOrPublicId);
    if (!quote) return null;

    const updated = this.updateQuotation(quote.id, {
      status: 'declined',
      declinedAt: new Date().toISOString(),
      declinedReason: reason,
    });
    return updated;
  }

  // Invoices
  public getNextInvoiceNumber(): string {
    const prefix = this.state.business.invoicePrefix || 'INV-2026-';
    let maxNum = 0;
    this.state.invoices.forEach((inv) => {
      if (inv.invoiceNumber && inv.invoiceNumber.startsWith(prefix)) {
        const numPart = inv.invoiceNumber.slice(prefix.length);
        const parsed = parseInt(numPart, 10);
        if (!isNaN(parsed) && parsed > maxNum) {
          maxNum = parsed;
        }
      }
    });
    const nextNum = maxNum > 0 ? maxNum + 1 : (this.state.invoices.length > 0 ? this.state.invoices.length + 1 : 1);
    return `${prefix}${String(nextNum).padStart(3, '0')}`;
  }

  private computeInvoiceStatus(total: number, paidAmount: number, dueDate: string, currentStatus?: InvoiceStatus): {
    outstandingBalance: number;
    status: InvoiceStatus;
  } {
    if (currentStatus === 'cancelled') {
      return {
        outstandingBalance: Math.max(0, Number((total - paidAmount).toFixed(2))),
        status: 'cancelled',
      };
    }
    const balance = Math.max(0, Number((total - paidAmount).toFixed(2)));
    const todayStr = new Date().toISOString().split('T')[0];
    let status: InvoiceStatus = 'unpaid';
    if (balance <= 0) {
      status = 'paid';
    } else if (dueDate && dueDate < todayStr) {
      status = 'overdue';
    } else if (paidAmount > 0) {
      status = 'partially_paid';
    }
    return { outstandingBalance: balance, status };
  }

  public createInvoice(
    invoiceData: Omit<
      Invoice,
      'id' | 'businessId' | 'createdAt' | 'updatedAt' | 'publicShareId' | 'paidAmount' | 'outstandingBalance'
    >
  ): Invoice {
    const shareToken = Math.random().toString(36).substring(2, 8).toUpperCase();
    const { outstandingBalance, status } = this.computeInvoiceStatus(
      invoiceData.total,
      0,
      invoiceData.dueDate,
      invoiceData.status
    );
    const newInvoice: Invoice = {
      ...invoiceData,
      id: `inv_${Date.now()}`,
      businessId: this.state.business.id,
      paidAmount: 0,
      outstandingBalance,
      status,
      publicShareId: `INV-${shareToken}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    this.state.invoices.unshift(newInvoice);
    this.notify();
    return newInvoice;
  }

  public convertQuotationToInvoice(quotationId: string): Invoice {
    const quote = this.getQuotationById(quotationId);
    if (!quote) throw new Error('Quotation not found');

    // Reuse existing linked invoice if already converted
    if (quote.convertedToInvoiceId) {
      const existing = this.getInvoiceById(quote.convertedToInvoiceId);
      if (existing) return existing;
    }

    const issueDate = new Date().toISOString().split('T')[0];
    const dueDateObj = new Date();
    dueDateObj.setDate(dueDateObj.getDate() + 14); // default 14 days
    const dueDate = dueDateObj.toISOString().split('T')[0];

    const invoiceNumber = this.getNextInvoiceNumber();
    const shareToken = Math.random().toString(36).substring(2, 8).toUpperCase();

    const newInvoice: Invoice = {
      id: `inv_${Date.now()}`,
      businessId: quote.businessId,
      clientId: quote.clientId,
      quotationId: quote.id,
      invoiceNumber,
      issueDate,
      dueDate,
      items: quote.items.map((item) => ({
        id: `item_inv_${Date.now()}_${Math.random().toString(36).substring(2, 5)}`,
        serviceId: item.serviceId,
        name: item.name,
        description: item.description,
        quantity: item.quantity,
        unitPrice: item.unitPrice,
        amount: item.amount,
      })),
      subtotal: quote.subtotal,
      discount: quote.discount,
      discountType: quote.discountType,
      discountValue: quote.discountValue,
      tax: quote.tax,
      taxPercentage: quote.taxPercentage,
      total: quote.total,
      paidAmount: 0,
      outstandingBalance: quote.total,
      currency: quote.currency,
      khrExchangeRate: quote.khrExchangeRate,
      paymentTerms: quote.paymentTerms,
      notes: quote.notes ? `Converted from ${quote.quoteNumber}. ${quote.notes}` : `Converted from ${quote.quoteNumber}`,
      status: 'unpaid',
      templateStyle: quote.templateStyle,
      publicShareId: `INV-${shareToken}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    this.state.invoices.unshift(newInvoice);

    // Link back to quotation
    this.updateQuotation(quote.id, {
      convertedToInvoiceId: newInvoice.id,
      status: 'accepted',
      acceptedAt: quote.acceptedAt || new Date().toISOString(),
    });

    this.notify();
    return newInvoice;
  }

  public updateInvoice(id: string, updates: Partial<Invoice>): Invoice {
    this.state.invoices = this.state.invoices.map((inv) => {
      if (inv.id === id) {
        const merged = { ...inv, ...updates, updatedAt: new Date().toISOString() };
        const computed = this.computeInvoiceStatus(
          merged.total,
          merged.paidAmount,
          merged.dueDate,
          updates.status === 'cancelled' ? 'cancelled' : merged.status === 'cancelled' && !updates.status ? 'cancelled' : undefined
        );
        return {
          ...merged,
          outstandingBalance: computed.outstandingBalance,
          status: computed.status,
        };
      }
      return inv;
    });
    this.notify();
    return this.getInvoiceById(id)!;
  }

  public deleteInvoice(id: string): boolean {
    this.state.invoices = this.state.invoices.filter((i) => i.id !== id);
    this.state.payments = this.state.payments.filter((p) => p.invoiceId !== id);
    this.notify();
    return true;
  }

  private recalculateInvoicePayments(invoiceId: string) {
    const invoice = this.getInvoiceById(invoiceId);
    if (!invoice) return;

    const allInvoicePayments = this.state.payments.filter(
      (p) => p.invoiceId === invoiceId
    );
    const totalPaid = Number(
      allInvoicePayments.reduce((sum, p) => sum + Number(p.amount || 0), 0).toFixed(2)
    );
    const { outstandingBalance, status } = this.computeInvoiceStatus(
      invoice.total,
      totalPaid,
      invoice.dueDate,
      invoice.status === 'cancelled' ? 'cancelled' : undefined
    );

    this.updateInvoice(invoiceId, {
      paidAmount: totalPaid,
      outstandingBalance,
      status,
    });
  }

  // Payments
  public recordPayment(params: {
    invoiceId: string;
    amount: number;
    paymentMethod: PaymentMethod;
    customPaymentMethod?: string;
    date: string;
    reference?: string;
    notes?: string;
  }): Payment {
    const invoice = this.getInvoiceById(params.invoiceId);
    if (!invoice) throw new Error('Invoice not found');

    const newPayment: Payment = {
      id: `pay_${Date.now()}`,
      invoiceId: params.invoiceId,
      businessId: this.state.business.id,
      amount: Number(params.amount),
      currency: invoice.currency,
      date: params.date,
      paymentMethod: params.paymentMethod,
      customPaymentMethod: params.paymentMethod === 'other' ? params.customPaymentMethod?.trim() || undefined : undefined,
      reference: params.reference,
      notes: params.notes,
      createdAt: new Date().toISOString(),
    };

    this.state.payments.unshift(newPayment);
    this.recalculateInvoicePayments(params.invoiceId);
    return newPayment;
  }

  public updatePayment(
    paymentId: string,
    updates: {
      amount?: number;
      paymentMethod?: PaymentMethod;
      customPaymentMethod?: string;
      date?: string;
      reference?: string;
      notes?: string;
    }
  ): Payment | null {
    const existing = this.state.payments.find((p) => p.id === paymentId);
    if (!existing) return null;

    const updatedPayment: Payment = {
      ...existing,
      ...updates,
      amount: updates.amount !== undefined ? Number(updates.amount) : existing.amount,
      customPaymentMethod:
        (updates.paymentMethod ?? existing.paymentMethod) === 'other'
          ? (updates.customPaymentMethod ?? existing.customPaymentMethod)?.trim() || undefined
          : undefined,
    };

    this.state.payments = this.state.payments.map((p) =>
      p.id === paymentId ? updatedPayment : p
    );

    this.recalculateInvoicePayments(existing.invoiceId);
    return updatedPayment;
  }

  public deletePayment(paymentId: string): boolean {
    const payment = this.state.payments.find((p) => p.id === paymentId);
    if (!payment) return false;

    this.state.payments = this.state.payments.filter((p) => p.id !== paymentId);
    this.recalculateInvoicePayments(payment.invoiceId);
    return true;
  }

  // Backup & Reset
  public resetToSampleData(): void {
    this.state = JSON.parse(JSON.stringify(DEFAULT_SEED_DATA));
    this.notify();
  }

  public resetToSeedData(): void {
    this.resetToSampleData();
  }

  public exportData(): string {
    return JSON.stringify(this.state, null, 2);
  }

  public exportDatabaseJSON(): string {
    return this.exportData();
  }

  public importData(jsonString: string): boolean {
    try {
      const parsed = JSON.parse(jsonString);
      if (parsed.business && parsed.clients) {
        this.state = parsed;
        this.notify();
        return true;
      }
    } catch {
      return false;
    }
    return false;
  }
}

export const db = new DatabaseService();
