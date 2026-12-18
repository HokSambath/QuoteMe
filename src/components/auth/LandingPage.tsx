import React from 'react';
import {
  FileText,
  Receipt,
  QrCode,
  ShieldCheck,
  Zap,
  ArrowRight,
  CheckCircle2,
  Globe2,
  Sparkles,
  Smartphone,
  ChevronRight,
  Play,
  TrendingUp,
  Star,
} from 'lucide-react';
import { Business, LandingCategory, Language } from '../../types';
import { pickLang } from '../../services/i18n';

interface LandingPageProps {
  business: Business;
  lang: Language;
  hasWorkspaceAccess?: boolean;
  onGetStarted: () => void;
  onLogin: () => void;
  onStartWorkspace: () => void;
  onOpenCategories: (category?: LandingCategory) => void;
  onSelectLanguage: (l: Language) => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({
  lang,
  hasWorkspaceAccess = false,
  onGetStarted,
  onLogin,
  onStartWorkspace,
  onOpenCategories,
  onSelectLanguage,
}) => {
  const t = (en: string, km: string) => pickLang(lang, en, km);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col selection:bg-indigo-500 selection:text-white">
      {/* Navigation Bar */}
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white font-black text-lg shadow-sm shadow-indigo-200">
              Q
            </div>
            <div>
              <div className="font-black text-base tracking-tight text-slate-900 flex items-center gap-1.5">
                QuoteMe <span className="text-[10px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded-md bg-indigo-50 text-indigo-700 border border-indigo-100">KH</span>
              </div>
              <p className="text-[10px] text-slate-400 font-medium">
                {t('Bilingual Invoicing for Cambodian Creators', 'ប្រព័ន្ធសម្រង់តម្លៃ និងវិក្កយបត្រ ២ ភាសា សម្រាប់អ្នកបង្កើតមាតិកាកម្ពុជា')}
              </p>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-6 text-xs font-semibold text-slate-600">
            <a
              href="#features"
              onClick={(e) => {
                e.preventDefault();
                onOpenCategories('features');
              }}
              className="hover:text-indigo-600 transition-colors cursor-pointer"
            >
              {t('Features', 'មុខងារសំខាន់ៗ')}
            </a>
            <a
              href="#preview"
              onClick={(e) => {
                e.preventDefault();
                onOpenCategories('preview');
              }}
              className="hover:text-indigo-600 transition-colors cursor-pointer"
            >
              {t('Interactive Preview', 'មើលគំរូសាកល្បង')}
            </a>
            <a
              href="#banks"
              onClick={(e) => {
                e.preventDefault();
                onOpenCategories('banks');
              }}
              className="hover:text-indigo-600 transition-colors cursor-pointer"
            >
              {t('Supported Banks', 'ធនាគារដែលគាំទ្រ')}
            </a>
            <a
              href="#pricing"
              onClick={(e) => {
                e.preventDefault();
                onOpenCategories('pricing');
              }}
              className="hover:text-indigo-600 transition-colors cursor-pointer"
            >
              {t('Pricing', 'តម្លៃសេវាកម្ម')}
            </a>
          </div>

          <div className="flex items-center gap-2.5">
            {/* Language Toggle */}
            <div className="flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200">
              <button
                onClick={() => onSelectLanguage('en')}
                className={`px-2 py-1 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                  lang === 'en' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                EN
              </button>
              <button
                onClick={() => onSelectLanguage('km')}
                className={`px-2 py-1 text-xs font-bold rounded-lg font-kantumruy transition-all cursor-pointer ${
                  lang === 'km' ? 'bg-white text-indigo-700 shadow-xs' : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                ខ្មែរ
              </button>
            </div>

            <button
              onClick={onLogin}
              className="px-3.5 py-2 text-xs font-bold text-slate-700 hover:text-indigo-600 hover:bg-slate-100 rounded-xl transition-colors cursor-pointer"
            >
              {t('Sign In', 'ចូលគណនី')}
            </button>
            <button
              onClick={onGetStarted}
              className="px-4 py-2 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl shadow-sm shadow-indigo-200 transition-all active:scale-95 cursor-pointer"
            >
              {t('Get Started Free', 'ចាប់ផ្តើមដោយឥតគិតថ្លៃ')}
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-16 lg:pt-20 lg:pb-24 bg-gradient-to-b from-white via-slate-50 to-slate-100 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Hero Content */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-700 text-xs font-bold">
                <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
                <span>{t('Crafted for Freelancers, Agencies & Creators in Cambodia', 'បង្កើតឡើងសម្រាប់អ្នកធ្វើការឯករាជ្យ ភ្នាក់ងារ និងអ្នកបង្កើតមាតិកានៅកម្ពុជា')}</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight">
                {t('Send professional quotes. Get paid fast with', 'ផ្ញើសម្រង់តម្លៃប្រកបដោយវិជ្ជាជីវៈ និងទទួលការទូទាត់រហ័សជាមួយ')}{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-600">
                  {t('Cambodian Bank Transfers.', 'ការផ្ទេរប្រាក់តាមធនាគារកម្ពុជា។')}
                </span>
              </h1>

              <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                {t(
                  'Create bilingual (English & Khmer) quotations and invoices in under 60 seconds. Clients approve online with digital signatures, download 1-page A4 PDFs, and pay directly into your Cambodian bank account.',
                  'បង្កើតសម្រង់តម្លៃ និងវិក្កយបត្រជាភាសាអង់គ្លេស និងខ្មែរក្នុងរយៈពេលក្រោម ៦០ វិនាទី។ អតិថិជនអាចចុះហត្ថលេខាឌីជីថលអនឡាញ ទាញយកឯកសារ A4 ១ទំព័រ និងផ្ទេរប្រាក់ចូលគណនីធនាគាររបស់អ្នកដោយផ្ទាល់។'
                )}
              </p>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 pt-2">
                <button
                  onClick={onGetStarted}
                  className="w-full sm:w-auto px-6 py-3.5 text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl shadow-md shadow-indigo-200 transition-all flex items-center justify-center gap-2 group active:scale-95 cursor-pointer"
                >
                  <span>{t('Start Creating Free', 'ចាប់ផ្តើមបង្កើតដោយឥតគិតថ្លៃ')}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </button>

                <button
                  onClick={onStartWorkspace}
                  className="w-full sm:w-auto px-5 py-3.5 text-sm font-bold text-slate-700 bg-white hover:bg-slate-100 border border-slate-300 rounded-xl transition-all shadow-xs flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5 fill-current text-indigo-600" />
                  <span>
                    {hasWorkspaceAccess
                      ? t('Open Workspace', 'បើកកន្លែងការងារ')
                      : t('Open Workspace (Sign In)', 'បើកកន្លែងការងារ (ចូលគណនី)')}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => onOpenCategories('all')}
                  className="w-full sm:w-auto px-4 py-3.5 text-sm font-bold text-indigo-700 bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <span>{t('All Categories', 'ប្រភេទទាំងអស់')}</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              {/* Trust Indicators */}
              <div className="pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-xs text-slate-500 font-medium">
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>{t('1-Page A4 PDF & Image Export', 'នាំចេញ PDF និងរូបភាព A4 ១ទំព័រ')}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>{t('Automatic Dual USD / KHR conversion', 'បម្លែងប្រាក់ដុល្លារ និងរៀលដោយស្វ័យប្រវត្តិ')}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>{t('No credit card required', 'មិនតម្រូវឱ្យមានកាតឥណទាន')}</span>
                </div>
              </div>
            </div>

            {/* Right Hero Visual Card */}
            <div className="lg:col-span-5 relative" id="preview">
              <div className="relative mx-auto max-w-md bg-white rounded-3xl border border-slate-200 p-6 shadow-xl space-y-5">
                {/* Header Mockup */}
                <div className="flex items-start justify-between border-b border-slate-100 pb-4">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-600">
                      {t('QUOTATION PREVIEW', 'គំរូសម្រង់តម្លៃ')}
                    </span>
                    <h3 className="font-extrabold text-slate-900 text-base mt-0.5">
                      {t('Your Brand / Studio', 'ស្ទូឌីយោ ឬម៉ាកយីហោរបស់អ្នក')}
                    </h3>
                    <p className="text-xs text-slate-500 font-kantumruy">ឈ្មោះអាជីវកម្ម ឬស្ទូឌីយោរបស់អ្នក</p>
                  </div>
                  <div className="text-right">
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-50 text-amber-700 border border-amber-200">
                      QUO-2026-001
                    </span>
                    <div className="text-[11px] text-slate-400 mt-1">{t('Valid 14 days', 'សុពលភាព ១៤ ថ្ងៃ')}</div>
                  </div>
                </div>

                {/* Items preview */}
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between text-xs p-2 rounded-xl bg-slate-50 border border-slate-100">
                    <div>
                      <div className="font-bold text-slate-800">{t('1x Creative Production Package', '១x កញ្ចប់ផលិតកម្មច្នៃប្រឌិត')}</div>
                      <div className="text-[11px] text-slate-500">{t('Custom deliverables & scope', 'លទ្ធផលការងារ និងទំហំការងារ')}</div>
                    </div>
                    <span className="font-mono font-bold text-slate-900">$850.00</span>
                  </div>

                  <div className="flex items-center justify-between text-xs p-2 rounded-xl bg-slate-50 border border-slate-100">
                    <div>
                      <div className="font-bold text-slate-800">{t('2x Social Media Assets', '២x មាតិកាបណ្តាញសង្គម')}</div>
                      <div className="text-[11px] text-slate-500">{t('Vertical format with revisions', 'ទម្រង់បញ្ឈរ រួមទាំងការកែសម្រួល')}</div>
                    </div>
                    <span className="font-mono font-bold text-slate-900">$400.00</span>
                  </div>
                </div>

                {/* Total & Dual Currency */}
                <div className="p-3.5 rounded-2xl bg-indigo-50/70 border border-indigo-100 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-900">
                      {t('Grand Total (សរុបរួម)', 'តម្លៃសរុបរួម')}
                    </span>
                    <div className="text-xs text-indigo-700 font-medium">{t('Rate: 1 USD = 4,100 KHR', 'អត្រា: ១ ដុល្លារ = ៤,១០០ រៀល')}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-xl font-black font-mono text-indigo-950">$1,250.00</div>
                    <div className="text-xs font-mono font-bold text-indigo-700">5,125,000 ៛</div>
                  </div>
                </div>

                {/* Quick 1-click CTA inside preview */}
                <button
                  onClick={onGetStarted}
                  className="w-full py-2.5 bg-slate-900 hover:bg-indigo-600 text-white rounded-xl text-xs font-bold transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>{t('Create Your First Quote Free', 'បង្កើតសម្រង់តម្លៃដំបូងដោយឥតគិតថ្លៃ')}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Supported Cambodian Banks */}
      <section className="py-10 bg-white border-b border-slate-200" id="banks">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-xs font-bold uppercase tracking-wider text-slate-400 mb-6">
            {t('Seamless payments with all major Cambodian financial institutions & Bakong', 'ការទូទាត់ងាយស្រួលជាមួយធនាគារធំៗនៅកម្ពុជា និងប្រព័ន្ធបាគង')}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-12 opacity-80 grayscale hover:grayscale-0 transition-all">
            <div className="flex items-center gap-2 font-black text-slate-800 text-sm tracking-tight">
              <span className="w-8 h-8 rounded-lg bg-blue-900 text-white font-bold flex items-center justify-center text-xs">ABA</span>
              <span>{t('ABA Bank', 'ធនាគារ ABA')}</span>
            </div>
            <div className="flex items-center gap-2 font-black text-slate-800 text-sm tracking-tight">
              <span className="w-8 h-8 rounded-lg bg-blue-700 text-white font-bold flex items-center justify-center text-xs">AC</span>
              <span>{t('ACLEDA Bank', 'ធនាគារ អេស៊ីលីដា')}</span>
            </div>
            <div className="flex items-center gap-2 font-black text-slate-800 text-sm tracking-tight">
              <span className="w-8 h-8 rounded-lg bg-lime-600 text-white font-bold flex items-center justify-center text-xs">W</span>
              <span>{t('Wing Bank', 'ធនាគារ វីង')}</span>
            </div>
            <div className="flex items-center gap-2 font-black text-slate-800 text-sm tracking-tight">
              <span className="w-8 h-8 rounded-lg bg-red-600 text-white font-bold flex items-center justify-center text-xs">CN</span>
              <span>{t('Canadia Bank', 'ធនាគារ កាណាឌីយ៉ា')}</span>
            </div>
            <div className="flex items-center gap-2 font-black text-slate-800 text-sm tracking-tight">
              <span className="w-8 h-8 rounded-lg bg-amber-500 text-white font-bold flex items-center justify-center text-xs">BK</span>
              <span>{t('NBC Bakong', 'បាគង (Bakong)')}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Key Features Grid */}
      <section className="py-16 lg:py-24 bg-slate-50" id="features">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <h2 className="text-xs font-bold uppercase tracking-wider text-indigo-600">
              {t('Why Creators Choose QuoteMe', 'ហេតុអ្វីអ្នកបង្កើតមាតិកាជ្រើសរើស QuoteMe')}
            </h2>
            <p className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              {t('Everything you need to run a modern creator business in Cambodia', 'គ្រប់យ៉ាងដែលអ្នកត្រូវការសម្រាប់អាជីវកម្មបង្កើតមាតិកាសម័យថ្មីនៅកម្ពុជា')}
            </p>
            <p className="text-xs sm:text-sm text-slate-500">
              {t('Stop sending messy chat messages and unformatted PDFs. Impress local and international brands with polished bilingual agreements.', 'បញ្ឈប់ការផ្ញើតម្លៃរញ៉េរញ៉ៃក្នុងឆាត។ បង្កើតភាពជឿជាក់ជាមួយម៉ាកយីហោក្នុងស្រុក និងអន្តរជាតិដោយឯកសារ ២ ភាសាដ៏ស្អាត។')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Feature 1 */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs hover:border-indigo-300 transition-colors space-y-3">
              <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
                <Zap className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900">
                {t('60-Second Quotation Builder', 'បង្កើតសម្រង់តម្លៃក្នុង ៦០ វិនាទី')}
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                {t('Save your standard creator packages (TikTok reels, photo sessions, event shoots) and drop them into a new quote with one click.', 'រក្សាទុកកញ្ចប់សេវាកម្មស្តង់ដាររបស់អ្នក (វីដេអូ TikTok ថតរូប ថតកម្មវិធី) ហើយបញ្ចូលទៅក្នុងសម្រង់តម្លៃថ្មីដោយចុចតែម្តង។')}
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs hover:border-indigo-300 transition-colors space-y-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                <FileText className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900">
                {t('1-Page A4 PDF & Image Export', 'នាំចេញ PDF និងរូបភាព A4 ១ទំព័រ')}
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                {t('Export crisp single-page A4 PDFs or PNG images and share directly to Telegram or Messenger with one click.', 'នាំចេញឯកសារ PDF ឬរូបភាព PNG ទំហំ A4 ១ទំព័រយ៉ាងច្បាស់ និងចែករំលែកទៅកាន់ Telegram ឬ Messenger ដោយផ្ទាល់។')}
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs hover:border-indigo-300 transition-colors space-y-3">
              <div className="w-10 h-10 rounded-xl bg-violet-50 text-violet-600 flex items-center justify-center">
                <Globe2 className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900">
                {t('Dual Currency (USD & KHR)', 'រូបិយប័ណ្ណទ្វេ (ដុល្លារ និងរៀល)')}
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                {t('Seamlessly display quotes in USD, KHR, or dual side-by-side with customizable exchange rates (default 4,100 KHR per USD).', 'បង្ហាញតម្លៃជាដុល្លារ រៀល ឬទន្ទឹមគ្នាទាំងពីរ ជាមួយអត្រាប្តូរប្រាក់ដែលអាចកំណត់បាន (លំនាំដើម ៤,១០០ រៀល)។')}
              </p>
            </div>

            {/* Feature 4 */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs hover:border-indigo-300 transition-colors space-y-3">
              <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
                <Receipt className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900">
                {t('1-Click Convert Quote → Invoice', 'ប្តូរសម្រង់តម្លៃ → វិក្កយបត្រក្នុង ១ចុច')}
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                {t('When a brand accepts your quote, turn it into an invoice with one tap. Retains line items, deposit schedules, and tax calculations.', 'ពេលអតិថិជនយល់ព្រមសម្រង់តម្លៃ អ្នកអាចបម្លែងជាវិក្កយបត្រភ្លាមៗដោយរក្សាទុកមុខទំនិញ ប្រាក់កក់ និងពន្ធទាំងអស់។')}
              </p>
            </div>

            {/* Feature 5 */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs hover:border-indigo-300 transition-colors space-y-3">
              <div className="w-10 h-10 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900">
                {t('Online Client Approval Portal', 'តំណភ្ជាប់អនុម័តសម្រាប់អតិថិជន')}
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                {t('Send a private shareable link. Clients review scope, sign digitally on phone or computer, and trigger instant notification to your dashboard.', 'ផ្ញើតំណភ្ជាប់ឯកជនឱ្យអតិថិជនពិនិត្យការងារ ចុះហត្ថលេខាឌីជីថលលើទូរស័ព្ទ ឬកុំព្យូទ័រ និងធ្វើបច្ចុប្បន្នភាពស្ថានភាពភ្លាមៗ។')}
              </p>
            </div>

            {/* Feature 6 */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs hover:border-indigo-300 transition-colors space-y-3">
              <div className="w-10 h-10 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center">
                <TrendingUp className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900">
                {t('Real-Time Ledger & Tracking', 'កំណត់ត្រា និងតាមដានការទូទាត់ភ្លាមៗ')}
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                {t('Monitor paid vs outstanding invoices, overdue notices, payment receipts, and monthly revenue in a sleek dashboard.', 'តាមដានវិក្កយបត្របានបង់ ប្រាក់នៅសល់ ការហួសកំណត់ បង្កាន់ដៃ និងចំណូលប្រចាំខែនៅលើផ្ទាំងគ្រប់គ្រងតែមួយ។')}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-16 bg-white border-t border-slate-200" id="pricing">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center space-y-2">
            <h2 className="text-xs font-bold uppercase tracking-wider text-indigo-600">
              {t('Simple & Fair Pricing', 'តម្លៃសាមញ្ញ និងសមរម្យ')}
            </h2>
            <p className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              {t('Start free. Upgrade as your creator studio grows.', 'ចាប់ផ្តើមដោយឥតគិតថ្លៃ ហើយដំឡើងកម្រិតពេលអាជីវកម្មរីកចម្រើន។')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
            {/* Free Tier */}
            <div className="bg-slate-50 p-7 rounded-3xl border border-slate-200 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-slate-200 text-slate-700">
                  {t('Starter Freelancer', 'កម្រិតចាប់ផ្តើម')}
                </span>
                <div>
                  <div className="text-3xl font-black text-slate-900">
                    $0 <span className="text-xs text-slate-500 font-normal">{t('/ month', '/ ខែ')}</span>
                  </div>
                  <p className="text-xs text-slate-500 mt-1">
                    {t('Perfect for solo creators starting out in Cambodia.', 'ស័ក្តិសមសម្រាប់អ្នកបង្កើតមាតិកា និងអ្នកធ្វើការឯករាជ្យ។')}
                  </p>
                </div>
                <ul className="space-y-2.5 text-xs text-slate-700">
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600" /> {t('Up to 15 active quotes & invoices', 'សម្រង់តម្លៃ និងវិក្កយបត្រសកម្មរហូតដល់ ១៥')}</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600" /> {t('1-Page A4 PDF & Image export', 'នាំចេញ PDF និងរូបភាព A4 ១ទំព័រ')}</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600" /> {t('Dual USD & KHR currency display', 'បង្ហាញរូបិយប័ណ្ណ USD និង KHR')}</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600" /> {t('Client digital signature portal', 'តំណភ្ជាប់ចុះហត្ថលេខាឌីជីថលសម្រាប់អតិថិជន')}</li>
                </ul>
              </div>
              <button
                onClick={onGetStarted}
                className="w-full py-3 bg-white hover:bg-slate-100 border border-slate-300 text-slate-900 rounded-xl text-xs font-bold transition-colors cursor-pointer"
              >
                {t('Create Free Account', 'បង្កើតគណនីឥតគិតថ្លៃ')}
              </button>
            </div>

            {/* Pro Tier */}
            <div className="bg-gradient-to-b from-indigo-900 to-slate-900 text-white p-7 rounded-3xl border border-indigo-700 shadow-xl flex flex-col justify-between space-y-6 relative overflow-hidden">
              <div className="absolute top-4 right-4">
                <span className="px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-indigo-500 text-white">
                  {t('POPULAR', 'ពេញនិយម')}
                </span>
              </div>
              <div className="space-y-4">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-indigo-800 text-indigo-200">
                  {t('Creator Agency Pro', 'កម្រិតស្ទូឌីយោ និងភ្នាក់ងារ')}
                </span>
                <div>
                  <div className="text-3xl font-black text-white">
                    $12 <span className="text-xs text-indigo-300 font-normal">{t('/ month (or 49,000 ៛)', '/ ខែ (ឬ ៤៩,០០០ ៛)')}</span>
                  </div>
                  <p className="text-xs text-indigo-200 mt-1">
                    {t('For active production studios, agencies, and top influencers.', 'សម្រាប់ស្ទូឌីយោផលិតកម្ម ភ្នាក់ងារ និងក្រុមការងារសកម្ម។')}
                  </p>
                </div>
                <ul className="space-y-2.5 text-xs text-indigo-100">
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> {t('Unlimited quotes & invoices', 'សម្រង់តម្លៃ និងវិក្កយបត្រគ្មានដែនកំណត់')}</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> {t('Custom branding & custom logo', 'បន្ថែមឡូហ្គោ និងអត្តសញ្ញាណម៉ាកយីហោផ្ទាល់ខ្លួន')}</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> {t('All 3 premium bilingual document templates', 'ទម្រង់ឯកសារ ២ ភាសាទាំង ៣ ម៉ូដ')}</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> {t('Priority Telegram support in Phnom Penh', 'ជំនួយអាទិភាពតាម Telegram នៅភ្នំពេញ')}</li>
                </ul>
              </div>
              <button
                onClick={onGetStarted}
                className="w-full py-3 bg-indigo-500 hover:bg-indigo-400 text-white rounded-xl text-xs font-bold transition-all shadow-md active:scale-95 cursor-pointer"
              >
                {t('Start 14-Day Free Pro Trial', 'សាកល្បង Pro ១៤ ថ្ងៃឥតគិតថ្លៃ')}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto bg-slate-900 text-slate-400 py-10 text-xs border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 flex-wrap">
            <div className="w-6 h-6 rounded-lg bg-indigo-600 text-white font-bold flex items-center justify-center text-xs">
              Q
            </div>
            <span className="text-white font-bold">{t('QuoteMe Cambodia', 'QuoteMe កម្ពុជា')}</span>
            <span>• {t('Built for local freelancers, studios & creators', 'បង្កើតឡើងសម្រាប់អ្នកធ្វើការឯករាជ្យ ស្ទូឌីយោ និងអ្នកបង្កើតមាតិកា')}</span>
          </div>
          <div className="flex items-center gap-4 flex-wrap justify-center">
            <button onClick={() => onOpenCategories('all')} className="hover:text-white transition-colors cursor-pointer">
              {t('All Categories', 'ប្រភេទទាំងអស់')}
            </button>
            <button onClick={onStartWorkspace} className="hover:text-white transition-colors cursor-pointer">
              {t('Open Workspace', 'បើកកន្លែងការងារ')}
            </button>
            <button onClick={onLogin} className="hover:text-white transition-colors cursor-pointer">
              {t('Sign In', 'ចូលគណនី')}
            </button>
            <button onClick={onGetStarted} className="text-indigo-400 hover:text-indigo-300 font-bold cursor-pointer">
              {t('Get Started Free', 'ចាប់ផ្តើមដោយឥតគិតថ្លៃ')}
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
};
