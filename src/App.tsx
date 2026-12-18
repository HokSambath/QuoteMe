import React, { useState, useEffect, useCallback } from 'react';
import {
  ViewMode,
  LandingCategory,
  Language,
  CurrencyDisplayMode,
  Quotation,
  Invoice,
  Client,
  Service,
  Business,
  Payment,
} from './types';
import { db } from './services/db';
import { pickLang } from './services/i18n';

// Navigation & Layout
import { Navbar } from './components/common/Navbar';
import { Sidebar } from './components/common/Sidebar';
import { MobileNav } from './components/common/MobileNav';
import { ToastContainer, ToastMessage } from './components/common/Toast';

// Application Views
import { LandingPage } from './components/auth/LandingPage';
import { CategoriesPage } from './components/auth/CategoriesPage';
import { LoginPage } from './components/auth/LoginPage';
import { RegisterPage } from './components/auth/RegisterPage';
import { OnboardingView } from './components/onboarding/OnboardingView';
import { DashboardView } from './components/dashboard/DashboardView';
import { QuoteList } from './components/quotes/QuoteList';
import { QuoteEditor } from './components/quotes/QuoteEditor';
import { InvoiceList } from './components/invoices/InvoiceList';
import { InvoiceEditor } from './components/invoices/InvoiceEditor';
import { DocumentPreview } from './components/documents/DocumentPreview';
import { ClientList } from './components/clients/ClientList';
import { ClientDetailsPage } from './components/clients/ClientDetailsPage';
import { ServiceList } from './components/services/ServiceList';
import { PaymentsView } from './components/payments/PaymentsView';
import { TemplatesView } from './components/templates/TemplatesView';
import { SettingsView } from './components/settings/SettingsView';
import { BusinessProfileView } from './components/settings/BusinessProfileView';
import { PublicQuoteView } from './components/quotes/PublicQuoteView';
import { PublicInvoiceView } from './components/invoices/PublicInvoiceView';

// Modals
import { ClientModal } from './components/clients/ClientModal';
import { ServiceModal } from './components/services/ServiceModal';
import { RecordPaymentModal } from './components/invoices/RecordPaymentModal';

const SESSION_KEY = 'quoteme_session_active';
const LANG_KEY = 'quoteme_lang';

const readStoredLang = (): Language => {
  try {
    return localStorage.getItem(LANG_KEY) === 'km' ? 'km' : 'en';
  } catch {
    return 'en';
  }
};

const WORKSPACE_VIEWS: ReadonlySet<ViewMode> = new Set([
  'dashboard',
  'quotes',
  'create-quote',
  'edit-quote',
  'preview-quote',
  'invoices',
  'create-invoice',
  'edit-invoice',
  'preview-invoice',
  'clients',
  'client-details',
  'services',
  'payments',
  'templates',
  'settings',
  'business-profile',
]);

const VALID_CATEGORIES: ReadonlySet<LandingCategory> = new Set([
  'all',
  'features',
  'preview',
  'banks',
  'pricing',
]);

const readStoredSession = (): boolean => {
  try {
    return localStorage.getItem(SESSION_KEY) === 'true';
  } catch {
    return false;
  }
};

