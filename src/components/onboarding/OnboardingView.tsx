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
import { KhqrBadge } from '../common/KhqrBadge';

interface OnboardingViewProps {
  initialBusiness: Business;
  lang: Language;
  onComplete: (updatedBusiness: Business, selectedServices: Partial<Service>[]) => void;
  onSkipToDashboard: () => void;
}

const DEFAULT_POPULAR_SERVICES = [
  { name: '1x YouTube Sponsored Review', defaultPrice: 850, currency: 'USD' as Currency, category: 'Video' },
  { name: '2x TikTok Product Reels', defaultPrice: 400, currency: 'USD' as Currency, category: 'Social Media' },
  { name: 'Half-Day Commercial Photography', defaultPrice: 350, currency: 'USD' as Currency, category: 'Photography' },
  { name: 'Full Video Production & Editing', defaultPrice: 650, currency: 'USD' as Currency, category: 'Production' },
  { name: 'Monthly Social Media Management', defaultPrice: 500, currency: 'USD' as Currency, category: 'Retainer' },
];

export const OnboardingView: React.FC<OnboardingViewProps> = ({
  initialBusiness,
  lang,
  onComplete,
  onSkipToDashboard,
}) => {
  const [step, setStep] = useState<number>(1);
  const [businessData, setBusinessData] = useState<Business>({
    ...initialBusiness,
    bankAccount: initialBusiness.bankAccount || initialBusiness.paymentDetails || {
      bankName: 'ABA Bank',
      accountName: 'SOPHEAK MEDIA',
      accountNumber: '001 234 567',
      currency: 'USD',
    },
  });

  const [services, setServices] = useState(DEFAULT_POPULAR_SERVICES);
  const [selectedServices, setSelectedServices] = useState<string[]>(
    DEFAULT_POPULAR_SERVICES.slice(0, 3).map((s) => s.name)
  );

  const toggleService = (name: string) => {
    setSelectedServices((prev) =>
      prev.includes(name) ? prev.filter((s) => s !== name) : [...prev, name]
    );
  };

  const handleNext = () => {
    if (step < 4) {
      setStep(step + 1);
    } else {
      const chosen = services.filter((s) => selectedServices.includes(s.name));
      onComplete(businessData, chosen);
    }
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4 sm:px-6 lg:px-8 flex flex-col justify-between selection:bg-indigo-500 selection:text-white">
      {/* Top Header */}
      <div className="max-w-3xl mx-auto w-full flex items-center justify-between pb-6 border-b border-slate-200">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-indigo-600 text-white font-black flex items-center justify-center text-sm">
            Q
          </div>
          <span className="font-extrabold text-slate-900 text-base">Creator Setup Wizard</span>
        </div>
        <button
          onClick={onSkipToDashboard}
          className="text-xs font-semibold text-slate-500 hover:text-indigo-600 transition-colors"
        >
          Skip to Dashboard →
        </button>
      </div>

      {/* Wizard Progress Bar */}
      <div className="max-w-3xl mx-auto w-full my-6">
        <div className="flex items-center justify-between text-xs font-bold text-slate-400 mb-2">
          <span className={step >= 1 ? 'text-indigo-600' : ''}>1. Business Profile</span>
          <span className={step >= 2 ? 'text-indigo-600' : ''}>2. Bank & KHQR</span>
          <span className={step >= 3 ? 'text-indigo-600' : ''}>3. Pricing & Currency</span>
          <span className={step >= 4 ? 'text-indigo-600' : ''}>4. Service Packages</span>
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
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">Step 1 of 4</span>
              <h2 className="text-xl sm:text-2xl font-black text-slate-900 mt-1">
                Tell us about your Studio or Freelance Brand
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                This information will appear at the header of your bilingual quotations and invoices.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Business / Studio Name *
                </label>
                <input
                  type="text"
                  value={businessData.name}
                  onChange={(e) => setBusinessData({ ...businessData, name: e.target.value })}
                  placeholder="e.g. Sopheak Media Studio"
                  className="w-full px-3.5 py-2.5 text-xs font-semibold border border-slate-300 rounded-xl"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Khmer Script Name (ឈ្មោះជាភាសាខ្មែរ)
                </label>
                <input
                  type="text"
                  value={businessData.khmerName || ''}
                  onChange={(e) => setBusinessData({ ...businessData, khmerName: e.target.value })}
                  placeholder="ឧទាហរណ៍៖ សុភ័ក្រ្ត មេឌា"
                  className="w-full px-3.5 py-2.5 text-xs font-kantumruy font-semibold border border-slate-300 rounded-xl"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Owner / Representative Name *
                </label>
                <input
                  type="text"
                  value={businessData.ownerName}
                  onChange={(e) => setBusinessData({ ...businessData, ownerName: e.target.value })}
                  placeholder="e.g. Sopheak Chan"
                  className="w-full px-3.5 py-2.5 text-xs font-semibold border border-slate-300 rounded-xl"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Phone / Telegram *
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
                  Tagline / Bio
                </label>
                <input
                  type="text"
                  value={businessData.tagline || ''}
                  onChange={(e) => setBusinessData({ ...businessData, tagline: e.target.value })}
                  placeholder="e.g. Creative Video Production & Tech Reviews in Phnom Penh"
                  className="w-full px-3.5 py-2.5 text-xs border border-slate-300 rounded-xl"
                />
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Bank Account & KHQR */}
        {step === 2 && (
          <div className="space-y-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">Step 2 of 4</span>
              <h2 className="text-xl sm:text-2xl font-black text-slate-900 mt-1">
                Configure your Bank & KHQR Scan-to-Pay
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Clients will scan this KHQR badge directly via ABA Mobile, ACLEDA, or Wing to transfer funds.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              <div className="md:col-span-7 space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Primary Bank Name *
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
                    <option value="ABA Bank">ABA Bank</option>
                    <option value="ACLEDA Bank">ACLEDA Bank</option>
                    <option value="Wing Bank">Wing Bank</option>
                    <option value="Canadia Bank">Canadia Bank</option>
                    <option value="Bakong KHQR">National Bank of Cambodia Bakong</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Bank Account Name (as on card) *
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
                    placeholder="e.g. SOPHEAK CHAN"
                    className="w-full px-3.5 py-2.5 text-xs font-bold uppercase border border-slate-300 rounded-xl"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Account Number *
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
                  Live KHQR Scan Badge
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
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">Step 3 of 4</span>
              <h2 className="text-xl sm:text-2xl font-black text-slate-900 mt-1">
                Currency & Pricing Preferences
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Choose your default currency and standard Cambodian payment schedule.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Default Document Currency
                </label>
                <select
                  value={businessData.defaultCurrency}
                  onChange={(e) =>
                    setBusinessData({ ...businessData, defaultCurrency: e.target.value as Currency })
                  }
                  className="w-full px-3.5 py-2.5 text-xs font-bold border border-slate-300 rounded-xl bg-white"
                >
                  <option value="USD">USD ($) — Standard for Commercial Deals</option>
                  <option value="KHR">KHR (៛) — Khmer Riel</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Exchange Rate (KHR per 1 USD)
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
                <span className="text-[10px] text-slate-400 mt-1 block">Standard rate: 4,100 KHR</span>
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Default Payment Terms
                </label>
                <input
                  type="text"
                  value={businessData.defaultPaymentTerms || ''}
                  onChange={(e) =>
                    setBusinessData({ ...businessData, defaultPaymentTerms: e.target.value })
                  }
                  placeholder="e.g. 50% deposit before filming, balance 50% upon final delivery via ABA Bank"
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
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">Step 4 of 4</span>
              <h2 className="text-xl sm:text-2xl font-black text-slate-900 mt-1">
                Select Your Standard Creator Packages
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                We'll prepopulate these into your catalog so you can add them to quotes with 1 click.
              </p>
            </div>

            <div className="space-y-2.5">
              {services.map((srv) => {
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
              className="px-4 py-2.5 text-xs font-bold text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors flex items-center gap-1.5"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </button>
          ) : (
            <div />
          )}

          <button
            onClick={handleNext}
            className="px-6 py-2.5 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 shadow-sm shadow-indigo-200 rounded-xl transition-all flex items-center gap-2 active:scale-95"
          >
            <span>{step === 4 ? 'Complete Setup & Open Dashboard' : 'Next Step'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
