import React from 'react';
import {
  FileText,
  Receipt,
  Globe,
  Plus,
  Sparkles,
  Search,
} from 'lucide-react';
import { Language, Business, User } from '../../types';
import { translations, pickLang } from '../../services/i18n';

interface NavbarProps {
  currentLang?: Language;
  lang?: Language;
  onLanguageChange: (lang: Language) => void;
  onCreateQuote: () => void;
  onCreateInvoice: () => void;
  business: Business;
  user?: User;
  onSearchClick?: () => void;
  onOpenSettings?: () => void;
  currentView?: any;
  onNavigate?: (view: any) => void;
  currencyMode?: any;
  onCurrencyModeChange?: (mode: any) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentLang,
  lang,
  onLanguageChange,
  onCreateQuote,
  onCreateInvoice,
  business,
  user,
  onOpenSettings,
  onNavigate,
}) => {
  const activeLang = lang || currentLang || 'en';
  const t = translations[activeLang];
  const tx = (en: string, km: string) => pickLang(activeLang, en, km);

  const handleSettingsClick = () => {
    if (onOpenSettings) onOpenSettings();
    else if (onNavigate) onNavigate('settings');
  };

  return (
    <header className="sticky top-0 z-30 bg-white border-b border-slate-200/80 backdrop-blur-md bg-white/90 no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          {/* Logo & Brand */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-600 via-indigo-700 to-violet-800 flex items-center justify-center text-white shadow-md shadow-indigo-200">
              <span className="font-black text-lg tracking-tighter">Q</span>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-slate-900 text-lg tracking-tight">
                  Quote<span className="text-indigo-600">Me</span>
                </span>
                <span className="hidden sm:inline-block px-1.5 py-0.5 text-[10px] font-bold bg-indigo-50 text-indigo-700 border border-indigo-200/60 rounded-md">
                  {tx('Cambodia', 'កម្ពុជា')}
                </span>
              </div>
              <p className="hidden md:block text-[11px] text-slate-500 font-medium truncate max-w-[200px]">
                {business.name || tx('My Workspace', 'កន្លែងធ្វើការរបស់ខ្ញុំ')}
              </p>
            </div>
          </div>

          {/* Center quick info pill */}
          <div className="hidden lg:flex items-center gap-3">
            <div className="flex items-center gap-2 text-xs text-slate-500 bg-slate-100/80 px-3 py-1.5 rounded-full border border-slate-200">
              <Sparkles className="w-3.5 h-3.5 text-indigo-500" />
              <span>
                1 USD = <span className="font-semibold text-slate-800">{business.khrExchangeRate || 4100} KHR</span>
              </span>
              <span className="text-slate-300">|</span>
              <span className="font-medium text-emerald-700">{tx('ABA & Bakong Ready', 'រួចរាល់សម្រាប់ ABA & បាគង')}</span>
            </div>
          </div>

          {/* Right Action buttons */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Language Switcher */}
            <div className="flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200">
              <button
                type="button"
                onClick={() => onLanguageChange('en')}
                className={`px-2.5 py-1 text-xs font-semibold rounded-lg transition-all ${
                  activeLang === 'en'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => onLanguageChange('km')}
                className={`px-2.5 py-1 text-xs font-semibold rounded-lg transition-all ${
                  activeLang === 'km'
                    ? 'bg-white text-indigo-700 shadow-xs font-kantumruy'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                ខ្មែរ
              </button>
            </div>

            {/* Secondary CTA: Create Invoice */}
            <button
              onClick={onCreateInvoice}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 text-xs sm:text-sm font-semibold text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-xl transition-all shadow-xs active:scale-95"
            >
              <Receipt className="w-4 h-4 text-slate-600" />
              <span>{t.createInvoice}</span>
            </button>

            {/* Primary CTA: Create Quote */}
            <button
              onClick={onCreateQuote}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl transition-all shadow-sm hover:shadow-md hover:shadow-indigo-200 active:scale-95"
            >
              <Plus className="w-4 h-4" />
              <span>{t.createQuote}</span>
            </button>

            {/* Profile Avatar / Settings trigger */}
            <button
              onClick={handleSettingsClick}
              className="flex items-center gap-2 p-1 pl-1.5 pr-2 rounded-xl hover:bg-slate-100 transition-colors border border-transparent hover:border-slate-200 cursor-pointer"
              title={tx('Business Settings & Profile', 'ការកំណត់ និងព័ត៌មានអាជីវកម្ម')}
            >
              {business.logoUrl || user?.avatarUrl ? (
                <img
                  src={business.logoUrl || user?.avatarUrl}
                  alt={business.ownerName || business.name || 'Profile'}
                  className="w-8 h-8 rounded-lg object-cover border border-slate-200 shadow-xs"
                />
              ) : (
                <div className="w-8 h-8 rounded-lg bg-indigo-100 text-indigo-700 font-bold text-xs flex items-center justify-center border border-indigo-200">
                  {(business.ownerName || business.name || 'Q').trim().charAt(0).toUpperCase()}
                </div>
              )}
              <span className="hidden md:block text-xs font-semibold text-slate-700 max-w-[110px] truncate text-left">
                {business.ownerName || business.name || tx('Setup Profile', 'រៀបចំព័ត៌មាន')}
              </span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
