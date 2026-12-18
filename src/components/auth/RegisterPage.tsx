import React, { useState } from 'react';
import { Mail, Lock, User, Building, Phone, ArrowRight, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { Currency, Language } from '../../types';
import { pickLang } from '../../services/i18n';

interface RegisterPageProps {
  lang: Language;
  onRegisterSuccess: (accountData: {
    name: string;
    businessName: string;
    email: string;
    phone: string;
    currency: Currency;
  }) => void;
  onSkipToOnboarding?: () => void;
  onNavigateLogin: () => void;
  onNavigateLanding: () => void;
  onSelectLanguage: (l: Language) => void;
}

export const RegisterPage: React.FC<RegisterPageProps> = ({
  lang,
  onRegisterSuccess,
  onSkipToOnboarding,
  onNavigateLogin,
  onNavigateLanding,
  onSelectLanguage,
}) => {
  const t = (en: string, km: string) => pickLang(lang, en, km);
  const [name, setName] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [currency, setCurrency] = useState<Currency>('USD');
  const [agreeTerms, setAgreeTerms] = useState(true);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !name) return;
    onRegisterSuccess({
      name,
      businessName: businessName || `${name} Studio`,
      email,
      phone,
      currency,
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center py-10 sm:px-6 lg:px-8 selection:bg-indigo-500 selection:text-white">
      {/* Top Bar */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between max-w-5xl mx-auto px-4">
        <button
          onClick={onNavigateLanding}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-indigo-600 transition-colors p-2 rounded-xl hover:bg-slate-200/60 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{t('Back to Home', 'ត្រឡប់ទៅទំព័រដើម')}</span>
        </button>

        <div className="flex items-center bg-white p-1 rounded-xl border border-slate-200 shadow-xs">
          <button
            onClick={() => onSelectLanguage('en')}
            className={`px-2.5 py-1 text-xs font-bold rounded-lg transition-all cursor-pointer ${
              lang === 'en' ? 'bg-indigo-600 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            EN
          </button>
          <button
            onClick={() => onSelectLanguage('km')}
            className={`px-2.5 py-1 text-xs font-bold rounded-lg font-kantumruy transition-all cursor-pointer ${
              lang === 'km' ? 'bg-indigo-600 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            ខ្មែរ
          </button>
        </div>
      </div>

      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="flex items-center justify-center gap-2 mb-2">
          <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white font-black text-lg shadow-sm shadow-indigo-200">
            Q
          </div>
          <span className="text-xl font-black tracking-tight text-slate-900">QuoteMe</span>
        </div>
        <h2 className="text-center text-2xl font-extrabold tracking-tight text-slate-900">
          {t('Create your Creator Account', 'បង្កើតគណនីអ្នកបង្កើតមាតិកា')}
        </h2>
        <p className="mt-1 text-center text-xs text-slate-500">
          {t('Start issuing bilingual quotes and invoices with ABA & ACLEDA support', 'ចាប់ផ្តើមចេញសម្រង់តម្លៃ និងវិក្កយបត្រ ២ ភាសា ជាមួយធនាគារកម្ពុជា')}
        </p>
      </div>

      <div className="mt-6 sm:mx-auto sm:w-full sm:max-w-lg px-4 sm:px-0">
        <div className="bg-white py-8 px-6 shadow-sm border border-slate-200 rounded-3xl sm:px-8 space-y-6">
          <form className="space-y-4" onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  {t('Your Full Name *', 'ឈ្មោះពេញរបស់អ្នក *')}
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-3 pointer-events-none" />
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={t('Your Full Name', 'ឈ្មោះពេញរបស់អ្នក')}
                    className="w-full pl-10 pr-3.5 py-2.5 text-xs font-medium border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  {t('Brand / Studio Name', 'ឈ្មោះម៉ាក ឬស្ទូឌីយោ')}
                </label>
                <div className="relative">
                  <Building className="w-4 h-4 text-slate-400 absolute left-3.5 top-3 pointer-events-none" />
                  <input
                    type="text"
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    placeholder={t('Your Studio or Business Name', 'ឈ្មោះស្ទូឌីយោ ឬអាជីវកម្ម')}
                    className="w-full pl-10 pr-3.5 py-2.5 text-xs font-medium border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  {t('Work Email *', 'អ៊ីមែលការងារ *')}
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3 pointer-events-none" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full pl-10 pr-3.5 py-2.5 text-xs font-medium border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  {t('Cambodia Phone / Telegram', 'លេខទូរស័ព្ទ / Telegram')}
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-3 pointer-events-none" />
                  <input
                    type="text"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+855 12 345 678"
                    className="w-full pl-10 pr-3.5 py-2.5 text-xs font-medium border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  {t('Password *', 'ពាក្យសម្ងាត់ *')}
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3 pointer-events-none" />
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder={t('Minimum 8 characters', 'យ៉ាងតិច ៨ តួអក្សរ')}
                    className="w-full pl-10 pr-3.5 py-2.5 text-xs font-medium border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  {t('Primary Currency', 'រូបិយប័ណ្ណចម្បង')}
                </label>
                <select
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value as Currency)}
                  className="w-full px-3.5 py-2.5 text-xs font-bold border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none bg-white"
                >
                  <option value="USD">{t('USD ($) — Most Common in Cambodia', 'USD ($) — ប្រើទូទៅនៅកម្ពុជា')}</option>
                  <option value="KHR">{t('KHR (៛) — Khmer Riel', 'KHR (៛) — ប្រាក់រៀលខ្មែរ')}</option>
                </select>
              </div>
            </div>

            <div className="pt-1">
              <label className="flex items-start gap-2.5 text-xs text-slate-600 cursor-pointer">
                <input
                  type="checkbox"
                  required
                  checked={agreeTerms}
                  onChange={(e) => setAgreeTerms(e.target.checked)}
                  className="mt-0.5 rounded border-slate-300 text-indigo-600"
                />
                <span>
                  {t(
                    'I agree to the Terms of Service and Privacy Policy for Cambodian freelance & business invoicing.',
                    'ខ្ញុំយល់ព្រមតាមលក្ខខណ្ឌប្រើប្រាស់ និងគោលការណ៍ឯកជនភាពសម្រាប់ការចេញវិក្កយបត្រនៅកម្ពុជា។'
                  )}
                </span>
              </label>
            </div>

            <button
              type="submit"
              className="w-full py-3 px-4 rounded-xl text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 shadow-sm shadow-indigo-200 transition-all flex items-center justify-center gap-2 active:scale-95 cursor-pointer"
            >
              <span>{t('Create Account & Start Onboarding', 'បង្កើតគណនី និងចាប់ផ្តើមដំឡើង')}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <div className="text-center pt-2 text-xs text-slate-500 border-t border-slate-100 space-y-2">
            <div>
              {t('Already have an account?', 'មានគណនីរួចហើយមែនទេ?')}{' '}
              <button
                type="button"
                onClick={onNavigateLogin}
                className="font-bold text-indigo-600 hover:text-indigo-800 cursor-pointer"
              >
                {t('Sign in here →', 'ចូលគណនីនៅទីនេះ →')}
              </button>
            </div>
            {onSkipToOnboarding && (
              <div>
                <button
                  type="button"
                  onClick={onSkipToOnboarding}
                  className="text-xs font-bold text-slate-600 hover:text-indigo-600 underline underline-offset-2 cursor-pointer"
                >
                  {t('Continue directly to Setup & Dashboard →', 'បន្តទៅកាន់ការដំឡើង និងផ្ទាំងគ្រប់គ្រងដោយផ្ទាល់ →')}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
