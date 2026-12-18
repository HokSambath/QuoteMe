import React from 'react';
import {
  LayoutDashboard,
  FileText,
  Receipt,
  Users,
  CreditCard,
  Settings,
} from 'lucide-react';
import { Language, ViewMode } from '../../types';
import { translations } from '../../services/i18n';

interface MobileNavProps {
  currentView: ViewMode;
  onNavigate: (view: ViewMode) => void;
  lang: Language;
}

export const MobileNav: React.FC<MobileNavProps> = ({
  currentView,
  onNavigate,
  lang,
}) => {
  const t = translations[lang];

  const tabs: Array<{ id: ViewMode; label: string; icon: React.ElementType }> = [
    { id: 'dashboard', label: t.dashboard, icon: LayoutDashboard },
    { id: 'quotes', label: t.quotes, icon: FileText },
    { id: 'invoices', label: t.invoices, icon: Receipt },
    { id: 'clients', label: t.clients, icon: Users },
    { id: 'payments', label: 'Payments', icon: CreditCard },
    { id: 'settings', label: t.settings, icon: Settings },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 md:hidden py-1 px-2 no-print safe-area-bottom">
      <div className="flex items-center justify-around">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = currentView === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => onNavigate(tab.id)}
              className={`flex flex-col items-center py-1.5 px-2 rounded-xl transition-all ${
                isActive
                  ? 'text-indigo-600 font-bold'
                  : 'text-slate-500 hover:text-slate-800 font-medium'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="text-[10px] mt-0.5">{tab.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
