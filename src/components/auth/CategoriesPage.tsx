import React, { useState, useEffect } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  CreditCard,
  FileDown,
  FileText,
  Globe2,
  LayoutGrid,
  Lock,
  Receipt,
  Send,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Zap,
} from 'lucide-react';
import { LandingCategory, Language } from '../../types';

interface CategoriesPageProps {
  initialCategory?: LandingCategory;
  lang: Language;
  hasWorkspaceAccess: boolean;
  onSelectLanguage: (l: Language) => void;
  onBackToLanding: () => void;
  onOpenWorkspace: () => void;
  onGetStarted: () => void;
  onLogin: () => void;
}

const CATEGORY_TABS: Array<{ id: LandingCategory; label: string }> = [
  { id: 'all', label: 'All Categories' },
  { id: 'features', label: 'Features' },
  { id: 'preview', label: 'Interactive Preview' },
  { id: 'banks', label: 'Supported Banks' },
  { id: 'pricing', label: 'Pricing' },
];

export const CategoriesPage: React.FC<CategoriesPageProps> = ({
  initialCategory = 'all',
  lang,
  hasWorkspaceAccess,
  onSelectLanguage,
  onBackToLanding,
  onOpenWorkspace,
  onGetStarted,
  onLogin,
}) => {
  const [activeCategory, setActiveCategory] = useState<LandingCategory>(initialCategory);
  const [previewDocType, setPreviewDocType] = useState<'quote' | 'invoice'>('quote');

  useEffect(() => {
    setActiveCategory(initialCategory);
  }, [initialCategory]);

  const showFeatures = activeCategory === 'all' || activeCategory === 'features';
  const showPreview = activeCategory === 'all' || activeCategory === 'preview';
  const showBanks = activeCategory === 'all' || activeCategory === 'banks';
  const showPricing = activeCategory === 'all' || activeCategory === 'pricing';

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col selection:bg-indigo-500 selection:text-white">
      {/* Top Navigation */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onBackToLanding}
              className="flex items-center gap-2.5 text-left group cursor-pointer"
            >
              <div className="w-9 h-9 rounded-xl bg-indigo-600 flex items-center justify-center text-white font-black text-base shadow-sm shadow-indigo-200">
                Q
              </div>
              <div>
                <div className="font-black text-sm tracking-tight text-slate-900 group-hover:text-indigo-600 transition-colors">
                  QuoteMe
                </div>
                <div className="text-[10px] text-slate-400 font-medium">All Categories</div>
              </div>
            </button>
          </div>

          <div className="hidden lg:flex items-center gap-1 bg-slate-100 p-1 rounded-xl border border-slate-200">
            {CATEGORY_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveCategory(tab.id)}
                className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                  activeCategory === tab.id
                    ? 'bg-white text-indigo-700 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <div className="hidden sm:flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200">
              <button
                type="button"
                onClick={() => onSelectLanguage('en')}
                className={`px-2 py-1 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                  lang === 'en' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => onSelectLanguage('km')}
                className={`px-2 py-1 text-xs font-bold rounded-lg font-kantumruy transition-all cursor-pointer ${
                  lang === 'km' ? 'bg-white text-indigo-700 shadow-xs' : 'text-slate-500'
                }`}
              >
                ខ្មែរ
              </button>
            </div>

            {!hasWorkspaceAccess && (
              <button
                type="button"
                onClick={onLogin}
                className="px-3 py-2 text-xs font-bold text-slate-700 hover:text-indigo-600 hover:bg-slate-100 rounded-xl transition-colors cursor-pointer"
              >
                Sign In
              </button>
            )}

            <button
              type="button"
              onClick={onOpenWorkspace}
              className="px-3.5 py-2 text-xs font-bold text-slate-800 bg-white hover:bg-slate-100 border border-slate-300 rounded-xl transition-all flex items-center gap-1.5 cursor-pointer"
            >
              {!hasWorkspaceAccess && <Lock className="w-3.5 h-3.5 text-indigo-600" />}
              <span>Open Workspace</span>
            </button>

            <button
              type="button"
              onClick={onGetStarted}
              className="px-4 py-2 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl shadow-sm shadow-indigo-200 transition-all active:scale-95 cursor-pointer"
            >
              Get Started Free
            </button>
          </div>
        </div>
      </header>

      {/* Page Hero Banner */}
      <section className="bg-white border-b border-slate-200 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <button
                type="button"
                onClick={onBackToLanding}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-600 hover:text-indigo-800 cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back to Home</span>
              </button>
              <div className="flex items-center gap-2">
                <LayoutGrid className="w-5 h-5 text-indigo-600" />
                <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                  {CATEGORY_TABS.find((t) => t.id === activeCategory)?.label || 'All Categories'}
                </h1>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Explore everything QuoteMe offers for quotations, invoices, payment tracking, 1-page A4 exports, and pricing. Sign up, sign in, or click Get Started to unlock your workspace dashboard.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={onOpenWorkspace}
                className="px-5 py-3 text-xs sm:text-sm font-bold text-slate-800 bg-slate-100 hover:bg-slate-200 border border-slate-300 rounded-xl transition-all flex items-center gap-2 cursor-pointer"
              >
                {!hasWorkspaceAccess && <Lock className="w-4 h-4 text-indigo-600" />}
                <span>Open Workspace</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={onGetStarted}
                className="px-5 py-3 text-xs sm:text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl shadow-md shadow-indigo-200 transition-all flex items-center gap-2 active:scale-95 cursor-pointer"
              >
                <Sparkles className="w-4 h-4" />
                <span>Get Started Free</span>
              </button>
            </div>
          </div>

          {/* Mobile/Tablet Category Filter Pills */}
          <div className="flex lg:hidden flex-wrap gap-2 pt-2">
            {CATEGORY_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveCategory(tab.id)}
                className={`px-3.5 py-2 text-xs font-bold rounded-xl border transition-all cursor-pointer ${
                  activeCategory === tab.id
                    ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs'
                    : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Main Content Sections */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-12 space-y-16">
        {/* CATEGORY 1: FEATURES */}
        {showFeatures && (
          <section className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 pb-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
                  Category 01 • Features
                </span>
                <h2 className="text-2xl font-extrabold text-slate-900 mt-1">
                  Complete Quotation, Invoice & Payment Suite
                </h2>
              </div>
              <button
                type="button"
                onClick={onOpenWorkspace}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-indigo-700 bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 rounded-xl transition-colors cursor-pointer self-start sm:self-auto"
              >
                <span>Open Workspace</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-3">
                <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
                  <Zap className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-slate-900">60-Second Quotation Builder</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Create itemized quotes with auto-generated numbering (QUO-2026-001), discounts, tax calculations, and reusable service packages.
                </p>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                  <FileDown className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-slate-900">1-Page A4 PDF & Image Export</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Download crisp single-page A4 PDF or PNG documents in Minimal, Creator, or Professional agency layouts ready for print or chat.
                </p>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-3">
                <div className="w-10 h-10 rounded-xl bg-violet-50 text-violet-600 flex items-center justify-center">
                  <Globe2 className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-slate-900">Bilingual EN / ខ្មែរ & Dual Currency</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Switch between English and Khmer labels seamlessly while displaying USD and KHR totals side-by-side at your exchange rate.
                </p>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-3">
                <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
                  <Receipt className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-slate-900">1-Click Convert Quote to Invoice</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Turn approved quotations into numbered invoices (INV-2026-001) in one click while keeping full quotation lineage intact.
                </p>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-3">
                <div className="w-10 h-10 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-slate-900">Online Client Approval Portal</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Share private /q/ links so clients can review scope, accept with digital signature, or decline without seeing your private dashboard.
                </p>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-3">
                <div className="w-10 h-10 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center">
                  <Send className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-slate-900">Direct Telegram & Messenger Share</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Forward quote or invoice links directly to Telegram or Messenger, or track multi-installment partial payments in real time.
                </p>
              </div>
            </div>
          </section>
        )}

        {/* CATEGORY 2: INTERACTIVE PREVIEW */}
        {showPreview && (
          <section className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 pb-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
                  Category 02 • Interactive Preview
                </span>
                <h2 className="text-2xl font-extrabold text-slate-900 mt-1">
                  Inspect Quotation & Invoice Workflows
                </h2>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex items-center bg-white p-1 rounded-xl border border-slate-200">
                  <button
                    type="button"
                    onClick={() => setPreviewDocType('quote')}
                    className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer flex items-center gap-1.5 ${
                      previewDocType === 'quote'
                        ? 'bg-indigo-600 text-white'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span>Quotation</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setPreviewDocType('invoice')}
                    className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer flex items-center gap-1.5 ${
                      previewDocType === 'invoice'
                        ? 'bg-emerald-600 text-white'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <Receipt className="w-3.5 h-3.5" />
                    <span>Invoice</span>
                  </button>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 bg-slate-50 rounded-2xl border border-slate-200 p-6 space-y-4">
                <div className="flex items-start justify-between border-b border-slate-200 pb-4">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-600">
                      {previewDocType === 'quote' ? 'SAMPLE QUOTATION LAYOUT' : 'SAMPLE INVOICE LAYOUT'}
                    </span>
                    <h3 className="text-base font-black text-slate-900 mt-0.5">Your Studio / Agency</h3>
                    <p className="text-xs text-slate-500">Client: Partner Brand Co., Ltd.</p>
                  </div>
                  <div className="text-right">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-indigo-50 text-indigo-700 border border-indigo-200 font-mono">
                      {previewDocType === 'quote' ? 'QUO-2026-001' : 'INV-2026-001'}
                    </span>
                    <div className="text-[11px] text-slate-400 mt-1">
                      {previewDocType === 'quote' ? 'Status: Sent / Viewed' : 'Status: Partially Paid'}
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs p-3 rounded-xl bg-white border border-slate-200">
                    <div>
                      <div className="font-bold text-slate-800">1x Brand Production Package</div>
                      <div className="text-[11px] text-slate-500">Concept, shooting, editing & master export</div>
                    </div>
                    <span className="font-mono font-bold text-slate-900">$850.00</span>
                  </div>
                  <div className="flex items-center justify-between text-xs p-3 rounded-xl bg-white border border-slate-200">
                    <div>
                      <div className="font-bold text-slate-800">2x Social Campaign Assets</div>
                      <div className="text-[11px] text-slate-500">Vertical deliverables & revisions</div>
                    </div>
                    <span className="font-mono font-bold text-slate-900">$400.00</span>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-slate-900 text-white flex items-center justify-between">
                  <div>
                    <div className="text-[10px] uppercase tracking-wider text-indigo-300 font-bold">
                      {previewDocType === 'quote' ? 'Grand Total' : 'Balance Due ($500 Paid)'}
                    </div>
                    <div className="text-xs text-slate-300">1 USD = 4,100 KHR</div>
                  </div>
                  <div className="text-right font-mono">
                    <div className="text-lg font-black">
                      {previewDocType === 'quote' ? '$1,250.00' : '$750.00'}
                    </div>
                    <div className="text-xs text-indigo-300">
                      {previewDocType === 'quote' ? '5,125,000 ៛' : '3,075,000 ៛'}
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 space-y-5">
                <h3 className="text-xl font-extrabold text-slate-900">
                  {previewDocType === 'quote'
                    ? 'From Draft Quote to Signed Client Approval'
                    : 'Track Partial Payments & Outstanding Balances'}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {previewDocType === 'quote'
                    ? 'Customize prefixes, pick from 3 agency-grade A4 templates, share a client link via Telegram or Messenger, and convert accepted quotes into invoices with one click.'
                    : 'Record multiple installment payments across ABA Bank, ACLEDA, Wing, TrueMoney, Cash, or custom methods. Invoice statuses and dashboard revenue update automatically.'}
                </p>
                <div className="flex flex-wrap gap-3 pt-1">
                  <button
                    type="button"
                    onClick={onOpenWorkspace}
                    className="px-5 py-3 text-xs font-bold text-white bg-slate-900 hover:bg-indigo-600 rounded-xl transition-all flex items-center gap-2 cursor-pointer"
                  >
                    <span>Open Workspace</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={onGetStarted}
                    className="px-5 py-3 text-xs font-bold text-indigo-700 bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 rounded-xl transition-all cursor-pointer"
                  >
                    Get Started Free
                  </button>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* CATEGORY 3: SUPPORTED BANKS */}
        {showBanks && (
          <section className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 pb-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
                  Category 03 • Supported Banks & Payment Methods
                </span>
                <h2 className="text-2xl font-extrabold text-slate-900 mt-1">
                  Built for Cambodian & International Transfers
                </h2>
              </div>
              <button
                type="button"
                onClick={onOpenWorkspace}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-indigo-700 bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 rounded-xl transition-colors cursor-pointer self-start sm:self-auto"
              >
                <span>Open Workspace</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                { badge: 'ABA', color: 'bg-blue-900', name: 'ABA Bank', desc: 'Display your ABA account details on every document and log ABA transfer references.' },
                { badge: 'AC', color: 'bg-blue-700', name: 'ACLEDA Bank', desc: 'Accept ACLEDA ToanChet bank transfers and track installment receipts.' },
                { badge: 'W', color: 'bg-lime-600', name: 'Wing Bank', desc: 'Record Wing mobile wallet or bank settlements with reference IDs.' },
                { badge: 'TM', color: 'bg-orange-500', name: 'TrueMoney', desc: 'Track TrueMoney transfers and local cash agent deposits easily.' },
                { badge: 'BK', color: 'bg-amber-500', name: 'Bank Transfer / Bakong', desc: 'Include your bank account instructions directly on invoices and quotes.' },
                { badge: 'C', color: 'bg-emerald-600', name: 'Cash & Custom Methods', desc: 'Log cash receipts or add your own custom payment methods per invoice.' },
              ].map((bank) => (
                <div
                  key={bank.name}
                  className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-2.5"
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`w-9 h-9 rounded-xl ${bank.color} text-white font-black flex items-center justify-center text-xs shrink-0`}
                    >
                      {bank.badge}
                    </span>
                    <h3 className="font-bold text-sm text-slate-900">{bank.name}</h3>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">{bank.desc}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* CATEGORY 4: PRICING */}
        {showPricing && (
          <section className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 pb-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
                  Category 04 • Pricing
                </span>
                <h2 className="text-2xl font-extrabold text-slate-900 mt-1">
                  Simple Plans for Freelancers & Studios
                </h2>
              </div>
              <button
                type="button"
                onClick={onOpenWorkspace}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-indigo-700 bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 rounded-xl transition-colors cursor-pointer self-start sm:self-auto"
              >
                <span>Open Workspace</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
              <div className="bg-white p-7 rounded-3xl border border-slate-200 flex flex-col justify-between space-y-6 shadow-xs">
                <div className="space-y-4">
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-slate-100 text-slate-700">
                    Starter Freelancer
                  </span>
                  <div>
                    <div className="text-3xl font-black text-slate-900">
                      $0 <span className="text-xs text-slate-500 font-normal">/ month</span>
                    </div>
                    <p className="text-xs text-slate-500 mt-1">
                      Perfect for solo freelancers and creators getting started.
                    </p>
                  </div>
                  <ul className="space-y-2.5 text-xs text-slate-700">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Quotations, invoices & payment tracking
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" /> 1-Page A4 PDF & Image export
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Dual USD & KHR currency display
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Client digital approval portal
                    </li>
                  </ul>
                </div>
                <div className="flex flex-col sm:flex-row gap-2">
                  <button
                    type="button"
                    onClick={onGetStarted}
                    className="flex-1 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold transition-colors cursor-pointer"
                  >
                    Get Started Free
                  </button>
                  <button
                    type="button"
                    onClick={onOpenWorkspace}
                    className="flex-1 py-3 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl text-xs font-bold transition-colors cursor-pointer"
                  >
                    Open Workspace
                  </button>
                </div>
              </div>

              <div className="bg-gradient-to-b from-indigo-900 to-slate-900 text-white p-7 rounded-3xl border border-indigo-700 shadow-xl flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-indigo-800 text-indigo-200">
                    Creator Agency Pro
                  </span>
                  <div>
                    <div className="text-3xl font-black text-white">
                      $12 <span className="text-xs text-indigo-300 font-normal">/ month (or 49,000 ៛)</span>
                    </div>
                    <p className="text-xs text-indigo-200 mt-1">
                      For active production studios, agencies, and growing teams.
                    </p>
                  </div>
                  <ul className="space-y-2.5 text-xs text-indigo-100">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Unlimited quotes, invoices & clients
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Custom logo & brand identity
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Minimal, Creator & Professional templates
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Priority support in Phnom Penh
                    </li>
                  </ul>
                </div>
                <div className="flex flex-col sm:flex-row gap-2">
                  <button
                    type="button"
                    onClick={onGetStarted}
                    className="flex-1 py-3 bg-indigo-500 hover:bg-indigo-400 text-white rounded-xl text-xs font-bold transition-all cursor-pointer"
                  >
                    Start Free Trial
                  </button>
                  <button
                    type="button"
                    onClick={onOpenWorkspace}
                    className="flex-1 py-3 bg-white/10 hover:bg-white/20 text-white rounded-xl text-xs font-bold transition-colors cursor-pointer"
                  >
                    Open Workspace
                  </button>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Bottom Direct Workspace Banner */}
        <section className="bg-slate-900 text-white rounded-3xl p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-lg">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-indigo-300 text-xs font-bold uppercase tracking-wider">
              <TrendingUp className="w-4 h-4" />
              <span>Ready to begin?</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black">
              {hasWorkspaceAccess
                ? 'Your workspace is unlocked and ready'
                : 'Sign up, sign in, or click Get Started to open your dashboard'}
            </h2>
            <p className="text-xs text-slate-300 max-w-xl">
              Manage clients, bilingual quotes, invoices, and multi-method payment histories from one clean dashboard.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenWorkspace}
              className="px-5 py-3 text-xs font-bold text-slate-900 bg-white hover:bg-slate-100 rounded-xl transition-all flex items-center gap-2 cursor-pointer"
            >
              {!hasWorkspaceAccess && <Lock className="w-3.5 h-3.5 text-indigo-600" />}
              <span>Open Workspace</span>
            </button>
            <button
              type="button"
              onClick={onGetStarted}
              className="px-5 py-3 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-500 rounded-xl transition-all flex items-center gap-2 cursor-pointer"
            >
              <span>Get Started Free</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </section>
      </main>
    </div>
  );
};
