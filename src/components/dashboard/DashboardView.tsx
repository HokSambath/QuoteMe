import React, { useMemo } from 'react';
import {
  DashboardStats,
  Quotation,
  Invoice,
  Payment,
  Client,
  Business,
  Language,
} from '../../types';
import { translations } from '../../services/i18n';
import { formatCurrency, formatDate, formatPaymentMethodLabel } from '../../utils/formatters';
import { StatusBadge } from '../common/Badge';
import {
  FileText,
  Receipt,
  CheckCircle2,
  AlertCircle,
  Plus,
  ArrowUpRight,
  TrendingUp,
  CreditCard,
  Clock,
  DollarSign,
  Users,
} from 'lucide-react';

interface DashboardViewProps {
  stats: DashboardStats;
  recentQuotes: Quotation[];
  recentInvoices: Invoice[];
  recentPayments?: Payment[];
  clients: Client[];
  business: Business;
  lang: Language;
  onCreateQuote: () => void;
  onCreateInvoice: () => void;
  onAddClient: () => void;
  onNavigateToQuotes: () => void;
  onNavigateToInvoices: () => void;
  onNavigateToPayments?: () => void;
  onPreviewQuote: (quote: Quotation) => void;
  onPreviewInvoice: (invoice: Invoice) => void;
  onRecordPayment: (invoice: Invoice) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  stats,
  recentQuotes,
  recentInvoices,
  recentPayments = [],
  clients,
  business,
  lang,
  onCreateQuote,
  onCreateInvoice,
  onAddClient,
  onNavigateToQuotes,
  onNavigateToInvoices,
  onNavigateToPayments,
  onPreviewQuote,
  onPreviewInvoice,
  onRecordPayment,
}) => {
  const t = translations[lang];

  const clientMap = useMemo(() => {
    return new Map(clients.map((c) => [c.id, c]));
  }, [clients]);

  const invoiceMap = useMemo(() => {
    return new Map(recentInvoices.map((i) => [i.id, i]));
  }, [recentInvoices]);

  return (
    <div className="space-y-6 pb-12">
      {/* Top Banner with Prominent Buttons */}
      <div className="bg-gradient-to-r from-indigo-900 via-indigo-800 to-slate-900 text-white p-6 sm:p-7 rounded-3xl shadow-md flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative overflow-hidden">
        <div className="space-y-1 z-10">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-300">
              Creator Studio Overview
            </span>
            <span className="text-slate-400 text-xs">•</span>
            <span className="text-xs text-indigo-200">
              1 USD = {business.khrExchangeRate || 4100} KHR
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black tracking-tight">
            {business.name || 'My Workspace'}
          </h2>
          <p className="text-xs text-indigo-200 max-w-xl">
            {business.tagline || 'Create clients, bilingual quotations, and invoices with automated KHQR scan-to-pay.'}
          </p>
        </div>

        {/* Prominent Action Buttons requested */}
        <div className="flex flex-wrap items-center gap-3 z-10">
          <button
            onClick={onCreateQuote}
            className="px-5 py-3 text-xs font-extrabold text-indigo-950 bg-white hover:bg-slate-100 rounded-xl shadow-md transition-all active:scale-95 flex items-center gap-2"
          >
            <Plus className="w-4 h-4 text-indigo-600 stroke-[2.5]" />
            <span>+ Create Quote</span>
          </button>

          <button
            onClick={onCreateInvoice}
            className="px-5 py-3 text-xs font-extrabold text-white bg-emerald-600 hover:bg-emerald-700 shadow-md rounded-xl transition-all active:scale-95 flex items-center gap-2"
          >
            <Plus className="w-4 h-4 text-white stroke-[2.5]" />
            <span>+ Create Invoice</span>
          </button>
        </div>
      </div>

      {/* Clean 6-Metric Grid:
          1. Revenue this month
          2. Paid
          3. Outstanding
          4. Overdue
          5. Quotes
          6. Invoices
      */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5">
        {/* 1. Revenue this month */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs hover:border-indigo-300 transition-colors">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Revenue this month
            </span>
            <div className="w-6 h-6 rounded-md bg-indigo-50 text-indigo-600 flex items-center justify-center">
              <TrendingUp className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="mt-2.5">
            <div className="text-lg font-black font-mono text-slate-900">
              ${(stats.revenueThisMonth ?? stats.totalRevenueCollected).toFixed(2)}
            </div>
            <div className="text-[10px] font-mono text-slate-400 mt-0.5">
              {Math.round((stats.revenueThisMonth ?? stats.totalRevenueCollected) * (business.khrExchangeRate || 4100)).toLocaleString()} ៛
            </div>
          </div>
        </div>

        {/* 2. Paid */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs hover:border-emerald-300 transition-colors">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700">
              Paid Total
            </span>
            <div className="w-6 h-6 rounded-md bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <CheckCircle2 className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="mt-2.5">
            <div className="text-lg font-black font-mono text-emerald-700">
              ${(stats.paidTotal ?? stats.totalRevenueCollected).toFixed(2)}
            </div>
            <div className="text-[10px] font-mono text-slate-400 mt-0.5">
              {Math.round((stats.paidTotal ?? stats.totalRevenueCollected) * (business.khrExchangeRate || 4100)).toLocaleString()} ៛
            </div>
          </div>
        </div>

        {/* 3. Outstanding */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs hover:border-amber-300 transition-colors">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-wider text-amber-700">
              Outstanding
            </span>
            <div className="w-6 h-6 rounded-md bg-amber-50 text-amber-600 flex items-center justify-center">
              <Clock className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="mt-2.5">
            <div className="text-lg font-black font-mono text-amber-600">
              ${stats.outstandingBalance.toFixed(2)}
            </div>
            <div className="text-[10px] font-mono text-slate-400 mt-0.5">
              {Math.round(stats.outstandingBalance * (business.khrExchangeRate || 4100)).toLocaleString()} ៛
            </div>
          </div>
        </div>

        {/* 4. Overdue */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs hover:border-red-300 transition-colors">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-wider text-red-600">
              Overdue
            </span>
            <div className="w-6 h-6 rounded-md bg-red-50 text-red-600 flex items-center justify-center">
              <AlertCircle className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="mt-2.5">
            <div className="text-lg font-black font-mono text-red-600">
              ${(stats.overdueAmount ?? 0).toFixed(2)}
            </div>
            <div className="text-[10px] font-mono text-slate-400 mt-0.5">
              {Math.round((stats.overdueAmount ?? 0) * (business.khrExchangeRate || 4100)).toLocaleString()} ៛
            </div>
          </div>
        </div>

        {/* 5. Quotes */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs hover:border-indigo-300 transition-colors">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Quotes
            </span>
            <div className="w-6 h-6 rounded-md bg-indigo-50 text-indigo-600 flex items-center justify-center">
              <FileText className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="mt-2.5">
            <div className="text-lg font-black font-mono text-slate-900">
              {stats.totalQuotations}
            </div>
            <div className="text-[10px] text-indigo-600 font-semibold mt-0.5">
              {stats.acceptedQuotations} accepted
            </div>
          </div>
        </div>

        {/* 6. Invoices */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs hover:border-emerald-300 transition-colors">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Invoices
            </span>
            <div className="w-6 h-6 rounded-md bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <Receipt className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="mt-2.5">
            <div className="text-lg font-black font-mono text-slate-900">
              {stats.totalInvoices}
            </div>
            <div className="text-[10px] text-emerald-700 font-semibold mt-0.5">
              ${stats.totalInvoiced.toFixed(2)} billed
            </div>
          </div>
        </div>
      </div>

      {/* 3 Sections Requested: Recent Quotes, Recent Invoices, Recent Payments */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Section 1: Recent Quotes */}
        <div className="bg-white rounded-3xl border border-slate-200 p-5 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3 border-b border-slate-100 pb-2.5">
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-indigo-600" />
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900">
                  Recent Quotes
                </h3>
              </div>
              <button
                onClick={onNavigateToQuotes}
                className="text-xs font-bold text-indigo-600 hover:text-indigo-800 flex items-center gap-0.5"
              >
                <span>View all</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {recentQuotes.length === 0 ? (
              <p className="text-xs text-slate-400 italic py-6 text-center">No quotes yet.</p>
            ) : (
              <div className="divide-y divide-slate-100">
                {recentQuotes.slice(0, 5).map((quote) => {
                  const client = clientMap.get(quote.clientId);
                  return (
                    <div
                      key={quote.id}
                      onClick={() => onPreviewQuote(quote)}
                      className="py-2.5 px-2 rounded-xl hover:bg-slate-50 transition-colors cursor-pointer flex items-center justify-between gap-2"
                    >
                      <div>
                        <div className="flex items-center gap-1.5">
                          <span className="font-mono font-bold text-xs text-slate-900">
                            {quote.quoteNumber}
                          </span>
                          <StatusBadge status={quote.status} lang={lang} size="sm" />
                        </div>
                        <div className="text-[11px] text-slate-500 truncate max-w-[140px]">
                          {client ? client.name : 'Client'}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-mono font-bold text-xs text-slate-900">
                          ${quote.total.toFixed(2)}
                        </div>
                        <div className="text-[10px] text-slate-400">
                          {formatDate(quote.issueDate)}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          <div className="pt-3 border-t border-slate-100 mt-3">
            <button
              onClick={onCreateQuote}
              className="w-full py-2 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 rounded-xl text-xs font-bold transition-colors flex items-center justify-center gap-1"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>+ Create Quote</span>
            </button>
          </div>
        </div>

        {/* Section 2: Recent Invoices */}
        <div className="bg-white rounded-3xl border border-slate-200 p-5 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3 border-b border-slate-100 pb-2.5">
              <div className="flex items-center gap-2">
                <Receipt className="w-4 h-4 text-emerald-600" />
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900">
                  Recent Invoices
                </h3>
              </div>
              <button
                onClick={onNavigateToInvoices}
                className="text-xs font-bold text-indigo-600 hover:text-indigo-800 flex items-center gap-0.5"
              >
                <span>View all</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {recentInvoices.length === 0 ? (
              <p className="text-xs text-slate-400 italic py-6 text-center">No invoices yet.</p>
            ) : (
              <div className="divide-y divide-slate-100">
                {recentInvoices.slice(0, 5).map((inv) => {
                  const client = clientMap.get(inv.clientId);
                  const hasDue = inv.outstandingBalance > 0;
                  return (
                    <div
                      key={inv.id}
                      className="py-2.5 px-2 rounded-xl hover:bg-slate-50 transition-colors flex items-center justify-between gap-2"
                    >
                      <div
                        onClick={() => onPreviewInvoice(inv)}
                        className="cursor-pointer flex-1"
                      >
                        <div className="flex items-center gap-1.5">
                          <span className="font-mono font-bold text-xs text-slate-900">
                            {inv.invoiceNumber}
                          </span>
                          <StatusBadge status={inv.status} lang={lang} size="sm" />
                        </div>
                        <div className="text-[11px] text-slate-500 truncate max-w-[140px]">
                          {client ? client.name : 'Client'}
                        </div>
                      </div>
                      <div className="text-right flex items-center gap-2">
                        <div>
                          <div className="font-mono font-bold text-xs text-slate-900">
                            ${inv.total.toFixed(2)}
                          </div>
                          {hasDue ? (
                            <div className="text-[10px] font-mono font-bold text-red-600">
                              Due ${inv.outstandingBalance.toFixed(2)}
                            </div>
                          ) : (
                            <div className="text-[10px] font-bold text-emerald-600">Paid</div>
                          )}
                        </div>
                        {hasDue && (
                          <button
                            onClick={() => onRecordPayment(inv)}
                            className="p-1 text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg transition-colors"
                            title="Record Payment"
                          >
                            <CreditCard className="w-3 h-3" />
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          <div className="pt-3 border-t border-slate-100 mt-3">
            <button
              onClick={onCreateInvoice}
              className="w-full py-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 rounded-xl text-xs font-bold transition-colors flex items-center justify-center gap-1"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>+ Create Invoice</span>
            </button>
          </div>
        </div>

        {/* Section 3: Recent Payments */}
        <div className="bg-white rounded-3xl border border-slate-200 p-5 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3 border-b border-slate-100 pb-2.5">
              <div className="flex items-center gap-2">
                <CreditCard className="w-4 h-4 text-violet-600" />
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900">
                  Recent Payments
                </h3>
              </div>
              {onNavigateToPayments && (
                <button
                  onClick={onNavigateToPayments}
                  className="text-xs font-bold text-indigo-600 hover:text-indigo-800 flex items-center gap-0.5"
                >
                  <span>Ledger</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {recentPayments.length === 0 ? (
              <p className="text-xs text-slate-400 italic py-6 text-center">No payment entries recorded yet.</p>
            ) : (
              <div className="divide-y divide-slate-100">
                {recentPayments.slice(0, 5).map((p) => {
                  const inv = invoiceMap.get(p.invoiceId);
                  return (
                    <div
                      key={p.id}
                      className="py-2.5 px-2 rounded-xl hover:bg-slate-50 transition-colors flex items-center justify-between gap-2"
                    >
                      <div>
                        <div className="font-bold text-xs text-slate-900">
                          {formatPaymentMethodLabel(p.paymentMethod, p.customPaymentMethod)}
                        </div>
                        <div className="text-[10px] font-mono text-slate-400">
                          {p.reference || (inv ? inv.invoiceNumber : 'Direct Transfer')}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-mono font-bold text-xs text-emerald-700">
                          +${p.amount.toFixed(2)}
                        </div>
                        <div className="text-[10px] text-slate-400">
                          {formatDate(p.date || p.createdAt)}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          <div className="pt-3 border-t border-slate-100 mt-3">
            {onNavigateToPayments ? (
              <button
                onClick={onNavigateToPayments}
                className="w-full py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold transition-colors flex items-center justify-center gap-1"
              >
                <span>View All Payments</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            ) : (
              <div />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
