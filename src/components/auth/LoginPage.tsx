import React, { useState } from 'react';
import { Mail, Lock, ArrowRight, Sparkles, CheckCircle2, ArrowLeft } from 'lucide-react';
import { Language } from '../../types';
import { pickLang } from '../../services/i18n';

interface LoginPageProps {
  lang: Language;
  notice?: string;
  onLoginSuccess: (userEmail: string) => void;
  onNavigateRegister: () => void;
  onNavigateLanding: () => void;
  onSelectLanguage: (l: Language) => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({
  lang,
  notice,
  onLoginSuccess,
  onNavigateRegister,
  onNavigateLanding,
  onSelectLanguage,
}) => {
  const t = (en: string, km: string) => pickLang(lang, en, km);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [infoMsg, setInfoMsg] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) {
      setError(t('Please enter your email', 'សូមបញ្ចូលអ៊ីមែលរបស់អ្នក'));
      return;
    }
    onLoginSuccess(email.trim());
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8 selection:bg-indigo-500 selection:text-white">
      {/* Top bar with back and language */}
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
          <span className="text-xl font-black tracking-tight text-slate-900">
            QuoteMe
          </span>
        </div>
        <h2 className="text-center text-2xl font-extrabold tracking-tight text-slate-900">
          {t('Sign in to your Creator Studio', 'ចូលទៅកាន់ស្ទូឌីយោរបស់អ្នក')}
        </h2>
        <p className="mt-1 text-center text-xs text-slate-500">
          {t('Manage bilingual Cambodian quotes, invoices, and ABA payments', 'គ្រប់គ្រងសម្រង់តម្លៃ វិក្កយបត្រ និងការទូទាត់នៅកម្ពុជាជា ២ ភាសា')}
        </p>
      </div>

      <div className="mt-6 sm:mx-auto sm:w-full sm:max-w-md px-4 sm:px-0">
        <div className="bg-white py-8 px-6 shadow-sm border border-slate-200 rounded-3xl sm:px-8 space-y-6">
          {error && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-xs text-red-600 font-medium">
              {error}
            </div>
          )}

          {(infoMsg || notice) && (
            <div className="p-3 bg-indigo-50 border border-indigo-200 rounded-xl text-xs text-indigo-700 font-medium">
              {infoMsg || notice}
            </div>
          )}

          <form className="space-y-4" onSubmit={handleSubmit}>
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                {t('Email Address', 'អាសយដ្ឋានអ៊ីមែល')}
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3 pointer-events-none" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="creator@studio.com.kh"
                  className="w-full pl-10 pr-3.5 py-2.5 text-xs font-medium border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                  {t('Password', 'ពាក្យសម្ងាត់')}
                </label>
                <button
                  type="button"
                  onClick={() =>
                    setInfoMsg(
                      t(
                        'This workspace stores your data locally in your browser. Enter your email to open your workspace, or register a new profile below.',
                        'ទិន្នន័យត្រូវបានរក្សាទុកក្នុងកម្មវិធីរុករករបស់អ្នក។ សូមបញ្ចូលអ៊ីមែលដើម្បីបើកកន្លែងការងារ ឬចុះឈ្មោះគណនីថ្មីខាងក្រោម។'
                      )
                    )
                  }
                  className="text-xs font-bold text-indigo-600 hover:text-indigo-800 cursor-pointer"
                >
                  {t('Forgot?', 'ភ្លេចពាក្យសម្ងាត់?')}
                </button>
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3 pointer-events-none" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-3.5 py-2.5 text-xs font-medium border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white"
                />
              </div>
            </div>

            <div className="flex items-center justify-between pt-1">
              <label className="flex items-center gap-2 text-xs text-slate-600 cursor-pointer">
                <input type="checkbox" defaultChecked className="rounded border-slate-300 text-indigo-600" />
                <span>{t('Remember me', 'ចងចាំខ្ញុំ')}</span>
              </label>
              <span className="text-[11px] text-slate-400">{t('Secured with 256-bit SSL', 'សុវត្ថិភាព 256-bit SSL')}</span>
            </div>

            <button
              type="submit"
              className="w-full py-3 px-4 rounded-xl text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 shadow-sm shadow-indigo-200 transition-all flex items-center justify-center gap-2 active:scale-95 cursor-pointer"
            >
              <span>{t('Sign In', 'ចូលគណនី')}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <div className="text-center pt-4 border-t border-slate-100 text-xs text-slate-500">
            {t("Don't have an account yet?", 'មិនទាន់មានគណនីមែនទេ?')}{' '}
            <button
              type="button"
              onClick={onNavigateRegister}
              className="font-bold text-indigo-600 hover:text-indigo-800 cursor-pointer"
            >
              {t('Get started free →', 'ចាប់ផ្តើមដោយឥតគិតថ្លៃ →')}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
