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
import { pickLang } from '../../services/i18n';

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
  const t = (en: string, km: string) => pickLang(lang, en, km);
  const [activeCategory, setActiveCategory] = useState<LandingCategory>(initialCategory);
  const [previewDocType, setPreviewDocType] = useState<'quote' | 'invoice'>('quote');

  useEffect(() => {
    setActiveCategory(initialCategory);
  }, [initialCategory]);

  const categoryTabs: Array<{ id: LandingCategory; label: string }> = [
    { id: 'all', label: t('All Categories', 'ប្រភេទទាំងអស់') },
    { id: 'features', label: t('Features', 'មុខងារសំខាន់ៗ') },
    { id: 'preview', label: t('Interactive Preview', 'មើលគំរូសាកល្បង') },
    { id: 'banks', label: t('Supported Banks', 'ធនាគារដែលគាំទ្រ') },
    { id: 'pricing', label: t('Pricing', 'តម្លៃសេវាកម្ម') },
  ];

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
                <div className="text-[10px] text-slate-400 font-medium">{t('All Categories', 'ប្រភេទទាំងអស់')}</div>
              </div>
            </button>
          </div>

          <div className="hidden lg:flex items-center gap-1 bg-slate-100 p-1 rounded-xl border border-slate-200">
            {categoryTabs.map((tab) => (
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
                {t('Sign In', 'ចូលគណនី')}
              </button>
            )}

            <button
              type="button"
              onClick={onOpenWorkspace}
              className="px-3.5 py-2 text-xs font-bold text-slate-800 bg-white hover:bg-slate-100 border border-slate-300 rounded-xl transition-all flex items-center gap-1.5 cursor-pointer"
            >
              {!hasWorkspaceAccess && <Lock className="w-3.5 h-3.5 text-indigo-600" />}
              <span>{t('Open Workspace', 'បើកកន្លែងការងារ')}</span>
            </button>

            <button
              type="button"
              onClick={onGetStarted}
              className="px-4 py-2 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl shadow-sm shadow-indigo-200 transition-all active:scale-95 cursor-pointer"
            >
              {t('Get Started Free', 'ចាប់ផ្តើមដោយឥតគិតថ្លៃ')}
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
                <span>{t('Back to Home', 'ត្រឡប់ទៅទំព័រដើម')}</span>
              </button>
              <div className="flex items-center gap-2">
                <LayoutGrid className="w-5 h-5 text-indigo-600" />
                <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                  {categoryTabs.find((tab) => tab.id === activeCategory)?.label || t('All Categories', 'ប្រភេទទាំងអស់')}
                </h1>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {t(
                  'Explore everything QuoteMe offers for quotations, invoices, payment tracking, 1-page A4 exports, and pricing. Sign up, sign in, or click Get Started to unlock your workspace dashboard.',
                  'ស្វែងយល់ពីមុខងារទាំងអស់របស់ QuoteMe សម្រាប់សម្រង់តម្លៃ វិក្កយបត្រ ការតាមដានការទូទាត់ ការនាំចេញ A4 ១ទំព័រ និងតម្លៃសេវាកម្ម។ សូមចុះឈ្មោះ ចូលគណនី ឬចុច ចាប់ផ្តើម ដើម្បីបើកផ្ទាំងគ្រប់គ្រង។'
                )}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={onOpenWorkspace}
                className="px-5 py-3 text-xs sm:text-sm font-bold text-slate-800 bg-slate-100 hover:bg-slate-200 border border-slate-300 rounded-xl transition-all flex items-center gap-2 cursor-pointer"
              >
                {!hasWorkspaceAccess && <Lock className="w-4 h-4 text-indigo-600" />}
                <span>{t('Open Workspace', 'បើកកន្លែងការងារ')}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={onGetStarted}
                className="px-5 py-3 text-xs sm:text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl shadow-md shadow-indigo-200 transition-all flex items-center gap-2 active:scale-95 cursor-pointer"
              >
                <Sparkles className="w-4 h-4" />
                <span>{t('Get Started Free', 'ចាប់ផ្តើមដោយឥតគិតថ្លៃ')}</span>
              </button>
            </div>
          </div>

          {/* Mobile/Tablet Category Filter Pills */}
          <div className="flex lg:hidden flex-wrap gap-2 pt-2">
            {categoryTabs.map((tab) => (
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
                  {t('Category 01 • Features', 'ប្រភេទ ០១ • មុខងារសំខាន់ៗ')}
                </span>
                <h2 className="text-2xl font-extrabold text-slate-900 mt-1">
                  {t('Complete Quotation, Invoice & Payment Suite', 'ប្រព័ន្ធសម្រង់តម្លៃ វិក្កយបត្រ និងការទូទាត់ពេញលេញ')}
                </h2>
              </div>
              <button
                type="button"
                onClick={onOpenWorkspace}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-indigo-700 bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 rounded-xl transition-colors cursor-pointer self-start sm:self-auto"
              >
                <span>{t('Open Workspace', 'បើកកន្លែងការងារ')}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-3">
                <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
                  <Zap className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-slate-900">{t('60-Second Quotation Builder', 'បង្កើតសម្រង់តម្លៃក្នុង ៦០ វិនាទី')}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {t('Create itemized quotes with auto-generated numbering (QUO-2026-001), discounts, tax calculations, and reusable service packages.', 'បង្កើតសម្រង់តម្លៃដោយមានលេខកូដស្វ័យប្រវត្តិ (QUO-2026-001) ការបញ្ចុះតម្លៃ ពន្ធ និងកញ្ចប់សេវាកម្មប្រើឡើងវិញបាន។')}
                </p>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                  <FileDown className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-slate-900">{t('1-Page A4 PDF & Image Export', 'នាំចេញ PDF និងរូបភាព A4 ១ទំព័រ')}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {t('Download crisp single-page A4 PDF or PNG documents in Minimal, Creator, or Professional agency layouts ready for print or chat.', 'ទាញយកឯកសារ PDF ឬរូបភាព PNG ទំហំ A4 ១ទំព័រយ៉ាងច្បាស់ក្នុងទម្រង់ Minimal, Creator ឬ Professional។')}
                </p>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-3">
                <div className="w-10 h-10 rounded-xl bg-violet-50 text-violet-600 flex items-center justify-center">
                  <Globe2 className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-slate-900">{t('Bilingual EN / ខ្មែរ & Dual Currency', '២ ភាសា អង់គ្លេស / ខ្មែរ និងរូបិយប័ណ្ណទ្វេ')}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {t('Switch between English and Khmer labels seamlessly while displaying USD and KHR totals side-by-side at your exchange rate.', 'ប្តូររវាងភាសាអង់គ្លេស និងខ្មែរបានយ៉ាងរលូន ព្រមទាំងបង្ហាញតម្លៃដុល្លារ និងរៀលទន្ទឹមគ្នាតាមអត្រាប្តូរប្រាក់របស់អ្នក។')}
                </p>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-3">
                <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
                  <Receipt className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-slate-900">{t('1-Click Convert Quote to Invoice', 'ប្តូរសម្រង់តម្លៃទៅជាវិក្កយបត្រក្នុង ១ចុច')}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {t('Turn approved quotations into numbered invoices (INV-2026-001) in one click while keeping full quotation lineage intact.', 'បម្លែងសម្រង់តម្លៃដែលបានអនុម័តទៅជាវិក្កយបត្រ (INV-2026-001) ដោយរក្សាទុកប្រវត្តិលម្អិតទាំងអស់។')}
                </p>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-3">
                <div className="w-10 h-10 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-slate-900">{t('Online Client Approval Portal', 'តំណភ្ជាប់អនុម័តសម្រាប់អតិថិជន')}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {t('Share private /q/ links so clients can review scope, accept with digital signature, or decline without seeing your private dashboard.', 'ចែករំលែកតំណ /q/ ឯកជនឱ្យអតិថិជនពិនិត្យ និងចុះហត្ថលេខាឌីជីថល ដោយមិនបង្ហាញផ្ទាំងគ្រប់គ្រងឯកជនរបស់អ្នក។')}
                </p>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-3">
                <div className="w-10 h-10 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center">
                  <Send className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-slate-900">{t('Direct Telegram & Messenger Share', 'ចែករំលែកផ្ទាល់ទៅ Telegram & Messenger')}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {t('Forward quote or invoice links directly to Telegram or Messenger, or track multi-installment partial payments in real time.', 'ផ្ញើតំណភ្ជាប់សម្រង់តម្លៃ ឬវិក្កយបត្រទៅកាន់ Telegram ឬ Messenger ដោយផ្ទាល់ និងតាមដានការបង់រំលស់ភ្លាមៗ។')}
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
                  {t('Category 02 • Interactive Preview', 'ប្រភេទ ០២ • មើលគំរូសាកល្បង')}
                </span>
                <h2 className="text-2xl font-extrabold text-slate-900 mt-1">
                  {t('Inspect Quotation & Invoice Workflows', 'ពិនិត្យមើលដំណើរការសម្រង់តម្លៃ និងវិក្កយបត្រ')}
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
                    <span>{t('Quotation', 'សម្រង់តម្លៃ')}</span>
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
                    <span>{t('Invoice', 'វិក្កយបត្រ')}</span>
                  </button>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 bg-slate-50 rounded-2xl border border-slate-200 p-6 space-y-4">
                <div className="flex items-start justify-between border-b border-slate-200 pb-4">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-600">
                      {previewDocType === 'quote'
                        ? t('SAMPLE QUOTATION LAYOUT', 'គំរូទម្រង់សម្រង់តម្លៃ')
                        : t('SAMPLE INVOICE LAYOUT', 'គំរូទម្រង់វិក្កយបត្រ')}
                    </span>
                    <h3 className="text-base font-black text-slate-900 mt-0.5">{t('Your Studio / Agency', 'ស្ទូឌីយោ ឬភ្នាក់ងាររបស់អ្នក')}</h3>
                    <p className="text-xs text-slate-500">{t('Client: Partner Brand Co., Ltd.', 'អតិថិជន: ក្រុមហ៊ុនដៃគូ Co., Ltd.')}</p>
                  </div>
                  <div className="text-right">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-indigo-50 text-indigo-700 border border-indigo-200 font-mono">
                      {previewDocType === 'quote' ? 'QUO-2026-001' : 'INV-2026-001'}
                    </span>
                    <div className="text-[11px] text-slate-400 mt-1">
                      {previewDocType === 'quote'
                        ? t('Status: Sent / Viewed', 'ស្ថានភាព: បានផ្ញើ / បានមើល')
                        : t('Status: Partially Paid', 'ស្ថានភាព: បានទូទាត់ខ្លះ')}
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs p-3 rounded-xl bg-white border border-slate-200">
                    <div>
                      <div className="font-bold text-slate-800">{t('1x Brand Production Package', '១x កញ្ចប់ផលិតកម្មម៉ាកយីហោ')}</div>
                      <div className="text-[11px] text-slate-500">{t('Concept, shooting, editing & master export', 'គំនិតផ្តួចផ្តើម ថត កាត់ត និងនាំចេញ')}</div>
                    </div>
                    <span className="font-mono font-bold text-slate-900">$850.00</span>
                  </div>
                  <div className="flex items-center justify-between text-xs p-3 rounded-xl bg-white border border-slate-200">
                    <div>
                      <div className="font-bold text-slate-800">{t('2x Social Campaign Assets', '២x មាតិកាយុទ្ធនាការសង្គម')}</div>
                      <div className="text-[11px] text-slate-500">{t('Vertical deliverables & revisions', 'ទម្រង់បញ្ឈរ និងការកែសម្រួល')}</div>
                    </div>
                    <span className="font-mono font-bold text-slate-900">$400.00</span>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-slate-900 text-white flex items-center justify-between">
                  <div>
                    <div className="text-[10px] uppercase tracking-wider text-indigo-300 font-bold">
                      {previewDocType === 'quote'
                        ? t('Grand Total', 'តម្លៃសរុបរួម')
                        : t('Balance Due ($500 Paid)', 'ប្រាក់នៅខ្វះ ($500 បានបង់)')}
                    </div>
                    <div className="text-xs text-slate-300">{t('1 USD = 4,100 KHR', '១ ដុល្លារ = ៤,១០០ រៀល')}</div>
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
                    ? t('From Draft Quote to Signed Client Approval', 'ពីសម្រង់តម្លៃព្រាងដល់ការចុះហត្ថលេខាយល់ព្រម')
                    : t('Track Partial Payments & Outstanding Balances', 'តាមដានការបង់ប្រាក់ជាដំណាក់កាល និងសមតុល្យនៅសល់')}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {previewDocType === 'quote'
                    ? t(
                        'Customize prefixes, pick from 3 agency-grade A4 templates, share a client link via Telegram or Messenger, and convert accepted quotes into invoices with one click.',
                        'កំណត់លេខកូដផ្ទាល់ខ្លួន ជ្រើសរើសទម្រង់ A4 ទាំង ៣ ចែករំលែកតំណភ្ជាប់តាម Telegram ឬ Messenger និងប្តូរទៅជាវិក្កយបត្រក្នុង ១ចុច។'
                      )
                    : t(
                        'Record multiple installment payments across ABA Bank, ACLEDA, Wing, TrueMoney, Cash, or custom methods. Invoice statuses and dashboard revenue update automatically.',
                        'កត់ត្រាការបង់ប្រាក់ជាច្រើនដងតាមធនាគារ ABA, ACLEDA, Wing, TrueMoney, សាច់ប្រាក់ ឬវិធីផ្សេងទៀតដោយស្វ័យប្រវត្តិ។'
                      )}
                </p>
                <div className="flex flex-wrap gap-3 pt-1">
                  <button
                    type="button"
                    onClick={onOpenWorkspace}
                    className="px-5 py-3 text-xs font-bold text-white bg-slate-900 hover:bg-indigo-600 rounded-xl transition-all flex items-center gap-2 cursor-pointer"
                  >
                    <span>{t('Open Workspace', 'បើកកន្លែងការងារ')}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={onGetStarted}
                    className="px-5 py-3 text-xs font-bold text-indigo-700 bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 rounded-xl transition-all cursor-pointer"
                  >
                    {t('Get Started Free', 'ចាប់ផ្តើមដោយឥតគិតថ្លៃ')}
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
                  {t('Category 03 • Supported Banks & Payment Methods', 'ប្រភេទ ០៣ • ធនាគារ និងវិធីទូទាត់ដែលគាំទ្រ')}
                </span>
                <h2 className="text-2xl font-extrabold text-slate-900 mt-1">
                  {t('Built for Cambodian & International Transfers', 'រចនាឡើងសម្រាប់ការផ្ទេរប្រាក់នៅកម្ពុជា និងអន្តរជាតិ')}
                </h2>
              </div>
              <button
                type="button"
                onClick={onOpenWorkspace}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-indigo-700 bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 rounded-xl transition-colors cursor-pointer self-start sm:self-auto"
              >
                <span>{t('Open Workspace', 'បើកកន្លែងការងារ')}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                {
                  badge: 'ABA',
                  color: 'bg-blue-900',
                  name: t('ABA Bank', 'ធនាគារ ABA'),
                  desc: t('Display your ABA account details on every document and log ABA transfer references.', 'បង្ហាញព័ត៌មានគណនី ABA លើឯកសារនីមួយៗ និងកត់ត្រាលេខយោងផ្ទេរប្រាក់។'),
                },
                {
                  badge: 'AC',
                  color: 'bg-blue-700',
                  name: t('ACLEDA Bank', 'ធនាគារ អេស៊ីលីដា'),
                  desc: t('Accept ACLEDA ToanChet bank transfers and track installment receipts.', 'ទទួលការផ្ទេរប្រាក់តាម ACLEDA ទាន់ចិត្ត និងតាមដានបង្កាន់ដៃទូទាត់។'),
                },
                {
                  badge: 'W',
                  color: 'bg-lime-600',
                  name: t('Wing Bank', 'ធនាគារ វីង'),
                  desc: t('Record Wing mobile wallet or bank settlements with reference IDs.', 'កត់ត្រាការទូទាត់តាម Wing ដោយមានលេខកូដប្រតិបត្តិការ។'),
                },
                {
                  badge: 'TM',
                  color: 'bg-orange-500',
                  name: t('TrueMoney', 'ទ្រូម៉ាន់នី (TrueMoney)'),
                  desc: t('Track TrueMoney transfers and local cash agent deposits easily.', 'តាមដានការផ្ទេរប្រាក់តាម TrueMoney និងភ្នាក់ងារបានយ៉ាងងាយស្រួល។'),
                },
                {
                  badge: 'BK',
                  color: 'bg-amber-500',
                  name: t('Bank Transfer / Bakong', 'ផ្ទេរប្រាក់តាមធនាគារ / បាគង'),
                  desc: t('Include your bank account instructions directly on invoices and quotes.', 'បញ្ចូលការណែនាំលេខគណនីធនាគារដោយផ្ទាល់លើវិក្កយបត្រ និងសម្រង់តម្លៃ។'),
                },
                {
                  badge: 'C',
                  color: 'bg-emerald-600',
                  name: t('Cash & Custom Methods', 'សាច់ប្រាក់ និងវិធីផ្សេងទៀត'),
                  desc: t('Log cash receipts or add your own custom payment methods per invoice.', 'កត់ត្រាការទទួលសាច់ប្រាក់សុទ្ធ ឬបន្ថែមវិធីទូទាត់ផ្ទាល់ខ្លួនតាមវិក្កយបត្រ។'),
                },
              ].map((bank) => (
                <div
                  key={bank.badge}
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
                  {t('Category 04 • Pricing', 'ប្រភេទ ០៤ • តម្លៃសេវាកម្ម')}
                </span>
                <h2 className="text-2xl font-extrabold text-slate-900 mt-1">
                  {t('Simple Plans for Freelancers & Studios', 'គម្រោងសាមញ្ញសម្រាប់អ្នកធ្វើការឯករាជ្យ និងស្ទូឌីយោ')}
                </h2>
              </div>
              <button
                type="button"
                onClick={onOpenWorkspace}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-indigo-700 bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 rounded-xl transition-colors cursor-pointer self-start sm:self-auto"
              >
                <span>{t('Open Workspace', 'បើកកន្លែងការងារ')}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
              <div className="bg-white p-7 rounded-3xl border border-slate-200 flex flex-col justify-between space-y-6 shadow-xs">
                <div className="space-y-4">
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-slate-100 text-slate-700">
                    {t('Starter Freelancer', 'កម្រិតចាប់ផ្តើម')}
                  </span>
                  <div>
                    <div className="text-3xl font-black text-slate-900">
                      $0 <span className="text-xs text-slate-500 font-normal">{t('/ month', '/ ខែ')}</span>
                    </div>
                    <p className="text-xs text-slate-500 mt-1">
                      {t('Perfect for solo freelancers and creators getting started.', 'ល្អឥតខ្ចោះសម្រាប់អ្នកធ្វើការឯករាជ្យ និងអ្នកបង្កើតមាតិកាថ្មីថ្មោង។')}
                    </p>
                  </div>
                  <ul className="space-y-2.5 text-xs text-slate-700">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" /> {t('Quotations, invoices & payment tracking', 'សម្រង់តម្លៃ វិក្កយបត្រ និងការតាមដានប្រាក់')}
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" /> {t('1-Page A4 PDF & Image export', 'នាំចេញ PDF និងរូបភាព A4 ១ទំព័រ')}
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" /> {t('Dual USD & KHR currency display', 'បង្ហាញរូបិយប័ណ្ណ USD និង KHR')}
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" /> {t('Client digital approval portal', 'តំណភ្ជាប់អនុម័តឌីជីថលសម្រាប់អតិថិជន')}
                    </li>
                  </ul>
                </div>
                <div className="flex flex-col sm:flex-row gap-2">
                  <button
                    type="button"
                    onClick={onGetStarted}
                    className="flex-1 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold transition-colors cursor-pointer"
                  >
                    {t('Get Started Free', 'ចាប់ផ្តើមដោយឥតគិតថ្លៃ')}
                  </button>
                  <button
                    type="button"
                    onClick={onOpenWorkspace}
                    className="flex-1 py-3 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl text-xs font-bold transition-colors cursor-pointer"
                  >
                    {t('Open Workspace', 'បើកកន្លែងការងារ')}
                  </button>
                </div>
              </div>

              <div className="bg-gradient-to-b from-indigo-900 to-slate-900 text-white p-7 rounded-3xl border border-indigo-700 shadow-xl flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-indigo-800 text-indigo-200">
                    {t('Creator Agency Pro', 'កម្រិតស្ទូឌីយោ និងភ្នាក់ងារ')}
                  </span>
                  <div>
                    <div className="text-3xl font-black text-white">
                      $12 <span className="text-xs text-indigo-300 font-normal">{t('/ month (or 49,000 ៛)', '/ ខែ (ឬ ៤៩,០០០ ៛)')}</span>
                    </div>
                    <p className="text-xs text-indigo-200 mt-1">
                      {t('For active production studios, agencies, and growing teams.', 'សម្រាប់ស្ទូឌីយោផលិតកម្ម ភ្នាក់ងារ និងក្រុមការងារកំពុងរីកចម្រើន។')}
                    </p>
                  </div>
                  <ul className="space-y-2.5 text-xs text-indigo-100">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" /> {t('Unlimited quotes, invoices & clients', 'សម្រង់តម្លៃ វិក្កយបត្រ និងអតិថិជនគ្មានដែនកំណត់')}
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" /> {t('Custom logo & brand identity', 'ឡូហ្គោ និងអត្តសញ្ញាណម៉ាកយីហោផ្ទាល់ខ្លួន')}
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" /> {t('Minimal, Creator & Professional templates', 'ទម្រង់ Minimal, Creator និង Professional')}
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" /> {t('Priority support in Phnom Penh', 'សេវាជំនួយអាទិភាពនៅភ្នំពេញ')}
                    </li>
                  </ul>
                </div>
                <div className="flex flex-col sm:flex-row gap-2">
                  <button
                    type="button"
                    onClick={onGetStarted}
                    className="flex-1 py-3 bg-indigo-500 hover:bg-indigo-400 text-white rounded-xl text-xs font-bold transition-all cursor-pointer"
                  >
                    {t('Start Free Trial', 'សាកល្បងដោយឥតគិតថ្លៃ')}
                  </button>
                  <button
                    type="button"
                    onClick={onOpenWorkspace}
                    className="flex-1 py-3 bg-white/10 hover:bg-white/20 text-white rounded-xl text-xs font-bold transition-colors cursor-pointer"
                  >
                    {t('Open Workspace', 'បើកកន្លែងការងារ')}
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
              <span>{t('Ready to begin?', 'ត្រៀមខ្លួនរួចរាល់ហើយឬនៅ?')}</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black">
              {hasWorkspaceAccess
                ? t('Your workspace is unlocked and ready', 'កន្លែងការងាររបស់អ្នកត្រូវបានបើក និងរួចរាល់ហើយ')
                : t('Sign up, sign in, or click Get Started to open your dashboard', 'ចុះឈ្មោះ ចូលគណនី ឬចុច ចាប់ផ្តើម ដើម្បីបើកផ្ទាំងគ្រប់គ្រង')}
            </h2>
            <p className="text-xs text-slate-300 max-w-xl">
              {t(
                'Manage clients, bilingual quotes, invoices, and multi-method payment histories from one clean dashboard.',
                'គ្រប់គ្រងអតិថិជន សម្រង់តម្លៃ ២ ភាសា វិក្កយបត្រ និងប្រវត្តិទូទាត់ប្រាក់ពីផ្ទាំងគ្រប់គ្រងតែមួយ។'
              )}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenWorkspace}
              className="px-5 py-3 text-xs font-bold text-slate-900 bg-white hover:bg-slate-100 rounded-xl transition-all flex items-center gap-2 cursor-pointer"
            >
              {!hasWorkspaceAccess && <Lock className="w-3.5 h-3.5 text-indigo-600" />}
              <span>{t('Open Workspace', 'បើកកន្លែងការងារ')}</span>
            </button>
            <button
              type="button"
              onClick={onGetStarted}
              className="px-5 py-3 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-500 rounded-xl transition-all flex items-center gap-2 cursor-pointer"
            >
              <span>{t('Get Started Free', 'ចាប់ផ្តើមដោយឥតគិតថ្លៃ')}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </section>
      </main>
    </div>
  );
};
