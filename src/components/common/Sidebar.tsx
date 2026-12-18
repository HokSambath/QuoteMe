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
  UserCheck,
  Globe,
} from 'lucide-react';
import { Language, ViewMode } from '../../types';
import { translations } from '../../services/i18n';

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
  onOpenDeveloperInfo?: () => void;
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
  onOpenDeveloperInfo,
}) => {
  const t = translations[lang];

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
    { id: 'payments', label: 'Payments', icon: CreditCard, badge: paymentsCount },
    { id: 'templates', label: 'Templates', icon: Palette },
    { id: 'business-profile', label: 'Business Profile', icon: Building },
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
            External & Public
          </div>
          <button
            onClick={() => onNavigate('landing')}
            className="w-full flex items-center justify-between px-3.5 py-2 rounded-xl text-xs font-semibold text-slate-500 hover:text-indigo-600 hover:bg-slate-100 transition-colors"
          >
            <span>Landing Page</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => onNavigate('onboarding')}
            className="w-full flex items-center justify-between px-3.5 py-2 rounded-xl text-xs font-semibold text-slate-500 hover:text-indigo-600 hover:bg-slate-100 transition-colors"
          >
            <span>Setup Wizard</span>
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
          </button>
        </div>
      </div>

      {/* Developer Profile (Scraped from hoksambath.com) */}
      <div className="mt-6 space-y-3">
        <div className="p-3 bg-slate-900 text-white rounded-2xl shadow-sm border border-slate-800">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-indigo-400">
              Developer Info
            </span>
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
          </div>
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-indigo-600 flex items-center justify-center font-bold text-xs text-white shrink-0 shadow-xs">
              HS
            </div>
            <div className="min-w-0 flex-1">
              <div className="text-xs font-bold text-white truncate">Hok Sambath</div>
              <div className="text-[10px] text-slate-400 truncate">Video Director & Tech Review</div>
            </div>
          </div>
          <div className="mt-2.5 pt-2 border-t border-slate-800/80 flex items-center justify-between gap-1">
            <a
              href="https://hoksambath.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[10px] font-semibold text-indigo-300 hover:text-white flex items-center gap-1 transition-colors"
            >
              <span>hoksambath.com</span>
              <ExternalLink className="w-3 h-3" />
            </a>
            {onOpenDeveloperInfo && (
              <button
                type="button"
                onClick={onOpenDeveloperInfo}
                className="px-2 py-0.5 text-[10px] font-bold bg-white/10 hover:bg-white/20 text-white rounded-md transition-colors"
              >
                Details
              </button>
            )}
          </div>
        </div>

        {/* Cambodian Creator Tip Banner */}
        <div className="p-3 bg-gradient-to-br from-indigo-50/80 to-purple-50/60 rounded-2xl border border-indigo-100/80">
          <div className="text-[11px] font-bold text-indigo-900 flex items-center gap-1.5">
            <span>Fast Quotation Tip</span>
          </div>
          <p className="text-[10px] text-slate-600 mt-1 leading-relaxed">
            Auto-generate NBC-standard KHQR payment codes in USD and KHR for instant ABA deposits.
          </p>
        </div>
      </div>
    </aside>
  );
};
