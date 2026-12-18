import React, { useState, useMemo } from 'react';
import { Invoice, Client, Business, Language } from '../../types';
import { translations, pickLang } from '../../services/i18n';
import { formatCurrency, formatDate } from '../../utils/formatters';
import { StatusBadge } from '../common/Badge';
import { EmptyState } from '../common/EmptyState';
import { ConfirmModal } from '../common/ConfirmModal';
import { ShareDocumentModal } from '../common/ShareDocumentModal';
import {
  Receipt,
  Search,
  Plus,
  CreditCard,
  Eye,
  Edit2,
  Trash2,
  Filter,
  CheckCircle2,
  Share2,
  ExternalLink,
} from 'lucide-react';

interface InvoiceListProps {
  invoices: Invoice[];
  clients: Client[];
  business: Business;
  lang: Language;
  onCreateInvoice: () => void;
  onPreviewInvoice: (invoice: Invoice) => void;
  onEditInvoice: (invoice: Invoice) => void;
  onDeleteInvoice: (id: string) => void;
  onRecordPayment: (invoice: Invoice) => void;
  onOpenPublicInvoicePortal?: (publicShareId: string) => void;
  onNotify?: (message: string, type?: 'success' | 'error' | 'info') => void;
}

export const InvoiceList: React.FC<InvoiceListProps> = ({
  invoices,
  clients,
  business,
  lang,
  onCreateInvoice,
  onPreviewInvoice,
  onEditInvoice,
  onDeleteInvoice,
  onRecordPayment,
  onOpenPublicInvoicePortal,
  onNotify,
}) => {
  const t = translations[lang];
  const tx = (en: string, km: string) => pickLang(lang, en, km);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [sharingInvoice, setSharingInvoice] = useState<Invoice | null>(null);
  const [deletingInvoice, setDeletingInvoice] = useState<Invoice | null>(null);

  const clientMap = useMemo(() => {
    return new Map(clients.map((c) => [c.id, c]));
  }, [clients]);

  // Aggregate stats
  const { totalInvoiced, totalCollected, totalOutstanding } = useMemo(() => {
    return invoices.reduce(
      (acc, inv) => {
        if (inv.status !== 'cancelled') {
          acc.totalInvoiced += inv.total;
          acc.totalCollected += inv.paidAmount;
          acc.totalOutstanding += inv.outstandingBalance;
        }
        return acc;
      },
      { totalInvoiced: 0, totalCollected: 0, totalOutstanding: 0 }
    );
  }, [invoices]);

  const filteredInvoices = useMemo(() => {
    return invoices.filter((inv) => {
      const client = clientMap.get(inv.clientId);
      const clientName = client ? `${client.name} ${client.company || ''}` : '';
      const matchSearch =
        inv.invoiceNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
        clientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        inv.items.some((item) =>
          item.name.toLowerCase().includes(searchTerm.toLowerCase())
        );

      const matchStatus =
        statusFilter === 'all' || inv.status === statusFilter;

      return matchSearch && matchStatus;
    });
  }, [invoices, searchTerm, statusFilter, clientMap]);

  return (
    <div className="space-y-6">
      {/* Top mini ledger summary */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">
            {t.totalInvoiced}
          </span>
          <div className="text-xl font-black font-mono text-slate-900 mt-1">
            {formatCurrency(totalInvoiced, business.defaultCurrency, 'USD', business.khrExchangeRate)}
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
          <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-600 block">
            {t.totalPaid}
          </span>
          <div className="text-xl font-black font-mono text-emerald-700 mt-1">
            {formatCurrency(totalCollected, business.defaultCurrency, 'USD', business.khrExchangeRate)}
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
          <span className="text-[11px] font-bold uppercase tracking-wider text-red-600 block">
            {t.outstandingBalance}
          </span>
          <div className="text-xl font-black font-mono text-red-600 mt-1">
            {formatCurrency(totalOutstanding, business.defaultCurrency, 'USD', business.khrExchangeRate)}
          </div>
        </div>
      </div>

      {/* Controls: Search & Filters */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder={tx(
              'Search invoices by invoice #, client, or item...',
              'ស្វែងរកវិក្កយបត្រតាមលេខ អតិថិជន ឬមុខទំនិញ...'
            )}
            className="w-full pl-9 pr-4 py-2.5 text-xs bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 shadow-xs outline-hidden"
          />
        </div>

        <div className="flex items-center gap-2.5">
          <div className="flex items-center gap-1.5 bg-white border border-slate-200 px-3 py-1.5 rounded-xl shadow-xs text-xs">
            <Filter className="w-3.5 h-3.5 text-slate-400" />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="bg-transparent text-xs font-semibold text-slate-700 outline-hidden cursor-pointer"
            >
              <option value="all">{tx('All Statuses', 'ស្ថានភាពទាំងអស់')} ({invoices.length})</option>
              <option value="unpaid">{t.unpaid}</option>
              <option value="partially_paid">{t.partiallyPaid}</option>
              <option value="paid">{t.paid}</option>
              <option value="overdue">{t.overdue}</option>
              <option value="cancelled">{t.cancelled}</option>
            </select>
          </div>

          <button
            type="button"
            onClick={onCreateInvoice}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl shadow-sm hover:shadow transition-all active:scale-95 shrink-0 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>{t.createInvoice}</span>
          </button>
        </div>
      </div>

      {/* Invoices List */}
      {filteredInvoices.length === 0 ? (
        <EmptyState
          icon={Receipt}
          title={tx('No invoices found', 'រកមិនឃើញវិក្កយបត្រទេ')}
          description={
            searchTerm || statusFilter !== 'all'
              ? tx('Try adjusting your search query or filter.', 'សូមកែប្រែពាក្យស្វែងរក ឬតម្រង។')
              : tx(
                  'Convert an accepted quotation or create an invoice manually.',
                  'បំប្លែងសម្រង់តម្លៃដែលបានយល់ព្រម ឬបង្កើតវិក្កយបត្រថ្មីដោយផ្ទាល់។'
                )
          }
          actionLabel={t.createInvoice}
          onAction={onCreateInvoice}
        />
      ) : (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
          <div className="divide-y divide-slate-100">
            {filteredInvoices.map((invoice) => {
              const client = clientMap.get(invoice.clientId);
              const hasBalance = invoice.outstandingBalance > 0;

              return (
                <div
                  key={invoice.id}
                  className="p-4 sm:p-5 hover:bg-slate-50/70 transition-colors flex flex-col md:flex-row items-start md:items-center justify-between gap-4 group"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600 shrink-0 mt-0.5 group-hover:scale-105 transition-transform">
                      <Receipt className="w-5 h-5" />
                    </div>

                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono font-bold text-sm text-slate-900">
                          {invoice.invoiceNumber}
                        </span>
                        <StatusBadge status={invoice.status} lang={lang} size="sm" />
                      </div>

                      <div className="text-xs font-semibold text-slate-700 mt-1">
                        {client ? client.name : tx('Unknown Client', 'អតិថិជនមិនស្គាល់')}
                        {client?.company && (
                          <span className="text-slate-400 font-normal ml-1">
                            • {client.company}
                          </span>
                        )}
                      </div>

                      <div className="text-[11px] text-slate-400 mt-0.5">
                        {tx('Issued', 'ចេញថ្ងៃទី')}: {formatDate(invoice.issueDate)} • {tx('Due', 'ផុតកំណត់')}: {formatDate(invoice.dueDate)}
                      </div>

                      <div className="mt-1.5 flex flex-wrap gap-1">
                        {invoice.items.slice(0, 2).map((item) => (
                          <span
                            key={item.id}
                            className="text-[10px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded-md font-medium"
                          >
                            {item.quantity}x {item.name}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between sm:justify-end gap-4 w-full md:w-auto pt-3 md:pt-0 border-t md:border-t-0 border-slate-100">
                    <div className="sm:text-right">
                      <div className="text-base font-black font-mono text-slate-900">
                        {formatCurrency(invoice.total, invoice.currency, 'USD', invoice.khrExchangeRate)}
                      </div>
                      {hasBalance ? (
                        <div className="text-xs font-mono font-bold text-red-600">
                          {tx('Due', 'ជំពាក់')}: ${invoice.outstandingBalance.toFixed(2)}
                        </div>
                      ) : (
                        <div className="text-xs font-mono font-semibold text-emerald-600 flex items-center gap-1 sm:justify-end">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>{tx('Fully Paid', 'បានបង់ពេញលេញ')}</span>
                        </div>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5">
                      {hasBalance && (
                        <button
                          type="button"
                          onClick={() => onRecordPayment(invoice)}
                          className="px-3 py-1.5 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl transition-all shadow-xs flex items-center gap-1 active:scale-95 cursor-pointer"
                          title={tx('Record payment via ABA Bank, ACLEDA, or Cash', 'កត់ត្រាការបង់ប្រាក់តាម ABA Bank, ACLEDA ឬសាច់ប្រាក់')}
                        >
                          <CreditCard className="w-3.5 h-3.5" />
                          <span>{tx('Pay', 'បង់ប្រាក់')}</span>
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={() => setSharingInvoice(invoice)}
                        className="p-2 text-indigo-600 hover:bg-indigo-50 rounded-xl transition-colors cursor-pointer"
                        title={tx('Share via Telegram / Messenger', 'ចែករំលែកតាម Telegram / Messenger')}
                      >
                        <Share2 className="w-4 h-4" />
                      </button>

                      <button
                        type="button"
                        onClick={() => onPreviewInvoice(invoice)}
                        className="p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition-colors cursor-pointer"
                        title={tx('Preview & Export 1-Page A4 PDF/Image', 'មើលជាមុន និងនាំចេញ PDF/រូបភាព ១ទំព័រ A4')}
                      >
                        <Eye className="w-4 h-4" />
                      </button>

                      <button
                        type="button"
                        onClick={() => onEditInvoice(invoice)}
                        className="p-2 text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-colors cursor-pointer"
                        title={tx('Edit Invoice', 'កែសម្រួលវិក្កយបត្រ')}
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>

                      {onOpenPublicInvoicePortal && (
                        <button
                          type="button"
                          onClick={() => onOpenPublicInvoicePortal(invoice.publicShareId)}
                          className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-colors cursor-pointer"
                          title={tx('Open Public Invoice Portal', 'បើកទំព័រវិក្កយបត្រសាធារណៈ')}
                        >
                          <ExternalLink className="w-4 h-4" />
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={() => setDeletingInvoice(invoice)}
                        className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-colors cursor-pointer"
                        title={tx('Delete Invoice', 'លុបវិក្កយបត្រ')}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Share Invoice Modal */}
      {sharingInvoice && (
        <ShareDocumentModal
          isOpen={true}
          onClose={() => setSharingInvoice(null)}
          document={sharingInvoice}
          business={business}
          client={clientMap.get(sharingInvoice.clientId)}
          isInvoice={true}
          lang={lang}
          onOpenPortal={onOpenPublicInvoicePortal}
          onNotify={onNotify}
        />
      )}

      {/* Delete Confirmation Modal */}
      <ConfirmModal
        isOpen={!!deletingInvoice}
        onClose={() => setDeletingInvoice(null)}
        onConfirm={() => {
          if (deletingInvoice) {
            onDeleteInvoice(deletingInvoice.id);
          }
        }}
        lang={lang}
        title={tx('Delete Invoice', 'លុបវិក្កយបត្រ')}
        message={
          deletingInvoice
            ? tx(
                `Delete invoice ${deletingInvoice.invoiceNumber}? Any recorded payment entries linked to this invoice will also be removed.`,
                `លុបវិក្កយបត្រ ${deletingInvoice.invoiceNumber}? កំណត់ត្រាការបង់ប្រាក់ទាំងអស់ដែលភ្ជាប់ជាមួយវិក្កយបត្រនេះនឹងត្រូវលុបផងដែរ។`
              )
            : ''
        }
        confirmLabel={tx('Delete Invoice', 'លុបវិក្កយបត្រ')}
        variant="danger"
      />
    </div>
  );
};
