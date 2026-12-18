import React, { useState } from 'react';
import {
  Client,
  Quotation,
  Invoice,
  Payment,
  Business,
  Language,
} from '../../types';
import { translations } from '../../services/i18n';
import { formatCurrency, formatDate, formatPaymentMethodLabel } from '../../utils/formatters';
import { StatusBadge } from '../common/Badge';
import {
  ArrowLeft,
  Building,
  Phone,
  Mail,
  MapPin,
  FileText,
  Receipt,
  CreditCard,
  Plus,
  Edit2,
  Calendar,
  ExternalLink,
  DollarSign,
  AlertCircle,
  CheckCircle2,
} from 'lucide-react';

interface ClientDetailsPageProps {
  client: Client;
  quotes: Quotation[];
  invoices: Invoice[];
  payments: Payment[];
  business: Business;
  lang: Language;
  onBack: () => void;
  onEditClient: (client: Client) => void;
  onCreateQuote: (clientId: string) => void;
  onCreateInvoice: (clientId: string) => void;
  onPreviewQuote: (quote: Quotation) => void;
  onPreviewInvoice: (invoice: Invoice) => void;
  onRecordPayment: (invoice: Invoice) => void;
}

export const ClientDetailsPage: React.FC<ClientDetailsPageProps> = ({
  client,
  quotes,
  invoices,
  payments,
  business,
  lang,
  onBack,
  onEditClient,
  onCreateQuote,
  onCreateInvoice,
  onPreviewQuote,
  onPreviewInvoice,
  onRecordPayment,
}) => {
  const t = translations[lang];
  const [activeTab, setActiveTab] = useState<'quotes' | 'invoices' | 'payments'>('quotes');

  const totalBilled = invoices.reduce((sum, i) => sum + (i.status !== 'cancelled' ? i.total : 0), 0);
  const totalPaid = invoices.reduce((sum, i) => sum + (i.status !== 'cancelled' ? i.paidAmount : 0), 0);
  const outstandingBalance = totalBilled - totalPaid;

  return (
    <div className="space-y-6 pb-12">
      {/* Top navigation & actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 text-xs font-bold text-slate-600 hover:text-indigo-600 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Clients Directory</span>
        </button>

        <div className="flex items-center gap-2.5 flex-wrap">
          <button
            onClick={() => onEditClient(client)}
            className="px-3.5 py-2 text-xs font-bold text-slate-700 bg-white hover:bg-slate-100 border border-slate-300 rounded-xl transition-colors flex items-center gap-1.5 shadow-xs"
          >
            <Edit2 className="w-3.5 h-3.5" />
            <span>Edit Client Info</span>
          </button>
          <button
            onClick={() => onCreateQuote(client.id)}
            className="px-3.5 py-2 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl transition-all shadow-xs flex items-center gap-1.5"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>New Quote</span>
          </button>
          <button
            onClick={() => onCreateInvoice(client.id)}
            className="px-3.5 py-2 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl transition-all shadow-xs flex items-center gap-1.5"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>New Invoice</span>
          </button>
        </div>
      </div>

      {/* Client Header Card */}
      <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-7 shadow-xs">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="w-14 h-14 rounded-2xl bg-indigo-50 border border-indigo-100 text-indigo-700 font-black text-xl flex items-center justify-center shrink-0">
              {client.name.charAt(0).toUpperCase()}
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                  {client.name}
                </h1>
                {client.company && (
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-slate-100 text-slate-700 border border-slate-200">
                    {client.company}
                  </span>
                )}
              </div>
              <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 font-medium pt-1">
                {client.phone && (
                  <span className="flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-slate-400" />
                    <a href={`tel:${client.phone}`} className="hover:underline">{client.phone}</a>
                  </span>
                )}
                {client.email && (
                  <span className="flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5 text-slate-400" />
                    <a href={`mailto:${client.email}`} className="hover:underline">{client.email}</a>
                  </span>
                )}
                {client.cityProvince && (
                  <span className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-slate-400" />
                    <span>{client.cityProvince}</span>
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Quick Metrics */}
          <div className="grid grid-cols-3 gap-3 w-full lg:w-auto pt-4 lg:pt-0 border-t lg:border-t-0 border-slate-100">
            <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200 text-center">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Total Billed</span>
              <div className="text-sm sm:text-base font-black font-mono text-slate-900 mt-0.5">
                ${totalBilled.toFixed(2)}
              </div>
            </div>
            <div className="p-3 bg-emerald-50/70 rounded-2xl border border-emerald-200 text-center">
              <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700">Total Paid</span>
              <div className="text-sm sm:text-base font-black font-mono text-emerald-700 mt-0.5">
                ${totalPaid.toFixed(2)}
              </div>
            </div>
            <div className="p-3 bg-red-50/70 rounded-2xl border border-red-200 text-center">
              <span className="text-[10px] font-bold uppercase tracking-wider text-red-600">Outstanding</span>
              <div className="text-sm sm:text-base font-black font-mono text-red-600 mt-0.5">
                ${outstandingBalance.toFixed(2)}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-slate-200 flex items-center gap-2">
        <button
          onClick={() => setActiveTab('quotes')}
          className={`pb-3 px-4 text-xs font-bold transition-all border-b-2 flex items-center gap-2 ${
            activeTab === 'quotes'
              ? 'border-indigo-600 text-indigo-600'
              : 'border-transparent text-slate-500 hover:text-slate-900'
          }`}
        >
          <FileText className="w-4 h-4" />
          <span>Quotations ({quotes.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('invoices')}
          className={`pb-3 px-4 text-xs font-bold transition-all border-b-2 flex items-center gap-2 ${
            activeTab === 'invoices'
              ? 'border-indigo-600 text-indigo-600'
              : 'border-transparent text-slate-500 hover:text-slate-900'
          }`}
        >
          <Receipt className="w-4 h-4" />
          <span>Invoices ({invoices.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('payments')}
          className={`pb-3 px-4 text-xs font-bold transition-all border-b-2 flex items-center gap-2 ${
            activeTab === 'payments'
              ? 'border-indigo-600 text-indigo-600'
              : 'border-transparent text-slate-500 hover:text-slate-900'
          }`}
        >
          <CreditCard className="w-4 h-4" />
          <span>Payments Ledger ({payments.length})</span>
        </button>
      </div>

      {/* Tab Contents */}
      {activeTab === 'quotes' && (
        <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-xs">
          {quotes.length === 0 ? (
            <div className="text-center py-12 px-4 space-y-3">
              <FileText className="w-10 h-10 text-slate-300 mx-auto" />
              <p className="text-xs text-slate-500">No quotations created for this client yet.</p>
              <button
                onClick={() => onCreateQuote(client.id)}
                className="px-4 py-2 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl transition-all"
              >
                Create First Quote
              </button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 text-slate-500 font-bold uppercase tracking-wider border-b border-slate-200">
                  <tr>
                    <th className="py-3 px-4">Quote #</th>
                    <th className="py-3 px-4">Issue Date</th>
                    <th className="py-3 px-4">Valid Until</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4 text-right">Total</th>
                    <th className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {quotes.map((q) => (
                    <tr key={q.id} className="hover:bg-slate-50 transition-colors">
                      <td className="py-3 px-4 font-mono font-bold text-slate-900">{q.quoteNumber}</td>
                      <td className="py-3 px-4 text-slate-600">{formatDate(q.issueDate)}</td>
                      <td className="py-3 px-4 text-slate-500">{formatDate(q.validUntil)}</td>
                      <td className="py-3 px-4"><StatusBadge status={q.status} lang={lang} size="sm" /></td>
                      <td className="py-3 px-4 text-right font-mono font-bold text-slate-900">${q.total.toFixed(2)}</td>
                      <td className="py-3 px-4 text-right">
                        <button
                          onClick={() => onPreviewQuote(q)}
                          className="px-2.5 py-1 text-[11px] font-bold text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
                        >
                          View Quote
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {activeTab === 'invoices' && (
        <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-xs">
          {invoices.length === 0 ? (
            <div className="text-center py-12 px-4 space-y-3">
              <Receipt className="w-10 h-10 text-slate-300 mx-auto" />
              <p className="text-xs text-slate-500">No invoices issued for this client yet.</p>
              <button
                onClick={() => onCreateInvoice(client.id)}
                className="px-4 py-2 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl transition-all"
              >
                Issue Invoice
              </button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 text-slate-500 font-bold uppercase tracking-wider border-b border-slate-200">
                  <tr>
                    <th className="py-3 px-4">Invoice #</th>
                    <th className="py-3 px-4">Due Date</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4 text-right">Total</th>
                    <th className="py-3 px-4 text-right">Paid</th>
                    <th className="py-3 px-4 text-right">Balance</th>
                    <th className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {invoices.map((inv) => (
                    <tr key={inv.id} className="hover:bg-slate-50 transition-colors">
                      <td className="py-3 px-4 font-mono font-bold text-slate-900">{inv.invoiceNumber}</td>
                      <td className="py-3 px-4 text-slate-600">{formatDate(inv.dueDate)}</td>
                      <td className="py-3 px-4"><StatusBadge status={inv.status} lang={lang} size="sm" /></td>
                      <td className="py-3 px-4 text-right font-mono font-bold text-slate-900">${inv.total.toFixed(2)}</td>
                      <td className="py-3 px-4 text-right font-mono text-emerald-700 font-semibold">${inv.paidAmount.toFixed(2)}</td>
                      <td className="py-3 px-4 text-right font-mono font-bold text-red-600">${inv.outstandingBalance.toFixed(2)}</td>
                      <td className="py-3 px-4 text-right space-x-1.5">
                        {inv.outstandingBalance > 0 && (
                          <button
                            onClick={() => onRecordPayment(inv)}
                            className="px-2 py-1 text-[11px] font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg transition-colors"
                          >
                            Pay
                          </button>
                        )}
                        <button
                          onClick={() => onPreviewInvoice(inv)}
                          className="px-2 py-1 text-[11px] font-bold text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
                        >
                          View
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {activeTab === 'payments' && (
        <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-xs">
          {payments.length === 0 ? (
            <p className="text-xs text-slate-400 italic py-12 text-center">No payments recorded for this client yet.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 text-slate-500 font-bold uppercase tracking-wider border-b border-slate-200">
                  <tr>
                    <th className="py-3 px-4">Payment Date</th>
                    <th className="py-3 px-4">Method</th>
                    <th className="py-3 px-4">Reference / Slip</th>
                    <th className="py-3 px-4 text-right">Amount (USD)</th>
                    <th className="py-3 px-4 text-right">Amount (KHR)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {payments.map((p) => (
                    <tr key={p.id} className="hover:bg-slate-50 transition-colors">
                      <td className="py-3 px-4 font-medium text-slate-900">{formatDate(p.date)}</td>
                      <td className="py-3 px-4 font-bold text-slate-700">
                        {formatPaymentMethodLabel(p.paymentMethod, p.customPaymentMethod)}
                      </td>
                      <td className="py-3 px-4 font-mono text-slate-500">{p.reference || '—'}</td>
                      <td className="py-3 px-4 text-right font-mono font-bold text-emerald-700">${p.amount.toFixed(2)}</td>
                      <td className="py-3 px-4 text-right font-mono text-slate-500">
                        {Math.round(p.amount * (business.khrExchangeRate || 4100)).toLocaleString()} ៛
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
