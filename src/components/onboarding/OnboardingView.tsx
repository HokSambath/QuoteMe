import React, { useState } from 'react';
import {
  CheckCircle2,
  Building,
  CreditCard,
  Globe2,
  Sparkles,
  ArrowRight,
  ArrowLeft,
  DollarSign,
  Plus,
  Trash2,
} from 'lucide-react';
import { Business, Language, Currency, Service } from '../../types';
import { pickLang } from '../../services/i18n';
import { KhqrBadge } from '../common/KhqrBadge';

interface OnboardingViewProps {
  initialBusiness: Business;
  lang: Language;
  onSelectLanguage?: (l: Language) => void;
  onComplete: (updatedBusiness: Business, selectedServices: Partial<Service>[]) => void;
  onSkipToDashboard: () => void;
}

export const OnboardingView: React.FC<OnboardingViewProps> = ({
  initialBusiness,
  lang,
  onSelectLanguage,
  onComplete,
  onSkipToDashboard,
}) => {
  const t = (en: string, km: string) => pickLang(lang, en, km);
  const [step, setStep] = useState<number>(1);
  const [businessData, setBusinessData] = useState<Business>({
    ...initialBusiness,
    bankAccount: initialBusiness.bankAccount || initialBusiness.paymentDetails || {
      bankName: 'ABA Bank',
      accountName: '',
      accountNumber: '',
      currency: 'USD',
    },
  });

  const popularServices = [
    {
      name: t('1x YouTube Sponsored Review', '១x វីដេអូផ្សព្វផ្សាយលើយូធូប'),
      defaultPrice: 850,
      currency: 'USD' as Currency,
      category: t('Video', 'វីដេអូ'),
    },
    {
      name: t('2x TikTok Product Reels', '២x វីដេអូខ្លី TikTok ផលិតផល'),
      defaultPrice: 400,
      currency: 'USD' as Currency,
      category: t('Social Media', 'បណ្តាញសង្គម'),
    },
    {
      name: t('Half-Day Commercial Photography', 'ថតរូបពាណិជ្ជកម្មពាក់កណ្តាលថ្ងៃ'),
      defaultPrice: 350,
      currency: 'USD' as Currency,
      category: t('Photography', 'ថតរូប'),
    },
    {
      name: t('Full Video Production & Editing', 'ផលិត និងកាត់តវីដេអូពេញលេញ'),
      defaultPrice: 650,
      currency: 'USD' as Currency,
      category: t('Production', 'ផលិតកម្ម'),
    },
    {
      name: t('Monthly Social Media Management', 'គ្រប់គ្រងបណ្តាញសង្គមប្រចាំខែ'),
      defaultPrice: 500,
      currency: 'USD' as Currency,
      category: t('Retainer', 'សេវាប្រចាំខែ'),
    },
  ];

  const [selectedServices, setSelectedServices] = useState<string[]>([]);

  const toggleService = (name: string) => {
    setSelectedServices((prev) =>
      prev.includes(name) ? prev.filter((s) => s !== name) : [...prev, name]
    );
  };

  const handleNext = () => {
    if (step < 4) {
      setStep(step + 1);
    } else {
      const chosen = popularServices.filter((s) => selectedServices.includes(s.name));
      onComplete(businessData, chosen);
    }
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4 sm:px-6 lg:px-8 flex flex-col justify-between selection:bg-indigo-500 selection:text-white">
      {/* Top Header */}
      <div className="max-w-3xl mx-auto w-full flex items-center justify-between pb-6 border-b border-slate-200 gap-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-indigo-600 text-white font-black flex items-center justify-center text-sm">
            Q
          </div>
          <span className="font-extrabold text-slate-900 text-base">
            {t('Creator Setup Wizard', 'កម្មវិធីដំឡើងស្ទូឌីយោ')}
          </span>
        </div>

        <div className="flex items-center gap-3">
          {onSelectLanguage && (
            <div className="flex items-center bg-white p-1 rounded-xl border border-slate-200">
              <button
                type="button"
                onClick={() => onSelectLanguage('en')}
                className={`px-2 py-0.5 text-xs font-bold rounded-lg cursor-pointer ${
                  lang === 'en' ? 'bg-indigo-600 text-white' : 'text-slate-500'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => onSelectLanguage('km')}
                className={`px-2 py-0.5 text-xs font-bold rounded-lg font-kantumruy cursor-pointer ${
                  lang === 'km' ? 'bg-indigo-600 text-white' : 'text-slate-500'
                }`}
              >
                ខ្មែរ
              </button>
            </div>
          )}

          <button
            onClick={onSkipToDashboard}
            className="text-xs font-semibold text-slate-500 hover:text-indigo-600 transition-colors cursor-pointer"
          >
            {t('Skip to Dashboard →', 'រំលងទៅផ្ទាំងគ្រប់គ្រង →')}
          </button>
        </div>
      </div>

      {/* Wizard Progress Bar */}
      <div className="max-w-3xl mx-auto w-full my-6">
        <div className="flex items-center justify-between text-xs font-bold text-slate-400 mb-2 gap-2">
          <span className={step >= 1 ? 'text-indigo-600' : ''}>{t('1. Business Profile', '១. ព័ត៌មានអាជីវកម្ម')}</span>
          <span className={step >= 2 ? 'text-indigo-600' : ''}>{t('2. Bank Details', '២. គណនីធនាគារ')}</span>
          <span className={step >= 3 ? 'text-indigo-600' : ''}>{t('3. Currency & Terms', '៣. រូបិយប័ណ្ណ')}</span>
          <span className={step >= 4 ? 'text-indigo-600' : ''}>{t('4. Service Packages', '៤. កញ្ចប់សេវាកម្ម')}</span>
        </div>
        <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
          <div
            className="bg-indigo-600 h-full transition-all duration-300 rounded-full"
            style={{ width: `${(step / 4) * 100}%` }}
          />
        </div>
      </div>

      {/* Main Step Container */}
      <div className="max-w-3xl mx-auto w-full bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm flex-1 flex flex-col justify-between">
        {/* Step 1: Business Identity */}
        {step === 1 && (
          <div className="space-y-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
                {t('Step 1 of 4', 'ជំហាន ១ នៃ ៤')}
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-slate-900 mt-1">
                {t('Tell us about your Studio or Freelance Brand', 'ប្រាប់យើងអំពីស្ទូឌីយោ ឬម៉ាកយីហោរបស់អ្នក')}
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                {t('This information will appear at the header of your bilingual quotations and invoices.', 'ព័ត៌មាននេះនឹងបង្ហាញនៅផ្នែកក្បាលនៃសម្រង់តម្លៃ និងវិក្កយបត្រ ២ ភាសារបស់អ្នក។')}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  {t('Business / Studio Name *', 'ឈ្មោះអាជីវកម្ម / ស្ទូឌីយោ *')}
                </label>
                <input
                  type="text"
                  value={businessData.name}
                  onChange={(e) => setBusinessData({ ...businessData, name: e.target.value })}
                  placeholder={t('e.g. Your Studio Name', 'ឧ. ឈ្មោះស្ទូឌីយោរបស់អ្នក')}
                  className="w-full px-3.5 py-2.5 text-xs font-semibold border border-slate-300 rounded-xl"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  {t('Khmer Script Name (ឈ្មោះជាភាសាខ្មែរ)', 'ឈ្មោះជាភាសាខ្មែរ')}
                </label>
                <input
                  type="text"
                  value={businessData.khmerName || ''}
                  onChange={(e) => setBusinessData({ ...businessData, khmerName: e.target.value })}
                  placeholder="ឈ្មោះអាជីវកម្មជាភាសាខ្មែរ"
                  className="w-full px-3.5 py-2.5 text-xs font-kantumruy font-semibold border border-slate-300 rounded-xl"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  {t('Owner / Representative Name *', 'ឈ្មោះម្ចាស់ / អ្នកតំណាង *')}
                </label>
                <input
                  type="text"
                  value={businessData.ownerName}
                  onChange={(e) => setBusinessData({ ...businessData, ownerName: e.target.value })}
                  placeholder={t('e.g. Your Full Name', 'ឧ. ឈ្មោះពេញរបស់អ្នក')}
                  className="w-full px-3.5 py-2.5 text-xs font-semibold border border-slate-300 rounded-xl"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  {t('Phone / Telegram *', 'ទូរស័ព្ទ / Telegram *')}
                </label>
                <input
                  type="text"
                  value={businessData.phone}
                  onChange={(e) => setBusinessData({ ...businessData, phone: e.target.value })}
                  placeholder="+855 12 345 678"
                  className="w-full px-3.5 py-2.5 text-xs font-mono font-semibold border border-slate-300 rounded-xl"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  {t('Tagline / Bio', 'ពាក្យស្លោក / ជំនាញ')}
                </label>
                <input
                  type="text"
                  value={businessData.tagline || ''}
                  onChange={(e) => setBusinessData({ ...businessData, tagline: e.target.value })}
                  placeholder={t('e.g. Creative Video Production & Tech Reviews in Phnom Penh', 'ឧ. ផលិតវីដេអូច្នៃប្រឌិត និងពិនិត្យបច្ចេកវិទ្យានៅភ្នំពេញ')}
                  className="w-full px-3.5 py-2.5 text-xs border border-slate-300 rounded-xl"
                />
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Bank Account & Details */}
        {step === 2 && (
          <div className="space-y-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
                {t('Step 2 of 4', 'ជំហាន ២ នៃ ៤')}
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-slate-900 mt-1">
                {t('Configure your Bank Payment Details', 'កំណត់ព័ត៌មានគណនីធនាគារទទួលប្រាក់')}
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                {t('These details appear on your invoices so clients can transfer via ABA Mobile, ACLEDA, or Wing.', 'ព័ត៌មាននេះនឹងបង្ហាញលើវិក្កយបត្រ ដើម្បីអតិថិជនអាចផ្ទេរប្រាក់តាម ABA, ACLEDA ឬ Wing។')}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              <div className="md:col-span-7 space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    {t('Primary Bank Name *', 'ឈ្មោះធនាគារចម្បង *')}
                  </label>
                  <select
                    value={businessData.bankAccount?.bankName || 'ABA Bank'}
                    onChange={(e) =>
                      setBusinessData({
                        ...businessData,
                        bankAccount: {
                          ...businessData.bankAccount!,
                          bankName: e.target.value,
                        },
                      })
                    }
                    className="w-full px-3.5 py-2.5 text-xs font-bold border border-slate-300 rounded-xl bg-white"
                  >
                    <option value="ABA Bank">{t('ABA Bank', 'ធនាគារ ABA')}</option>
                    <option value="ACLEDA Bank">{t('ACLEDA Bank', 'ធនាគារ អេស៊ីលីដា')}</option>
                    <option value="Wing Bank">{t('Wing Bank', 'ធនាគារ វីង')}</option>
                    <option value="Canadia Bank">{t('Canadia Bank', 'ធនាគារ កាណាឌីយ៉ា')}</option>
                    <option value="Bakong KHQR">{t('National Bank of Cambodia Bakong', 'ប្រព័ន្ធបាគង (ធនាគារជាតិ)')}</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    {t('Bank Account Name (as on card) *', 'ឈ្មោះម្ចាស់គណនី *')}
                  </label>
                  <input
                    type="text"
                    value={businessData.bankAccount?.accountName || ''}
                    onChange={(e) =>
                      setBusinessData({
                        ...businessData,
                        bankAccount: {
                          ...businessData.bankAccount!,
                          accountName: e.target.value.toUpperCase(),
                        },
                      })
                    }
                    placeholder={t('e.g. ACCOUNT HOLDER NAME', 'ឧ. ឈ្មោះម្ចាស់គណនី')}
                    className="w-full px-3.5 py-2.5 text-xs font-bold uppercase border border-slate-300 rounded-xl"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    {t('Account Number *', 'លេខគណនីធនាគារ *')}
                  </label>
                  <input
                    type="text"
                    value={businessData.bankAccount?.accountNumber || ''}
                    onChange={(e) =>
                      setBusinessData({
                        ...businessData,
                        bankAccount: {
                          ...businessData.bankAccount!,
                          accountNumber: e.target.value,
                        },
                      })
                    }
                    placeholder="e.g. 001 234 567"
                    className="w-full px-3.5 py-2.5 text-xs font-mono font-bold border border-slate-300 rounded-xl"
                  />
                </div>
              </div>

              {/* KHQR Live Preview Box */}
              <div className="md:col-span-5 flex flex-col items-center justify-center p-4 bg-slate-50 border border-slate-200 rounded-2xl">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2">
                  {t('Bank Transfer Preview', 'គំរូព័ត៌មានធនាគារ')}
                </span>
                <KhqrBadge
                  bankName={businessData.bankAccount?.bankName || 'ABA Bank'}
                  accountName={businessData.bankAccount?.accountName || 'CREATOR'}
                  accountNumber={businessData.bankAccount?.accountNumber || '000 000 000'}
                  amount={100}
                  size={140}
                />
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Pricing & Currency */}
        {step === 3 && (
          <div className="space-y-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
                {t('Step 3 of 4', 'ជំហាន ៣ នៃ ៤')}
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-slate-900 mt-1">
                {t('Currency & Pricing Preferences', 'រូបិយប័ណ្ណ និងការកំណត់តម្លៃ')}
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                {t('Choose your default currency and standard Cambodian payment schedule.', 'ជ្រើសរើសរូបិយប័ណ្ណលំនាំដើម និងលក្ខខណ្ឌទូទាត់ស្តង់ដាររបស់អ្នក។')}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  {t('Default Document Currency', 'រូបិយប័ណ្ណលំនាំដើម')}
                </label>
                <select
                  value={businessData.defaultCurrency}
                  onChange={(e) =>
                    setBusinessData({ ...businessData, defaultCurrency: e.target.value as Currency })
                  }
                  className="w-full px-3.5 py-2.5 text-xs font-bold border border-slate-300 rounded-xl bg-white"
                >
                  <option value="USD">{t('USD ($) — Standard for Commercial Deals', 'USD ($) — ស្តង់ដារពាណិជ្ជកម្ម')}</option>
                  <option value="KHR">{t('KHR (៛) — Khmer Riel', 'KHR (៛) — ប្រាក់រៀលខ្មែរ')}</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  {t('Exchange Rate (KHR per 1 USD)', 'អត្រាប្តូរប្រាក់ (រៀលក្នុង ១ ដុល្លារ)')}
                </label>
                <input
                  type="number"
                  value={businessData.khrExchangeRate}
                  onChange={(e) =>
                    setBusinessData({
                      ...businessData,
                      khrExchangeRate: parseFloat(e.target.value) || 4100,
                    })
                  }
                  className="w-full px-3.5 py-2.5 text-xs font-mono font-bold border border-slate-300 rounded-xl"
                />
                <span className="text-[10px] text-slate-400 mt-1 block">{t('Standard rate: 4,100 KHR', 'អត្រាស្តង់ដារ: ៤,១០០ រៀល')}</span>
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  {t('Default Payment Terms', 'លក្ខខណ្ឌទូទាត់លំនាំដើម')}
                </label>
                <input
                  type="text"
                  value={businessData.defaultPaymentTerms || ''}
                  onChange={(e) =>
                    setBusinessData({ ...businessData, defaultPaymentTerms: e.target.value })
                  }
                  placeholder={t('e.g. 50% deposit before filming, balance 50% upon final delivery via ABA Bank', 'ឧ. កក់ ៥០% មុនចាប់ផ្តើម និង ៥០% ទៀតពេលប្រគល់ការងារតាមធនាគារ ABA')}
                  className="w-full px-3.5 py-2.5 text-xs border border-slate-300 rounded-xl"
                />
              </div>
            </div>
          </div>
        )}

        {/* Step 4: Popular Services */}
        {step === 4 && (
          <div className="space-y-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
                {t('Step 4 of 4', 'ជំហាន ៤ នៃ ៤')}
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-slate-900 mt-1">
                {t('Optional Starter Service Packages', 'កញ្ចប់សេវាកម្មចាប់ផ្តើម (ស្រេចចិត្ត)')}
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                {t('Pick any optional starter items to add to your service library, or skip and create your own custom services on the dashboard.', 'ជ្រើសរើសកញ្ចប់សេវាកម្មចាប់ផ្តើមខាងក្រោម ឬរំលងដើម្បីបង្កើតសេវាកម្មផ្ទាល់ខ្លួននៅលើផ្ទាំងគ្រប់គ្រង។')}
              </p>
            </div>

            <div className="space-y-2.5">
              {popularServices.map((srv) => {
                const isSelected = selectedServices.includes(srv.name);
                return (
                  <div
                    key={srv.name}
                    onClick={() => toggleService(srv.name)}
                    className={`p-3 rounded-2xl border transition-all cursor-pointer flex items-center justify-between gap-4 ${
                      isSelected
                        ? 'bg-indigo-50/70 border-indigo-300 shadow-xs'
                        : 'bg-white border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-5 h-5 rounded-md flex items-center justify-center text-white ${
                          isSelected ? 'bg-indigo-600' : 'border border-slate-300'
                        }`}
                      >
                        {isSelected && <CheckCircle2 className="w-3.5 h-3.5" />}
                      </div>
                      <div>
                        <div className="font-bold text-xs text-slate-900">{srv.name}</div>
                        <span className="text-[10px] text-slate-400 uppercase font-semibold">
                          {srv.category}
                        </span>
                      </div>
                    </div>
                    <div className="font-mono font-bold text-xs text-slate-900">
                      ${srv.defaultPrice}.00
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Action Controls */}
        <div className="pt-8 border-t border-slate-100 flex items-center justify-between mt-8">
          {step > 1 ? (
            <button
              onClick={handleBack}
              className="px-4 py-2.5 text-xs font-bold text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{t('Back', 'ត្រឡប់ក្រោយ')}</span>
            </button>
          ) : (
            <div />
          )}

          <button
            onClick={handleNext}
            className="px-6 py-2.5 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 shadow-sm shadow-indigo-200 rounded-xl transition-all flex items-center gap-2 active:scale-95 cursor-pointer"
          >
            <span>
              {step === 4
                ? t('Complete Setup & Open Dashboard', 'បញ្ចប់ការដំឡើង និងបើកផ្ទាំងគ្រប់គ្រង')
                : t('Next Step', 'ជំហានបន្ទាប់')}
            </span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
