import React from 'react';
import { QuotationStatus, InvoiceStatus, Language } from '../../types';
import { translations } from '../../services/i18n';

interface BadgeProps {
  status: QuotationStatus | InvoiceStatus;
  lang?: Language;
  size?: 'sm' | 'md';
}

export const StatusBadge: React.FC<BadgeProps> = ({ status, lang = 'en', size = 'md' }) => {
  const t = translations[lang];

  let colorClasses = 'bg-slate-100 text-slate-700 border-slate-200';
  let label = status as string;

  switch (status) {
    // Quote statuses
    case 'draft':
      colorClasses = 'bg-slate-100 text-slate-700 border-slate-200';
      label = t.draft;
      break;
    case 'sent':
      colorClasses = 'bg-blue-50 text-blue-700 border-blue-200';
      label = t.sent;
      break;
    case 'viewed':
      colorClasses = 'bg-purple-50 text-purple-700 border-purple-200';
      label = t.viewed;
      break;
    case 'accepted':
      colorClasses = 'bg-emerald-50 text-emerald-700 border-emerald-200';
      label = t.accepted;
      break;
    case 'declined':
      colorClasses = 'bg-rose-50 text-rose-700 border-rose-200';
      label = t.declined;
      break;
    case 'expired':
      colorClasses = 'bg-amber-50 text-amber-700 border-amber-200';
      label = t.expired;
      break;

    // Invoice statuses
    case 'unpaid':
      colorClasses = 'bg-amber-50 text-amber-800 border-amber-200';
      label = t.unpaid;
      break;
    case 'partially_paid':
      colorClasses = 'bg-sky-50 text-sky-800 border-sky-200';
      label = t.partiallyPaid;
      break;
    case 'paid':
      colorClasses = 'bg-emerald-50 text-emerald-800 border-emerald-200';
      label = t.paid;
      break;
    case 'overdue':
      colorClasses = 'bg-rose-50 text-rose-800 border-rose-200';
      label = t.overdue;
      break;
    case 'cancelled':
      colorClasses = 'bg-slate-100 text-slate-500 border-slate-200';
      label = t.cancelled;
      break;
  }

  const sizeClasses =
    size === 'sm'
      ? 'px-2 py-0.5 text-xs font-medium'
      : 'px-2.5 py-1 text-xs font-semibold';

  return (
    <span
      className={`inline-flex items-center rounded-full border tracking-wide whitespace-nowrap uppercase ${colorClasses} ${sizeClasses}`}
    >
      <span className="w-1.5 h-1.5 rounded-full mr-1.5 bg-current opacity-70" />
      {label}
    </span>
  );
};
