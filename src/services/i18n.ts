import { Language } from '../types';

export const pickLang = (lang: Language, en: string, km: string): string =>
  lang === 'km' ? km : en;

export interface Translations {
  appName: string;
  tagline: string;
  // Navigation
  dashboard: string;
  quotes: string;
  invoices: string;
  clients: string;
  services: string;
  payments: string;
  templates: string;
  settings: string;
  // Actions
  createQuote: string;
  createInvoice: string;
  newClient: string;
  newService: string;
  recordPayment: string;
  preview: string;
  edit: string;
  delete: string;
  duplicate: string;
  share: string;
  downloadPdf: string;
  print: string;
  copyLink: string;
  convertToInvoice: string;
  saveChanges: string;
  cancel: string;
  back: string;
  filter: string;
  search: string;
  // Dashboard Metrics
  totalInvoiced: string;
  totalPaid: string;
  totalRevenueCollected: string;
  outstandingBalance: string;
  overdueAmount: string;
  recentDocuments: string;
  recentQuotes: string;
  recentInvoices: string;
  viewAll: string;
  recentPayments: string;
  activeQuotations: string;
  noRecentActivity: string;
  notes: string;
  actions: string;
  tax: string;
  addClient: string;
  // Quotation Form
  quoteDetails: string;
  quoteNumber: string;
  client: string;
  selectClient: string;
  issueDate: string;
  validUntil: string;
  lineItems: string;
  addItem: string;
  addFromServices: string;
  itemDescription: string;
  qty: string;
  unitPrice: string;
  amount: string;
  subtotal: string;
  discount: string;
  taxVat: string;
  total: string;
  paymentTerms: string;
  notesToClient: string;
  // Invoice Form
  invoiceDetails: string;
  invoiceNumber: string;
  dueDate: string;
  amountPaid: string;
  balanceDue: string;
  // Statuses
  draft: string;
  sent: string;
  viewed: string;
  accepted: string;
  declined: string;
  expired: string;
  cancelled: string;
  unpaid: string;
  partiallyPaid: string;
  paid: string;
  overdue: string;
  // Payment methods
  abaBank: string;
  acledaBank: string;
  wingBank: string;
  trueMoney: string;
  cash: string;
  bankTransfer: string;
  otherMethod: string;
  // Client portal
  acceptQuote: string;
  declineQuote: string;
  quoteAcceptedTitle: string;
  quoteAcceptedDesc: string;
  quoteDeclinedTitle: string;
  quoteDeclinedDesc: string;
  clientSignature: string;
  fullName: string;
  typeYourName: string;
  reasonForDecline: string;
  confirmAcceptance: string;
  confirmDecline: string;
  // Business Settings
  businessProfile: string;
  creatorName: string;
  ownerName: string;
  phoneNumber: string;
  address: string;
  defaultCurrency: string;
  currencyDisplay: string;
  exchangeRateKHR: string;
  bankingPaymentQr: string;
  accountNumber: string;
  accountName: string;
  bakongId: string;
  uploadQrCode: string;
}

