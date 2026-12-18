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
import { translations } from '../../services/i18n';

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
  onOpenDeveloperInfo?: () => void;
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
  onOpenDeveloperInfo,
  onNavigate,
}) => {
  const activeLang = lang || currentLang || 'en';
  const t = translations[activeLang];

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
                  Cambodia
                </span>
              </div>
              <p className="hidden md:block text-[11px] text-slate-500 font-medium truncate max-w-[200px]">
                {business.name || 'B-win Tech'}
              </p>
            </div>
          </div>

          {/* Center search / quick stats / Developer Info banner */}
          <div className="hidden lg:flex items-center gap-3">
            <div className="flex items-center gap-2 text-xs text-slate-500 bg-slate-100/80 px-3 py-1.5 rounded-full border border-slate-200">
              <Sparkles className="w-3.5 h-3.5 text-indigo-500" />
              <span>
                1 USD = <span className="font-semibold text-slate-800">{business.khrExchangeRate || 4100} KHR</span>
              </span>
              <span className="text-slate-300">|</span>
              <span className="font-medium text-emerald-700">ABA & Bakong Ready</span>
            </div>

            {/* Scraped Developer Info quick button */}
            {onOpenDeveloperInfo && (
              <button
                type="button"
                onClick={onOpenDeveloperInfo}
                className="flex items-center gap-1.5 text-xs text-indigo-700 bg-indigo-50/80 hover:bg-indigo-100/80 px-3 py-1.5 rounded-full border border-indigo-200 transition-colors font-semibold"
                title="View Developer Portfolio & Info scraped from hoksambath.com"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-600"></span>
                <span>Dev: Hok Sambath</span>
              </button>
            )}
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
              className="flex items-center gap-2 p-1 pl-1.5 pr-2 rounded-xl hover:bg-slate-100 transition-colors border border-transparent hover:border-slate-200"
              title="Business Settings & Profile"
            >
              <img
                src={
                  business.logoUrl ||
                  user?.avatarUrl ||
                  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80'
                }
                alt={business.ownerName}
                className="w-8 h-8 rounded-lg object-cover border border-slate-200 shadow-xs"
              />
              <span className="hidden md:block text-xs font-semibold text-slate-700 max-w-[90px] truncate text-left">
                {business.ownerName}
              </span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
