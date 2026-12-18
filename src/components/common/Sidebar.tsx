import React from 'react';
import {
  LayoutDashboard,
  FileText,
  Receipt,
  Users,
  Briefcase,
  CreditCard,
  Palette,
  Settings,
  Building,
  ExternalLink,
  Sparkles,
  LogOut,
} from 'lucide-react';
import { Language, ViewMode } from '../../types';
import { translations, pickLang } from '../../services/i18n';

interface SidebarProps {
  currentTab?: string;
  currentView?: ViewMode;
  onSelectTab?: (tab: any) => void;
  onNavigate: (view: ViewMode) => void;
  lang: Language;
  quoteBadgeCount?: number;
  invoiceBadgeCount?: number;
  quotesCount?: number;
  invoicesCount?: number;
  clientsCount?: number;
  servicesCount?: number;
  paymentsCount?: number;
  onSignOut?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentView = 'dashboard',
  onNavigate,
  lang,
  quotesCount,
  invoicesCount,
  clientsCount,
  servicesCount,
  paymentsCount,
  onSignOut,
}) => {
  const t = translations[lang];
  const tx = (en: string, km: string) => pickLang(lang, en, km);

  const navItems: Array<{
    id: ViewMode;
    label: string;
    icon: React.ElementType;
    badge?: number;
  }> = [
    { id: 'dashboard', label: t.dashboard, icon: LayoutDashboard },
    {
      id: 'quotes',
      label: t.quotes,
      icon: FileText,
      badge: quotesCount && quotesCount > 0 ? quotesCount : undefined,
    },
    {
      id: 'invoices',
      label: t.invoices,
      icon: Receipt,
      badge: invoicesCount && invoicesCount > 0 ? invoicesCount : undefined,
    },
    { id: 'clients', label: t.clients, icon: Users, badge: clientsCount },
    { id: 'services', label: t.services, icon: Briefcase },
    { id: 'payments', label: t.payments, icon: CreditCard, badge: paymentsCount },
    { id: 'templates', label: tx('Templates', 'គំរូឯកសារ'), icon: Palette },
    { id: 'business-profile', label: tx('Business Profile', 'ព័ត៌មានអាជីវកម្ម'), icon: Building },
    { id: 'settings', label: t.settings, icon: Settings },
  ];

  return (
    <aside className="w-60 shrink-0 hidden md:flex flex-col justify-between py-6 pr-6 no-print">
      <div className="space-y-6">
        <nav className="space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all ${
                  isActive
                    ? 'bg-indigo-600 text-white shadow-sm shadow-indigo-100'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon
                    className={`w-4 h-4 ${
                      isActive ? 'text-white' : 'text-slate-400 group-hover:text-slate-600'
                    }`}
                  />
                  <span>{item.label}</span>
                </div>
                {item.badge !== undefined && (
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      isActive
                        ? 'bg-white/20 text-white'
                        : 'bg-indigo-50 text-indigo-700 border border-indigo-200/50'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Public Landing & Auth Links */}
        <div className="pt-4 border-t border-slate-200/80 space-y-1">
          <div className="px-3.5 text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">
            {tx('External & Public', 'ទំព័រខាងក្រៅ និងសាធារណៈ')}
          </div>
          <button
            onClick={() => onNavigate('landing')}
            className="w-full flex items-center justify-between px-3.5 py-2 rounded-xl text-xs font-semibold text-slate-500 hover:text-indigo-600 hover:bg-slate-100 transition-colors"
          >
            <span>{tx('Landing Page', 'ទំព័រដើម')}</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => onNavigate('onboarding')}
            className="w-full flex items-center justify-between px-3.5 py-2 rounded-xl text-xs font-semibold text-slate-500 hover:text-indigo-600 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <span>{tx('Setup Wizard', 'កម្មវិធីរៀបចំ')}</span>
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
          </button>
          {onSignOut && (
            <button
              type="button"
              onClick={onSignOut}
              className="w-full flex items-center justify-between px-3.5 py-2 rounded-xl text-xs font-semibold text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
            >
              <span>{tx('Sign Out', 'ចាកចេញ')}</span>
              <LogOut className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Quick Tip Banner */}
      <div className="mt-6 space-y-3">
        <div className="p-3 bg-gradient-to-br from-indigo-50/80 to-purple-50/60 rounded-2xl border border-indigo-100/80">
          <div className="text-[11px] font-bold text-indigo-900 flex items-center gap-1.5">
            <span>{tx('Fast Quotation Tip', 'គន្លឹះបង្កើតសម្រង់តម្លៃរហ័ស')}</span>
          </div>
          <p className="text-[10px] text-slate-600 mt-1 leading-relaxed">
            {tx(
              'Include your ABA, ACLEDA, or Wing bank transfer details in USD and KHR for fast client deposits.',
              'បន្ថែមព័ត៌មានផ្ទេរប្រាក់ ABA, ACLEDA ឬ Wing ជា USD និង KHR ដើម្បីទទួលប្រាក់កក់ពីអតិថិជនបានរហ័ស។'
            )}
          </p>
        </div>
      </div>
    </aside>
  );
};