export default function App() {
  // Navigation State: always open on the main Landing Page
  const [currentView, setCurrentView] = useState<ViewMode>('landing');
  const [selectedCategory, setSelectedCategory] = useState<LandingCategory>('all');
  const [hasWorkspaceAccess, setHasWorkspaceAccess] = useState<boolean>(() => readStoredSession());
  const [authNotice, setAuthNotice] = useState<string>('');
  const [lang, setLang] = useState<Language>(() => readStoredLang());
  const [currencyMode, setCurrencyMode] = useState<CurrencyDisplayMode>('DUAL');

  useEffect(() => {
    try {
      localStorage.setItem(LANG_KEY, lang);
    } catch {
      // Ignore storage errors
    }
    document.documentElement.lang = lang === 'km' ? 'km' : 'en';
  }, [lang]);

  const tx = useCallback((en: string, km: string) => pickLang(lang, en, km), [lang]);

  // Database snapshot states
  const [business, setBusiness] = useState<Business>(db.getBusinessProfile());
  const [quotes, setQuotes] = useState<Quotation[]>(db.getQuotations());
  const [invoices, setInvoices] = useState<Invoice[]>(db.getInvoices());
  const [clients, setClients] = useState<Client[]>(db.getClients());
  const [services, setServices] = useState<Service[]>(db.getServices());
  const [payments, setPayments] = useState<Payment[]>(db.getPayments());
  const [stats, setStats] = useState<any>(db.getStats());

  // Active item selections for edit/preview/details
  const [selectedQuote, setSelectedQuote] = useState<Quotation | null>(null);
  const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null);
  const [detailClient, setDetailClient] = useState<Client | null>(null);

  // Public portals state
  const [publicQuoteShareId, setPublicQuoteShareId] = useState<string | null>(null);
  const [publicInvoiceId, setPublicInvoiceId] = useState<string | null>(null);

  // Modals state
  const [isClientModalOpen, setIsClientModalOpen] = useState(false);
  const [editingClient, setEditingClient] = useState<Client | undefined>(undefined);
  const [isServiceModalOpen, setIsServiceModalOpen] = useState(false);
  const [editingService, setEditingService] = useState<Service | undefined>(undefined);
  const [paymentInvoice, setPaymentInvoice] = useState<Invoice | null>(null);
  const [paymentSelectorInvoices, setPaymentSelectorInvoices] = useState<Invoice[] | undefined>(undefined);
  const [editingPayment, setEditingPayment] = useState<Payment | null>(null);

  const activateSession = useCallback(() => {
    try {
      localStorage.setItem(SESSION_KEY, 'true');
    } catch {
      // Ignore storage errors
    }
    setHasWorkspaceAccess(true);
    setAuthNotice('');
  }, []);

  // Toast notifications
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const showToast = useCallback(
    (message: string, type: 'success' | 'error' | 'info' = 'info') => {
      const id = `toast_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
      setToasts((prev) => [...prev, { id, type, message }]);
      setTimeout(() => {
        setToasts((prev) => prev.filter((item) => item.id !== id));
      }, 3600);
    },
    []
  );

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  // Refresh data from db service
  const refreshData = () => {
    setBusiness(db.getBusinessProfile());
    setQuotes(db.getQuotations());
    setInvoices(db.getInvoices());
    setClients(db.getClients());
    setServices(db.getServices());
    setPayments(db.getPayments());
    setStats(db.getStats());
  };

  // Subscribe to DB mutations
  useEffect(() => {
    const unsubscribe = db.subscribe(() => {
      refreshData();
    });
    return unsubscribe;
  }, []);

  // Live resolved entities so edits & payments reflect immediately in active views
  const activeQuote = selectedQuote
    ? quotes.find((q) => q.id === selectedQuote.id) || selectedQuote
    : null;
  const activeInvoice = selectedInvoice
    ? invoices.find((i) => i.id === selectedInvoice.id) || selectedInvoice
    : null;
  const activeDetailClient = detailClient
    ? clients.find((c) => c.id === detailClient.id) || detailClient
    : null;
  const activePaymentInvoice = paymentInvoice
    ? invoices.find((i) => i.id === paymentInvoice.id) || paymentInvoice
    : null;

  // Handle URL changes (for public sharing `/q/:id`, `#q/:id`, `/inv/:id`, `#inv/:id` & routing)
  useEffect(() => {
    const handleUrlChange = () => {
      const pathname = window.location.pathname;
      const hash = window.location.hash.replace('#', '');

      // Check clean pathname routes first (Vercel SPA rewrites support /q/:token and /inv/:token)
      if (pathname.startsWith('/q/')) {
        const shareId = decodeURIComponent(pathname.replace('/q/', '').replace(/\/$/, ''));
        if (shareId) {
          setPublicQuoteShareId(shareId);
          setPublicInvoiceId(null);
          return;
        }
      } else if (pathname.startsWith('/inv/')) {
        const invId = decodeURIComponent(pathname.replace('/inv/', '').replace(/\/$/, ''));
        if (invId) {
          setPublicInvoiceId(invId);
          setPublicQuoteShareId(null);
          return;
        }
      }

      // Check hash fallback (#q/:token, #inv/:token, #categories/:cat, or view)
      if (hash.startsWith('q/')) {
        const shareId = hash.replace('q/', '');
        setPublicQuoteShareId(shareId);
        setPublicInvoiceId(null);
      } else if (hash.startsWith('inv/')) {
        const invId = hash.replace('inv/', '');
        setPublicInvoiceId(invId);
        setPublicQuoteShareId(null);
      } else if (hash === 'categories' || hash.startsWith('categories/')) {
        const rawCat = hash.replace('categories/', '').replace('categories', '') as LandingCategory;
        setSelectedCategory(VALID_CATEGORIES.has(rawCat) ? rawCat : 'all');
        setCurrentView('categories');
        setPublicQuoteShareId(null);
        setPublicInvoiceId(null);
      } else if (hash) {
        const requestedView = hash as ViewMode;
        if (WORKSPACE_VIEWS.has(requestedView) && !readStoredSession()) {
          setAuthNotice(
            pickLang(
              readStoredLang(),
              'Please sign in, sign up, or click Get Started to access your dashboard.',
              'សូមចូលគណនី ចុះឈ្មោះ ឬចុច ចាប់ផ្តើមប្រើប្រាស់ ដើម្បីចូលទៅផ្ទាំងគ្រប់គ្រង។'
            )
          );
          setCurrentView('login');
          window.history.replaceState({}, '', '/#login');
        } else {
          setCurrentView(requestedView);
        }
        setPublicQuoteShareId(null);
        setPublicInvoiceId(null);
      }
    };

    handleUrlChange();
    window.addEventListener('hashchange', handleUrlChange);
    window.addEventListener('popstate', handleUrlChange);
    return () => {
      window.removeEventListener('hashchange', handleUrlChange);
      window.removeEventListener('popstate', handleUrlChange);
    };
  }, []);

  // View navigation helper with strict workspace access gate
  const navigate = useCallback(
    (view: ViewMode) => {
      if (WORKSPACE_VIEWS.has(view) && !hasWorkspaceAccess && !readStoredSession()) {
        const msg = tx(
          'Please sign in, sign up, or click Get Started to access your dashboard.',
          'សូមចូលគណនី ចុះឈ្មោះ ឬចុច ចាប់ផ្តើមប្រើប្រាស់ ដើម្បីចូលទៅផ្ទាំងគ្រប់គ្រង។'
        );
        setAuthNotice(msg);
        showToast(msg, 'info');
        setCurrentView('login');
        setPublicQuoteShareId(null);
        setPublicInvoiceId(null);
        window.history.replaceState({}, '', '/#login');
        return;
      }

      setCurrentView(view);
      setPublicQuoteShareId(null);
      setPublicInvoiceId(null);
      if (view === 'landing') {
        window.history.replaceState({}, '', '/');
      } else if (window.location.pathname !== '/') {
        window.history.replaceState({}, '', `/#${view}`);
      } else {
        window.location.hash = view;
      }
    },
    [hasWorkspaceAccess, showToast, tx]
  );

  const openCategories = useCallback((category: LandingCategory = 'all') => {
    setSelectedCategory(category);
    setCurrentView('categories');
    setPublicQuoteShareId(null);
    setPublicInvoiceId(null);
    const targetHash = category === 'all' ? 'categories' : `categories/${category}`;
    if (window.location.pathname !== '/') {
      window.history.replaceState({}, '', `/#${targetHash}`);
    } else {
      window.location.hash = targetHash;
    }
  }, []);

  const handleOpenWorkspace = useCallback(() => {
    if (hasWorkspaceAccess || readStoredSession()) {
      activateSession();
      navigate('dashboard');
    } else {
      const msg = tx(
        'Please sign in, sign up, or click Get Started to access your dashboard.',
        'សូមចូលគណនី ចុះឈ្មោះ ឬចុច ចាប់ផ្តើមប្រើប្រាស់ ដើម្បីចូលទៅផ្ទាំងគ្រប់គ្រង។'
      );
      setAuthNotice(msg);
      showToast(msg, 'info');
      setCurrentView('login');
      setPublicQuoteShareId(null);
      setPublicInvoiceId(null);
      window.history.replaceState({}, '', '/#login');
    }
  }, [activateSession, hasWorkspaceAccess, navigate, showToast, tx]);

  const handleGetStarted = useCallback(() => {
    activateSession();
    navigate('register');
  }, [activateSession, navigate]);

  const revokeSession = useCallback(() => {
    try {
      localStorage.removeItem(SESSION_KEY);
    } catch {
      // Ignore storage errors
    }
    setHasWorkspaceAccess(false);
    setAuthNotice('');
    navigate('landing');
    showToast(tx('Signed out of workspace.', 'បានចាកចេញពីកន្លែងធ្វើការ។'), 'info');
  }, [navigate, showToast, tx]);

  // 1-Click Convert Quote to Invoice
  const handleConvertToInvoice = (quoteId: string) => {
    try {
      const newInvoice = db.convertQuotationToInvoice(quoteId);
      refreshData();
      setSelectedInvoice(newInvoice);
      setCurrentView('preview-invoice');
      showToast(
        tx(
          `Invoice ${newInvoice.invoiceNumber} ready!`,
          `វិក្កយបត្រ ${newInvoice.invoiceNumber} រួចរាល់ហើយ!`
        ),
        'success'
      );
    } catch (err: any) {
      showToast(
        err?.message || tx('Failed to convert quotation.', 'បរាជ័យក្នុងការបំប្លែងសម្រង់តម្លៃ។'),
        'error'
      );
    }
  };

  // Record Payment helper
  const handleOpenRecordPayment = (invoice: Invoice) => {
    setEditingPayment(null);
    setPaymentSelectorInvoices(undefined);
    setPaymentInvoice(invoice);
  };

  // Edit Payment helper
  const handleOpenEditPayment = (payment: Payment) => {
    const inv = invoices.find((i) => i.id === payment.invoiceId);
    if (!inv) {
      showToast(tx('Linked invoice could not be found.', 'រកមិនឃើញវិក្កយបត្រដែលភ្ជាប់មកជាមួយទេ។'), 'error');
      return;
    }
    setPaymentSelectorInvoices(undefined);
    setEditingPayment(payment);
    setPaymentInvoice(inv);
  };

  // Delete Payment helper
  const handleDeletePayment = (paymentId: string) => {
    if (db.deletePayment(paymentId)) {
      refreshData();
      showToast(
        tx('Payment deleted and invoice balance updated.', 'បានលុបការបង់ប្រាក់ និងធ្វើបច្ចុប្បន្នភាពសមតុល្យវិក្កយបត្រ។'),
        'success'
      );
    }
  };

  // Open Client Approval Portal (/q/[token])
  const handleOpenClientQuotePortal = (publicShareId: string) => {
    setPublicQuoteShareId(publicShareId);
    setPublicInvoiceId(null);
    window.history.pushState({}, '', `/q/${encodeURIComponent(publicShareId)}`);
  };

  // Open Public Invoice View (/inv/[token])
  const handleOpenPublicInvoicePortal = (invoiceIdOrShareId: string) => {
    setPublicInvoiceId(invoiceIdOrShareId);
    setPublicQuoteShareId(null);
    window.history.pushState({}, '', `/inv/${encodeURIComponent(invoiceIdOrShareId)}`);
  };

  // Helper to retrieve client for document
  const getClientForDoc = (clientId: string): Client => {
    return (
      clients.find((c) => c.id === clientId) || {
        id: 'client_placeholder',
        businessId: business.id,
        name: 'Client',
        phone: '',
        email: '',
        createdAt: '',
      }
    );
  };

  // ==========================================
  // VIEW 19: PUBLIC CLIENT QUOTATION PORTAL
  // ==========================================
  if (publicQuoteShareId || currentView === 'public-quote') {
    const token = (publicQuoteShareId || '').toLowerCase();
    const publicQuote =
      quotes.find(
        (q) =>
          q.publicShareId.toLowerCase() === token ||
          q.id.toLowerCase() === token
      ) ||
      (!publicQuoteShareId ? activeQuote || quotes[0] : undefined);

    if (!publicQuote) {
      return (
        <div className="min-h-screen bg-slate-100 flex flex-col items-center justify-center p-6 text-center">
          <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-md max-w-md w-full">
            <h2 className="text-xl font-bold text-slate-900 mb-2">
              {tx('Quotation Not Found', 'រកមិនឃើញសម្រង់តម្លៃទេ')}
            </h2>
            <p className="text-xs text-slate-500 mb-6">
              {tx(
                'The quotation link you accessed might be expired or invalid.',
                'តំណសម្រង់តម្លៃដែលអ្នកបានបើកអាចផុតកំណត់ ឬមិនត្រឹមត្រូវ។'
              )}
            </p>
            <button
              type="button"
              onClick={() => {
                setPublicQuoteShareId(null);
                navigate(hasWorkspaceAccess ? 'dashboard' : 'landing');
              }}
              className="px-4 py-2 bg-indigo-600 text-white rounded-xl text-xs font-bold cursor-pointer"
            >
              {hasWorkspaceAccess
                ? tx('Go to Dashboard', 'ទៅផ្ទាំងគ្រប់គ្រង')
                : tx('Back to Home', 'ត្រឡប់ទៅទំព័រដើម')}
            </button>
          </div>
        </div>
      );
    }

    const publicClient: Client = getClientForDoc(publicQuote.clientId);

    return (
      <PublicQuoteView
        quotation={publicQuote}
        business={business}
        client={publicClient}
        initialLang={lang}
        onLanguageChange={setLang}
        onBackToApp={() => {
          setPublicQuoteShareId(null);
          navigate('quotes');
        }}
        onAcceptedOrDeclined={() => {
          refreshData();
        }}
      />
    );
  }

  // ==========================================
  // VIEW 20: PUBLIC INVOICE VIEW
  // ==========================================
  if (publicInvoiceId || currentView === 'public-invoice') {
    const token = (publicInvoiceId || '').toLowerCase();
    const inv =
      invoices.find(
        (i) =>
          i.publicShareId.toLowerCase() === token ||
          i.id.toLowerCase() === token
      ) ||
      (!publicInvoiceId ? activeInvoice || invoices[0] : undefined);

    if (!inv) {
      return (
        <div className="min-h-screen bg-slate-100 flex flex-col items-center justify-center p-6 text-center">
          <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-md max-w-md w-full">
            <h2 className="text-xl font-bold text-slate-900 mb-2">
              {tx('Invoice Not Found', 'រកមិនឃើញវិក្កយបត្រទេ')}
            </h2>
            <p className="text-xs text-slate-500 mb-6">
              {tx(
                'The requested invoice could not be loaded.',
                'មិនអាចផ្ទុកវិក្កយបត្រដែលបានស្នើសុំបានទេ។'
              )}
            </p>
            <button
              type="button"
              onClick={() => {
                setPublicInvoiceId(null);
                navigate(hasWorkspaceAccess ? 'dashboard' : 'landing');
              }}
              className="px-4 py-2 bg-indigo-600 text-white rounded-xl text-xs font-bold cursor-pointer"
            >
              {hasWorkspaceAccess
                ? tx('Go to Dashboard', 'ទៅផ្ទាំងគ្រប់គ្រង')
                : tx('Back to Home', 'ត្រឡប់ទៅទំព័រដើម')}
            </button>
          </div>
        </div>
      );
    }

    const client = getClientForDoc(inv.clientId);

    return (
      <PublicInvoiceView
        invoice={inv}
        business={business}
        client={client}
        initialLang={lang}
        onLanguageChange={setLang}
        onBackToApp={() => {
          setPublicInvoiceId(null);
          navigate('invoices');
        }}
        onPaymentRecorded={() => {
          refreshData();
        }}
      />
    );
  }

  // ==========================================
  // VIEW 1: LANDING PAGE
  // ==========================================
  if (currentView === 'landing') {
    return (
      <>
        <LandingPage
          business={business}
          lang={lang}
          hasWorkspaceAccess={hasWorkspaceAccess}
          onGetStarted={handleGetStarted}
          onLogin={() => {
            setAuthNotice('');
            navigate('login');
          }}
          onStartWorkspace={handleOpenWorkspace}
          onOpenCategories={openCategories}
          onSelectLanguage={setLang}
        />
        <ToastContainer toasts={toasts} onDismiss={dismissToast} />
      </>
    );
  }

  // ==========================================
  // VIEW 1B: ALL CATEGORIES PAGE
  // ==========================================
  if (currentView === 'categories') {
    return (
      <>
        <CategoriesPage
          initialCategory={selectedCategory}
          lang={lang}
          hasWorkspaceAccess={hasWorkspaceAccess}
          onSelectLanguage={setLang}
          onBackToLanding={() => navigate('landing')}
          onOpenWorkspace={handleOpenWorkspace}
          onGetStarted={handleGetStarted}
          onLogin={() => {
            setAuthNotice('');
            navigate('login');
          }}
        />
        <ToastContainer toasts={toasts} onDismiss={dismissToast} />
      </>
    );
  }

  // ==========================================
  // VIEW 2: LOGIN PAGE
  // ==========================================
  if (currentView === 'login') {
    return (
      <>
        <LoginPage
          lang={lang}
          notice={authNotice}
          onLoginSuccess={(email) => {
            activateSession();
            if (email && !business.email) {
              db.updateBusinessProfile({ email });
              refreshData();
            }
            setCurrentView('dashboard');
            window.location.hash = 'dashboard';
          }}
          onNavigateRegister={handleGetStarted}
          onNavigateLanding={() => {
            setAuthNotice('');
            navigate('landing');
          }}
          onSelectLanguage={setLang}
        />
        <ToastContainer toasts={toasts} onDismiss={dismissToast} />
      </>
    );
  }

  // ==========================================
  // VIEW 3: REGISTER PAGE
  // ==========================================
  if (currentView === 'register') {
    return (
      <>
        <RegisterPage
          lang={lang}
          onRegisterSuccess={(accountData) => {
            activateSession();
            db.updateBusinessProfile({
              ownerName: accountData.name,
              name: accountData.businessName,
              email: accountData.email,
              phone: accountData.phone,
              defaultCurrency: accountData.currency,
            });
            refreshData();
            navigate('onboarding');
          }}
          onSkipToOnboarding={() => {
            activateSession();
            navigate('onboarding');
          }}
          onNavigateLogin={() => {
            setAuthNotice('');
            navigate('login');
          }}
          onNavigateLanding={() => navigate('landing')}
          onSelectLanguage={setLang}
        />
        <ToastContainer toasts={toasts} onDismiss={dismissToast} />
      </>
    );
  }

  // ==========================================
  // VIEW 4: ONBOARDING WIZARD
  // ==========================================
  if (currentView === 'onboarding') {
    return (
      <>
        <OnboardingView
          initialBusiness={business}
          lang={lang}
          onSelectLanguage={setLang}
          onComplete={(updatedBusiness, selectedServices) => {
            activateSession();
            db.updateBusinessProfile(updatedBusiness);
            selectedServices.forEach((srv) => {
              if (srv.name && srv.defaultPrice) {
                db.createService({
                  name: srv.name,
                  description: tx('Standard service deliverable', 'កញ្ចប់សេវាកម្មស្តង់ដារ'),
                  defaultPrice: srv.defaultPrice,
                  currency: srv.currency || 'USD',
                  category: srv.category || tx('General', 'ទូទៅ'),
                });
              }
            });
            refreshData();
            navigate('dashboard');
          }}
          onSkipToDashboard={() => {
            activateSession();
            navigate('dashboard');
          }}
        />
        <ToastContainer toasts={toasts} onDismiss={dismissToast} />
      </>
    );
  }

  // Render-level Workspace Access Gate (blocks direct access without Sign Up, Sign In, or Get Started)
  if (!hasWorkspaceAccess) {
    return (
      <>
        <LoginPage
          lang={lang}
          notice={
            authNotice ||
            tx(
              'Please sign in, sign up, or click Get Started to access your dashboard.',
              'សូមចូលគណនី ចុះឈ្មោះ ឬចុច ចាប់ផ្តើមប្រើប្រាស់ ដើម្បីចូលទៅផ្ទាំងគ្រប់គ្រង។'
            )
          }
          onLoginSuccess={(email) => {
            activateSession();
            if (email && !business.email) {
              db.updateBusinessProfile({ email });
              refreshData();
            }
            setCurrentView('dashboard');
            window.location.hash = 'dashboard';
          }}
          onNavigateRegister={handleGetStarted}
          onNavigateLanding={() => {
            setAuthNotice('');
            navigate('landing');
          }}
          onSelectLanguage={setLang}
        />
        <ToastContainer toasts={toasts} onDismiss={dismissToast} />
      </>
    );
  }

  // ==========================================
  // AUTHENTICATED APP WORKSPACE (VIEWS 5 - 18)
  // ==========================================
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col antialiased selection:bg-indigo-500 selection:text-white">
      {/* Top Navigation */}
      <Navbar
        business={business}
        currentView={currentView}
        onNavigate={navigate}
        lang={lang}
        onLanguageChange={setLang}
        currencyMode={currencyMode}
        onCurrencyModeChange={setCurrencyMode}
        onCreateQuote={() => {
          setSelectedQuote(null);
          setCurrentView('create-quote');
        }}
        onCreateInvoice={() => {
          setSelectedInvoice(null);
          setCurrentView('create-invoice');
        }}
        onOpenSettings={() => navigate('settings')}
      />

      {/* Main Workspace Frame */}
      <div className="flex-1 flex max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 gap-8">
        {/* Left Desktop Sidebar */}
        <Sidebar
          currentView={currentView}
          onNavigate={navigate}
          lang={lang}
          quotesCount={quotes.length}
          invoicesCount={invoices.length}
          clientsCount={clients.length}
          servicesCount={services.length}
          paymentsCount={payments.length}
          onSignOut={revokeSession}
        />

        {/* Dynamic Main Workspace Content */}
        <main className="flex-1 min-w-0 pb-16 md:pb-6">
          {/* VIEW 5: DASHBOARD */}
          {currentView === 'dashboard' && (
            <DashboardView
              stats={stats}
              recentQuotes={quotes}
              recentInvoices={invoices}
              recentPayments={payments}
              clients={clients}
              business={business}
              lang={lang}
              onCreateQuote={() => {
                setSelectedQuote(null);
                setCurrentView('create-quote');
              }}
              onCreateInvoice={() => {
                setSelectedInvoice(null);
                setCurrentView('create-invoice');
              }}
              onAddClient={() => {
                setEditingClient(undefined);
                setIsClientModalOpen(true);
              }}
              onNavigateToQuotes={() => navigate('quotes')}
              onNavigateToInvoices={() => navigate('invoices')}
              onNavigateToPayments={() => navigate('payments')}
              onPreviewQuote={(q) => {
                setSelectedQuote(q);
                setCurrentView('preview-quote');
              }}
              onPreviewInvoice={(inv) => {
                setSelectedInvoice(inv);
                setCurrentView('preview-invoice');
              }}
              onRecordPayment={handleOpenRecordPayment}
            />
          )}

          {/* VIEW 6: QUOTES LIST */}
          {currentView === 'quotes' && (
            <QuoteList
              quotations={quotes}
              clients={clients}
              business={business}
              lang={lang}
              onCreateQuote={() => {
                setSelectedQuote(null);
                setCurrentView('create-quote');
              }}
              onPreviewQuote={(q) => {
                setSelectedQuote(q);
                setCurrentView('preview-quote');
              }}
              onEditQuote={(q) => {
                setSelectedQuote(q);
                setCurrentView('edit-quote');
              }}
              onDuplicateQuote={(id) => {
                const dup = db.duplicateQuotation(id);
                refreshData();
                  if (dup) {
                    setSelectedQuote(dup);
                    setCurrentView('edit-quote');
                    showToast(
                      tx(`Duplicated as ${dup.quoteNumber}`, `បានចម្លងជា ${dup.quoteNumber}`),
                      'success'
                    );
                  }
                }}
                onStatusChange={(id, status) => {
                  db.updateQuotationStatus(id, status);
                  refreshData();
                }}
                onDeleteQuote={(id) => {
                  db.deleteQuotation(id);
                  refreshData();
                  showToast(tx('Quotation deleted.', 'បានលុបសម្រង់តម្លៃ។'), 'info');
                }}
                onConvertToInvoice={handleConvertToInvoice}
                onOpenClientPortal={handleOpenClientQuotePortal}
                onNotify={showToast}
              />
          )}

          {/* VIEW 7: CREATE QUOTE & EDIT QUOTE */}
          {(currentView === 'create-quote' || currentView === 'edit-quote') && (
            <QuoteEditor
              key={activeQuote?.id || 'new-quote'}
              initialQuote={currentView === 'edit-quote' ? activeQuote || undefined : undefined}
              business={business}
              clients={clients}
              services={services}
              lang={lang}
              onSave={(savedQuote) => {
                setSelectedQuote(savedQuote);
                refreshData();
                setCurrentView('preview-quote');
                showToast(
                  tx(`Quotation ${savedQuote.quoteNumber} saved!`, `បានរក្សាទុកសម្រង់តម្លៃ ${savedQuote.quoteNumber}!`),
                  'success'
                );
              }}
              onCancel={() => navigate('quotes')}
              onQuickAddClient={() => {
                setEditingClient(undefined);
                setIsClientModalOpen(true);
              }}
            />
          )}

          {/* VIEW 8: QUOTE PREVIEW */}
          {currentView === 'preview-quote' && (
            activeQuote ? (
              <DocumentPreview
                document={activeQuote}
                business={business}
                client={getClientForDoc(activeQuote.clientId)}
                isInvoice={false}
                onBack={() => navigate('quotes')}
                onEdit={() => {
                  setSelectedQuote(activeQuote);
                  setCurrentView('edit-quote');
                }}
                onDuplicate={() => {
                  const dup = db.duplicateQuotation(activeQuote.id);
                  refreshData();
                  if (dup) {
                    setSelectedQuote(dup);
                    setCurrentView('edit-quote');
                    showToast(
                      tx(`Duplicated as ${dup.quoteNumber}`, `បានចម្លងជា ${dup.quoteNumber}`),
                      'success'
                    );
                  }
                }}
                onConvertToInvoice={handleConvertToInvoice}
                onOpenClientPortal={handleOpenClientQuotePortal}
                onTemplateChange={(tpl) => {
                  const updated = db.updateQuotation(activeQuote.id, { templateStyle: tpl });
                  setSelectedQuote(updated);
                  refreshData();
                }}
                onNotify={showToast}
                initialLang={lang}
              />
            ) : (
              <div className="text-center py-12">
                <p className="text-xs text-slate-500 mb-4">
                  {tx('No quote selected.', 'មិនទាន់មានសម្រង់តម្លៃត្រូវបានជ្រើសរើសទេ។')}
                </p>
                <button
                  type="button"
                  onClick={() => navigate('quotes')}
                  className="text-xs font-bold text-indigo-600 cursor-pointer"
                >
                  {tx('← Back to Quotes', '← ត្រឡប់ទៅសម្រង់តម្លៃ')}
                </button>
              </div>
            )
          )}

          {/* VIEW 9: INVOICES LIST */}
          {currentView === 'invoices' && (
            <InvoiceList
              invoices={invoices}
              clients={clients}
              business={business}
              lang={lang}
              onCreateInvoice={() => {
                setSelectedInvoice(null);
                setCurrentView('create-invoice');
              }}
              onPreviewInvoice={(inv) => {
                setSelectedInvoice(inv);
                setCurrentView('preview-invoice');
              }}
              onEditInvoice={(inv) => {
                setSelectedInvoice(inv);
                setCurrentView('edit-invoice');
              }}
              onDeleteInvoice={(id) => {
                db.deleteInvoice(id);
                refreshData();
                showToast(tx('Invoice deleted.', 'បានលុបវិក្កយបត្រ។'), 'info');
              }}
              onRecordPayment={handleOpenRecordPayment}
              onOpenPublicInvoicePortal={handleOpenPublicInvoicePortal}
              onNotify={showToast}
            />
          )}

          {/* VIEW 10: CREATE INVOICE & EDIT INVOICE */}
          {(currentView === 'create-invoice' || currentView === 'edit-invoice') && (
            <InvoiceEditor
              key={activeInvoice?.id || 'new-invoice'}
              initialInvoice={currentView === 'edit-invoice' ? activeInvoice || undefined : undefined}
              business={business}
              clients={clients}
              services={services}
              lang={lang}
              onSave={(savedInvoice) => {
                setSelectedInvoice(savedInvoice);
                refreshData();
                setCurrentView('preview-invoice');
                showToast(
                  tx(`Invoice ${savedInvoice.invoiceNumber} saved!`, `បានរក្សាទុកវិក្កយបត្រ ${savedInvoice.invoiceNumber}!`),
                  'success'
                );
              }}
              onCancel={() => navigate('invoices')}
              onQuickAddClient={() => {
                setEditingClient(undefined);
                setIsClientModalOpen(true);
              }}
            />
          )}

          {/* VIEW 11: INVOICE PREVIEW */}
          {currentView === 'preview-invoice' && (
            activeInvoice ? (
              <DocumentPreview
                document={activeInvoice}
                business={business}
                client={getClientForDoc(activeInvoice.clientId)}
                isInvoice={true}
                payments={payments.filter((p) => p.invoiceId === activeInvoice.id)}
                onBack={() => navigate('invoices')}
                onEdit={() => {
                  setSelectedInvoice(activeInvoice);
                  setCurrentView('edit-invoice');
                }}
                onRecordPayment={() => handleOpenRecordPayment(activeInvoice)}
                onEditPayment={handleOpenEditPayment}
                onDeletePayment={handleDeletePayment}
                onOpenClientPortal={handleOpenPublicInvoicePortal}
                onTemplateChange={(tpl) => {
                  const updated = db.updateInvoice(activeInvoice.id, { templateStyle: tpl });
                  setSelectedInvoice(updated);
                  refreshData();
                }}
                onNotify={showToast}
                initialLang={lang}
              />
            ) : (
              <div className="text-center py-12">
                <p className="text-xs text-slate-500 mb-4">
                  {tx('No invoice selected.', 'មិនទាន់មានវិក្កយបត្រត្រូវបានជ្រើសរើសទេ។')}
                </p>
                <button
                  type="button"
                  onClick={() => navigate('invoices')}
                  className="text-xs font-bold text-indigo-600 cursor-pointer"
                >
                  {tx('← Back to Invoices', '← ត្រឡប់ទៅវិក្កយបត្រ')}
                </button>
              </div>
            )
          )}

          {/* VIEW 12: CLIENTS LIST */}
          {currentView === 'clients' && (
            <ClientList
              clients={clients}
              business={business}
              lang={lang}
              onAddClient={() => {
                setEditingClient(undefined);
                setIsClientModalOpen(true);
              }}
              onEditClient={(client) => {
                setEditingClient(client);
                setIsClientModalOpen(true);
              }}
              onDeleteClient={(id) => {
                db.deleteClient(id);
                refreshData();
                showToast(tx('Client deleted.', 'បានលុបអតិថិជន។'), 'info');
              }}
              onViewClientDetail={(client) => {
                setDetailClient(client);
                setCurrentView('client-details');
              }}
              onCreateQuoteForClient={(clientId) => {
                const todayStr = new Date().toISOString().split('T')[0];
                const validStr = new Date(Date.now() + 14 * 86400000).toISOString().split('T')[0];
                const draftQuote = db.createQuotation({
                  clientId,
                  quoteNumber: db.getNextQuotationNumber(),
                  issueDate: todayStr,
                  validUntil: validStr,
                  items: [
                    {
                      id: `item_${Date.now()}`,
                      name: '',
                      quantity: 1,
                      unitPrice: 0,
                      amount: 0,
                    },
                  ],
                  subtotal: 0,
                  discount: 0,
                  discountType: 'fixed',
                  discountValue: 0,
                  tax: 0,
                  taxPercentage: 0,
                  total: 0,
                  currency: business.defaultCurrency,
                  khrExchangeRate: business.khrExchangeRate,
                  paymentTerms: business.defaultPaymentTerms || tx('Payment via ABA Bank', 'បង់ប្រាក់តាមធនាគារ ABA'),
                  notes: tx('Thank you for your business!', 'សូមអរគុណសម្រាប់ការគាំទ្ររបស់អ្នក!'),
                  status: 'draft',
                  templateStyle: business.defaultTemplate,
                });
                setSelectedQuote(draftQuote);
                setCurrentView('edit-quote');
              }}
            />
          )}

          {/* VIEW 13: CLIENT DETAILS */}
          {currentView === 'client-details' && (
            activeDetailClient || clients[0] ? (
              <ClientDetailsPage
                client={activeDetailClient || clients[0]}
                quotes={quotes.filter((q) => q.clientId === (activeDetailClient || clients[0]).id)}
                invoices={invoices.filter((i) => i.clientId === (activeDetailClient || clients[0]).id)}
                payments={payments.filter((p) => {
                  const inv = invoices.find((i) => i.id === p.invoiceId);
                  return inv && inv.clientId === (activeDetailClient || clients[0]).id;
                })}
                business={business}
                lang={lang}
                onBack={() => navigate('clients')}
                onEditClient={(c) => {
                  setEditingClient(c);
                  setIsClientModalOpen(true);
                }}
                onCreateQuote={(clientId) => {
                  const todayStr = new Date().toISOString().split('T')[0];
                  const validStr = new Date(Date.now() + 14 * 86400000).toISOString().split('T')[0];
                  const draftQuote = db.createQuotation({
                    clientId,
                    quoteNumber: db.getNextQuotationNumber(),
                    issueDate: todayStr,
                    validUntil: validStr,
                    items: [
                      {
                        id: `item_${Date.now()}`,
                        name: '',
                        quantity: 1,
                        unitPrice: 0,
                        amount: 0,
                      },
                    ],
                    subtotal: 0,
                    discount: 0,
                    discountType: 'fixed',
                    discountValue: 0,
                    tax: 0,
                    taxPercentage: 0,
                    total: 0,
                    currency: business.defaultCurrency,
                    khrExchangeRate: business.khrExchangeRate,
                    paymentTerms: business.defaultPaymentTerms || tx('Payment via ABA Bank', 'បង់ប្រាក់តាមធនាគារ ABA'),
                    notes: tx('Thank you for your business!', 'សូមអរគុណសម្រាប់ការគាំទ្ររបស់អ្នក!'),
                    status: 'draft',
                    templateStyle: business.defaultTemplate,
                  });
                  setSelectedQuote(draftQuote);
                  setCurrentView('edit-quote');
                }}
                onCreateInvoice={(clientId) => {
                  const todayStr = new Date().toISOString().split('T')[0];
                  const dueStr = new Date(Date.now() + 14 * 86400000).toISOString().split('T')[0];
                  const draftInv = db.createInvoice({
                    clientId,
                    invoiceNumber: db.getNextInvoiceNumber(),
                    issueDate: todayStr,
                    dueDate: dueStr,
                    items: [
                      {
                        id: `item_${Date.now()}`,
                        name: '',
                        quantity: 1,
                        unitPrice: 0,
                        amount: 0,
                      },
                    ],
                    subtotal: 0,
                    discount: 0,
                    discountType: 'fixed',
                    discountValue: 0,
                    tax: 0,
                    taxPercentage: 0,
                    total: 0,
                    currency: business.defaultCurrency,
                    khrExchangeRate: business.khrExchangeRate,
                    paymentTerms: business.defaultPaymentTerms || tx('Payment via ABA Bank', 'បង់ប្រាក់តាមធនាគារ ABA'),
                    notes: tx('Thank you for working with us!', 'សូមអរគុណសម្រាប់ការសហការជាមួយយើង!'),
                    status: 'unpaid',
                    templateStyle: business.defaultTemplate,
                  });
                  setSelectedInvoice(draftInv);
                  setCurrentView('edit-invoice');
                }}
                onPreviewQuote={(q) => {
                  setSelectedQuote(q);
                  setCurrentView('preview-quote');
                }}
                onPreviewInvoice={(inv) => {
                  setSelectedInvoice(inv);
                  setCurrentView('preview-invoice');
                }}
                onRecordPayment={handleOpenRecordPayment}
              />
            ) : (
              <div className="text-center py-12">
                <p className="text-xs text-slate-500 mb-4">
                  {tx('No clients available.', 'មិនទាន់មានអតិថិជននៅឡើយទេ។')}
                </p>
                <button
                  type="button"
                  onClick={() => navigate('clients')}
                  className="text-xs font-bold text-indigo-600 cursor-pointer"
                >
                  {tx('← Go to Clients', '← ទៅបញ្ជីអតិថិជន')}
                </button>
              </div>
            )
          )}

          {/* VIEW 14: SERVICES */}
          {currentView === 'services' && (
            <ServiceList
              services={services}
              business={business}
              lang={lang}
              onAddService={() => {
                setEditingService(undefined);
                setIsServiceModalOpen(true);
              }}
              onEditService={(service) => {
                setEditingService(service);
                setIsServiceModalOpen(true);
              }}
              onDeleteService={(id) => {
                db.deleteService(id);
                refreshData();
                showToast(tx('Service package deleted.', 'បានលុបកញ្ចប់សេវាកម្ម។'), 'info');
              }}
              onAddToQuote={(service) => {
                const defaultClient = clients[0];
                if (!defaultClient) {
                  showToast(
                    tx(
                      'Create a client first before starting a quote.',
                      'សូមបង្កើតអតិថិជនជាមុនសិន មុនពេលបង្កើតសម្រង់តម្លៃ។'
                    ),
                    'info'
                  );
                  setEditingClient(undefined);
                  setIsClientModalOpen(true);
                  return;
                }
                const todayStr = new Date().toISOString().split('T')[0];
                const validStr = new Date(Date.now() + 14 * 86400000).toISOString().split('T')[0];
                const draftQuote = db.createQuotation({
                  clientId: defaultClient.id,
                  quoteNumber: db.getNextQuotationNumber(),
                  issueDate: todayStr,
                  validUntil: validStr,
                  items: [
                    {
                      id: `item_${Date.now()}`,
                      serviceId: service.id,
                      name: service.name,
                      description: service.description || '',
                      quantity: 1,
                      unitPrice: service.defaultPrice,
                      amount: service.defaultPrice,
                    },
                  ],
                  subtotal: service.defaultPrice,
                  discount: 0,
                  discountType: 'fixed',
                  discountValue: 0,
                  tax: 0,
                  taxPercentage: 0,
                  total: service.defaultPrice,
                  currency: business.defaultCurrency,
                  khrExchangeRate: business.khrExchangeRate,
                  paymentTerms: business.defaultPaymentTerms || tx('Payment via ABA Bank', 'បង់ប្រាក់តាមធនាគារ ABA'),
                  notes: tx('Thank you for your business!', 'សូមអរគុណសម្រាប់ការគាំទ្ររបស់អ្នក!'),
                  status: 'draft',
                  templateStyle: business.defaultTemplate,
                });
                setSelectedQuote(draftQuote);
                setCurrentView('edit-quote');
                showToast(
                  tx(
                    `Added "${service.name}" to new draft quote.`,
                    `បានបន្ថែម "${service.name}" ទៅក្នុងព្រាងសម្រង់តម្លៃថ្មី។`
                  ),
                  'success'
                );
              }}
            />
          )}

          {/* VIEW 15: PAYMENTS */}
          {currentView === 'payments' && (
            <PaymentsView
              payments={payments}
              invoices={invoices}
              clients={clients}
              business={business}
              lang={lang}
              onRecordPayment={() => {
                const unpaidInvoices = invoices.filter((i) => i.outstandingBalance > 0);
                if (unpaidInvoices.length > 0) {
                  setEditingPayment(null);
                  setPaymentSelectorInvoices(unpaidInvoices);
                  setPaymentInvoice(unpaidInvoices[0]);
                } else {
                  showToast(
                    tx(
                      'All current invoices are already fully paid!',
                      'វិក្កយបត្របច្ចុប្បន្នទាំងអស់ត្រូវបានបង់ប្រាក់ពេញលេញរួចហើយ!'
                    ),
                    'info'
                  );
                }
              }}
              onEditPayment={handleOpenEditPayment}
              onDeletePayment={handleDeletePayment}
              onViewInvoice={(inv) => {
                setSelectedInvoice(inv);
                setCurrentView('preview-invoice');
              }}
            />
          )}

          {/* VIEW 16: TEMPLATES */}
          {currentView === 'templates' && (
            <TemplatesView
              business={business}
              lang={lang}
              onUpdateBusiness={(updates) => {
                db.updateBusinessProfile(updates);
                refreshData();
                showToast(tx('Default template updated!', 'បានធ្វើបច្ចុប្បន្នភាពគំរូលំនាំដើម!'), 'success');
              }}
            />
          )}

          {/* VIEW 17: SETTINGS */}
          {currentView === 'settings' && (
            <SettingsView
              business={business}
              lang={lang}
              onUpdateBusiness={(updated) => {
                db.updateBusinessProfile(updated);
                refreshData();
                showToast(tx('Settings saved!', 'បានរក្សាទុកការកំណត់!'), 'success');
              }}
              onResetData={() => {
                db.resetWorkspace();
                try {
                  localStorage.removeItem(SESSION_KEY);
                } catch {
                  // Ignore storage errors
                }
                setHasWorkspaceAccess(false);
                setAuthNotice('');
                refreshData();
                navigate('landing');
                showToast(tx('All workspace data cleared.', 'បានសម្អាតទិន្នន័យកន្លែងធ្វើការទាំងអស់។'), 'info');
              }}
            />
          )}

          {/* VIEW 18: BUSINESS PROFILE */}
          {currentView === 'business-profile' && (
            <BusinessProfileView
              business={business}
              lang={lang}
              onUpdateBusiness={(updated) => {
                db.updateBusinessProfile(updated);
                refreshData();
                showToast(tx('Business profile saved!', 'បានរក្សាទុកព័ត៌មានអាជីវកម្ម!'), 'success');
              }}
            />
          )}
        </main>
      </div>

      {/* Mobile Bottom Navigation */}
      <MobileNav
        currentView={currentView}
        onNavigate={navigate}
        lang={lang}
      />

      {/* Global Modals */}
      <ClientModal
        isOpen={isClientModalOpen}
        onClose={() => {
          setIsClientModalOpen(false);
          setEditingClient(undefined);
        }}
        client={editingClient}
        lang={lang}
        onSaved={(savedClient) => {
          refreshData();
          showToast(
            tx(`Client "${savedClient.name}" saved!`, `បានរក្សាទុកអតិថិជន "${savedClient.name}"!`),
            'success'
          );
        }}
      />

      <ServiceModal
        isOpen={isServiceModalOpen}
        onClose={() => {
          setIsServiceModalOpen(false);
          setEditingService(undefined);
        }}
        service={editingService}
        business={business}
        lang={lang}
        onSaved={(savedService) => {
          refreshData();
          showToast(
            tx(`Service "${savedService.name}" saved!`, `បានរក្សាទុកសេវាកម្ម "${savedService.name}"!`),
            'success'
          );
        }}
      />

      <RecordPaymentModal
        isOpen={!!activePaymentInvoice}
        onClose={() => {
          setPaymentInvoice(null);
          setEditingPayment(null);
          setPaymentSelectorInvoices(undefined);
        }}
        invoice={activePaymentInvoice}
        availableInvoices={paymentSelectorInvoices}
        editingPayment={editingPayment}
        business={business}
        lang={lang}
        onSelectInvoice={(picked) => setPaymentInvoice(picked)}
        onPaymentRecorded={() => {
          refreshData();
          showToast(
            editingPayment
              ? tx('Payment updated!', 'បានធ្វើបច្ចុប្បន្នភាពការបង់ប្រាក់!')
              : tx('Payment recorded!', 'បានកត់ត្រាការបង់ប្រាក់!'),
            'success'
          );
        }}
      />

      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}