export const translations: Record<Language, Translations> = {
  en: {
    appName: 'QuoteMe',
    tagline: 'Simple Quotations & Invoicing for Cambodian Creators',
    dashboard: 'Dashboard',
    quotes: 'Quotations',
    invoices: 'Invoices',
    clients: 'Clients',
    services: 'Services Library',
    payments: 'Payments',
    templates: 'Templates',
    settings: 'Settings',
    createQuote: 'Create Quote',
    createInvoice: 'Create Invoice',
    newClient: 'New Client',
    newService: 'New Service',
    recordPayment: 'Record Payment',
    preview: 'Preview',
    edit: 'Edit',
    delete: 'Delete',
    duplicate: 'Duplicate',
    share: 'Share Link',
    downloadPdf: 'Download PDF',
    print: 'Print Document',
    copyLink: 'Copy Public Link',
    convertToInvoice: 'Convert to Invoice',
    saveChanges: 'Save Changes',
    cancel: 'Cancel',
    back: 'Back',
    filter: 'Filter',
    search: 'Search...',
    totalInvoiced: 'Total Invoiced',
    totalPaid: 'Total Collected',
    totalRevenueCollected: 'Total Revenue Collected',
    outstandingBalance: 'Outstanding Balance',
    overdueAmount: 'Overdue Amount',
    recentDocuments: 'Recent Quotations & Invoices',
    recentQuotes: 'Recent Quotations',
    recentInvoices: 'Recent Invoices',
    viewAll: 'View All',
    recentPayments: 'Recent Payment Logs',
    activeQuotations: 'Active Quotations',
    noRecentActivity: 'No documents yet. Create your first quote in under 60 seconds!',
    notes: 'Notes',
    actions: 'Actions',
    tax: 'Tax',
    addClient: 'Add Client',
    quoteDetails: 'Quotation Details',
    quoteNumber: 'Quote #',
    client: 'Client',
    selectClient: 'Select or add client...',
    issueDate: 'Issue Date',
    validUntil: 'Valid Until',
    lineItems: 'Services & Items',
    addItem: 'Add Custom Item',
    addFromServices: 'Add from Library',
    itemDescription: 'Description of deliverable',
    qty: 'Qty',
    unitPrice: 'Unit Price',
    amount: 'Amount',
    subtotal: 'Subtotal',
    discount: 'Discount',
    taxVat: 'VAT / Tax',
    total: 'Total Due',
    paymentTerms: 'Payment Terms & Deposit',
    notesToClient: 'Notes & Next Steps',
    invoiceDetails: 'Invoice Details',
    invoiceNumber: 'Invoice #',
    dueDate: 'Due Date',
    amountPaid: 'Amount Paid',
    balanceDue: 'Balance Due',
    draft: 'Draft',
    sent: 'Sent',
    viewed: 'Viewed',
    accepted: 'Accepted',
    declined: 'Declined',
    expired: 'Expired',
    cancelled: 'Cancelled',
    unpaid: 'Unpaid',
    partiallyPaid: 'Partially Paid',
    paid: 'Paid',
    overdue: 'Overdue',
    abaBank: 'ABA Bank',
    acledaBank: 'ACLEDA Bank',
    wingBank: 'Wing Bank',
    trueMoney: 'TrueMoney',
    cash: 'Cash',
    bankTransfer: 'Bank Transfer',
    otherMethod: 'Other Payment',
    acceptQuote: 'Accept Quotation',
    declineQuote: 'Decline Quotation',
    quoteAcceptedTitle: 'Quotation Accepted!',
    quoteAcceptedDesc: 'Thank you. The creator has been notified and will proceed with the agreed terms.',
    quoteDeclinedTitle: 'Quotation Declined',
    quoteDeclinedDesc: 'Thank you for your response. The creator will follow up with you.',
    clientSignature: 'Client Authorization & Signature',
    fullName: 'Authorized Contact Name',
    typeYourName: 'Enter your full name to electronically confirm',
    reasonForDecline: 'Reason for declining (optional)',
    confirmAcceptance: 'Confirm & Accept Quote',
    confirmDecline: 'Send Decline Notice',
    businessProfile: 'Business & Creator Profile',
    creatorName: 'Studio / Creator Name',
    ownerName: 'Your Full Name',
    phoneNumber: 'Cambodian Phone Number',
    address: 'Business Address (Phnom Penh / Province)',
    defaultCurrency: 'Default Currency',
    currencyDisplay: 'Currency Display Mode',
    exchangeRateKHR: 'USD to KHR Exchange Rate (e.g. 4,100)',
    bankingPaymentQr: 'Cambodian Bank & KHQR Payment Info',
    accountNumber: 'Bank Account Number',
    accountName: 'Account Holder Name',
    bakongId: 'Bakong Account ID',
    uploadQrCode: 'ABA / Bakong KHQR Image',
  },
  km: {
    appName: 'QuoteMe',
    tagline: 'ប្រព័ន្ធគ្រប់គ្រងសម្រង់តម្លៃ និងវិក្កយបត្រសម្រាប់អ្នកបង្កើតមាតិកានៅកម្ពុជា',
    dashboard: 'ផ្ទាំងគ្រប់គ្រង',
    quotes: 'សម្រង់តម្លៃ (Quotes)',
    invoices: 'វិក្កយបត្រ (Invoices)',
    clients: 'អតិថិជន',
    services: 'សេវាកម្ម',
    payments: 'ការទូទាត់ប្រាក់',
    templates: 'ទម្រង់ឯកសារ',
    settings: 'ការកំណត់',
    createQuote: 'បង្កើតសម្រង់តម្លៃ',
    createInvoice: 'បង្កើតវិក្កយបត្រ',
    newClient: 'បន្ថែមអតិថិជនថ្មី',
    newService: 'បន្ថែមសេវាកម្មថ្មី',
    recordPayment: 'កត់ត្រាការទូទាត់',
    preview: 'មើលជាមុន',
    edit: 'កែសម្រួល',
    delete: 'លុប',
    duplicate: 'ចម្លង',
    share: 'ចែករំលែកតំណ',
    downloadPdf: 'ទាញយកជា PDF',
    print: 'បោះពុម្ពឯកសារ',
    copyLink: 'ចម្លងតំណភ្ជាប់',
    convertToInvoice: 'ប្តូរទៅជាវិក្កយបត្រ',
    saveChanges: 'រក្សាទុកការផ្លាស់ប្តូរ',
    cancel: 'បោះបង់',
    back: 'ត្រឡប់ក្រោយ',
    filter: 'តម្រង',
    search: 'ស្វែងរក...',
    totalInvoiced: 'សរុបវិក្កយបត្រចេញ',
    totalPaid: 'ប្រាក់បានទទួលរួច',
    totalRevenueCollected: 'ចំណូលសរុបដែលបានទទួល',
    outstandingBalance: 'ប្រាក់នៅសល់មិនទាន់ទូទាត់',
    overdueAmount: 'ប្រាក់ហួសកាលកំណត់',
    recentDocuments: 'ឯកសារថ្មីៗ',
    recentQuotes: 'សម្រង់តម្លៃថ្មីៗ',
    recentInvoices: 'វិក្កយបត្រថ្មីៗ',
    viewAll: 'មើលទាំងអស់',
    recentPayments: 'កំណត់ត្រាទូទាត់ថ្មីៗ',
    activeQuotations: 'សម្រង់តម្លៃសកម្ម',
    noRecentActivity: 'មិនទាន់មានឯកសារនៅឡើយទេ។ ចាប់ផ្តើមបង្កើតសម្រង់តម្លៃដំបូងក្នុងរយៈពេលក្រោម ៦០ វិនាទី!',
    notes: 'កំណត់សម្គាល់',
    actions: 'សកម្មភាព',
    tax: 'ពន្ធ',
    addClient: 'បន្ថែមអតិថិជន',
    quoteDetails: 'ព័ត៌មានលម្អិតសម្រង់តម្លៃ',
    quoteNumber: 'លេខសម្រង់តម្លៃ #',
    client: 'អតិថិជន',
    selectClient: 'ជ្រើសរើស ឬបន្ថែមអតិថិជន...',
    issueDate: 'កាលបរិច្ឆេទចេញ',
    validUntil: 'មានសុពលភាពរហូតដល់',
    lineItems: 'សេវាកម្ម និងមុខទំនិញ',
    addItem: 'បន្ថែមមុខទំនិញ',
    addFromServices: 'ជ្រើសពីបញ្ជីសេវាកម្ម',
    itemDescription: 'បរិយាយលម្អិតពីការងារ',
    qty: 'ចំនួន',
    unitPrice: 'តម្លៃឯកតា',
    amount: 'តម្លៃសរុប',
    subtotal: 'សរុបរង',
    discount: 'បញ្ចុះតម្លៃ',
    taxVat: 'ពន្ធអាករ (VAT)',
    total: 'តម្លៃសរុបត្រូវទូទាត់',
    paymentTerms: 'លក្ខខណ្ឌទូទាត់ និងប្រាក់កក់',
    notesToClient: 'កំណត់សម្គាល់សម្រាប់អតិថិជន',
    invoiceDetails: 'ព័ត៌មានលម្អិតវិក្កយបត្រ',
    invoiceNumber: 'លេខវិក្កយបត្រ #',
    dueDate: 'កាលបរិច្ឆេទផុតកំណត់',
    amountPaid: 'ប្រាក់បានបង់',
    balanceDue: 'ប្រាក់នៅខ្វះ',
    draft: 'ព្រាង',
    sent: 'បានផ្ញើ',
    viewed: 'បានមើល',
    accepted: 'បានយល់ព្រម',
    declined: 'បានបដិសេធ',
    expired: 'ផុតកំណត់',
    cancelled: 'បានបោះបង់',
    unpaid: 'មិនទាន់ទូទាត់',
    partiallyPaid: 'បានទូទាត់ខ្លះ',
    paid: 'បានទូទាត់ពេញ',
    overdue: 'ហួសកំណត់',
    abaBank: 'ធនាគារ អេស៊ីលីដា / ABA',
    acledaBank: 'ធនាគារ អេស៊ីលីដា (ACLEDA)',
    wingBank: 'ធនាគារ វីង (Wing)',
    trueMoney: 'ទ្រូម៉ាន់នី (TrueMoney)',
    cash: 'សាច់ប្រាក់សុទ្ធ',
    bankTransfer: 'ផ្ទេរប្រាក់តាមធនាគារ',
    otherMethod: 'វិធីសាស្ត្រផ្សេងទៀត',
    acceptQuote: 'យល់ព្រមទទួលយកសម្រង់តម្លៃ',
    declineQuote: 'បដិសេធសម្រង់តម្លៃ',
    quoteAcceptedTitle: 'ការយល់ព្រមត្រូវបានកត់ត្រា!',
    quoteAcceptedDesc: 'សូមអរគុណ! អ្នកបង្កើតមាតិកានឹងចាប់ផ្តើមការងារស្របតាមលក្ខខណ្ឌដែលបានព្រមព្រៀង។',
    quoteDeclinedTitle: 'សម្រង់តម្លៃត្រូវបានបដិសេធ',
    quoteDeclinedDesc: 'សូមអរគុណសម្រាប់ការឆ្លើយតប។ ម្ចាស់អាជីវកម្មនឹងទាក់ទងមកលោកអ្នកបន្ថែម។',
    clientSignature: 'ការបញ្ជាក់ និងហត្ថលេខារបស់អតិថិជន',
    fullName: 'ឈ្មោះអ្នកមានសិទ្ធិសម្រេចចិត្ត',
    typeYourName: 'វាយឈ្មោះពេញរបស់អ្នកដើម្បីបញ្ជាក់ការយល់ព្រម',
    reasonForDecline: 'មូលហេតុនៃការបដិសេធ (បើមាន)',
    confirmAcceptance: 'បញ្ជាក់ការយល់ព្រម',
    confirmDecline: 'ផ្ញើសេចក្តីជូនដំណឹងបដិសេធ',
    businessProfile: 'ព័ត៌មានអាជីវកម្ម និងអ្នកបង្កើត',
    creatorName: 'ឈ្មោះស្ទូឌីយោ ឬអ្នកបង្កើត',
    ownerName: 'ឈ្មោះពេញរបស់អ្នក',
    phoneNumber: 'លេខទូរស័ព្ទកម្ពុជា',
    address: 'អាសយដ្ឋាន (រាជធានីភ្នំពេញ ឬខេត្ត)',
    defaultCurrency: 'រូបិយប័ណ្ណលំនាំដើម',
    currencyDisplay: 'របៀបបង្ហាញរូបិយប័ណ្ណ',
    exchangeRateKHR: 'អត្រាប្តូរប្រាក់ USD ទៅ KHR (ឧ. ៤,១០០)',
    bankingPaymentQr: 'ព័ត៌មានធនាគារ និងកូដ QR ទូទាត់',
    accountNumber: 'លេខគណនីធនាគារ',
    accountName: 'ឈ្មោះម្ចាស់គណនី',
    bakongId: 'លេខសម្គាល់បាគង (Bakong ID)',
    uploadQrCode: 'រូបភាព ABA ឬ Bakong KHQR',
  }
};
