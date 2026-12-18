import React from 'react';
import { Client, Business, Language } from '../../types';
import { db } from '../../services/db';
import { Modal } from '../common/Modal';
import { pickLang } from '../../services/i18n';
import { formatCurrency, formatDate } from '../../utils/formatters';
import { StatusBadge } from '../common/Badge';
import {
  Building2,
  Mail,
  Phone,
  MapPin,
  FileText,
  Receipt,
  Plus,
  ArrowUpRight,
} from 'lucide-react';

interface ClientDetailModalProps {
  client: Client | null;
  business: Business;
  lang: Language;
  isOpen: boolean;
  onClose: () => void;
  onCreateQuoteForClient: (clientId: string) => void;
  onPreviewQuote: (quoteId: string) => void;
  onPreviewInvoice: (invoiceId: string) => void;
}

export const ClientDetailModal: React.FC<ClientDetailModalProps> = ({
  client,
  business,
  lang,
  isOpen,
  onClose,
  onCreateQuoteForClient,
  onPreviewQuote,
  onPreviewInvoice,
}) => {
  if (!client) return null;

  const history = db.getClientHistory(client.id);

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={client.name}
      subtitle={
        client.company
          ? `${client.company} • ${pickLang(lang, 'Client History', 'ប្រវត្តិអតិថិជន')}`
          : pickLang(lang, 'Client History', 'ប្រវត្តិអតិថិជន')
      }
      maxWidth="2xl"
    >
      <div className="space-y-6">
        {/* Contact Info Header Card */}
        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div className="space-y-1.5">
            {client.contactPerson && (
              <div className="font-semibold text-slate-800">
                {pickLang(lang, 'Contact:', 'អ្នកទំនាក់ទំនង៖')} {client.contactPerson}
              </div>
            )}
            <div className="flex items-center gap-1.5 text-slate-600">
              <Mail className="w-3.5 h-3.5 text-slate-400" />
              <span>{client.email || pickLang(lang, 'No email registered', 'មិនមានអ៊ីមែល')}</span>
            </div>
            <div className="flex items-center gap-1.5 text-slate-600 font-mono">
              <Phone className="w-3.5 h-3.5 text-slate-400" />
              <span>{client.phone}</span>
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="flex items-start gap-1.5 text-slate-600">
              <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
              <span>
                {client.address ? `${client.address}, ` : ''}
                {client.cityProvince || pickLang(lang, 'Phnom Penh', 'ភ្នំពេញ')}
              </span>
            </div>
            {client.notes && (
              <p className="text-[11px] text-slate-500 italic bg-white p-2 rounded-lg border border-slate-200">
                "{client.notes}"
              </p>
            )}
          </div>
        </div>

        {/* Financial Summary */}
        <div className="grid grid-cols-3 gap-3 text-center">
          <div className="p-3 bg-white border border-slate-200 rounded-xl">
            <span className="text-[10px] uppercase font-bold text-slate-400 block">
              {pickLang(lang, 'Total Billed', 'សរុបវិក្កយបត្រ')}
            </span>
            <span className="text-base font-black font-mono text-slate-900 mt-0.5 block">
              {formatCurrency(history.totalBilled, business.defaultCurrency, 'USD', business.khrExchangeRate)}
            </span>
          </div>

          <div className="p-3 bg-white border border-slate-200 rounded-xl">
            <span className="text-[10px] uppercase font-bold text-emerald-600 block">
              {pickLang(lang, 'Total Paid', 'បានទូទាត់សរុប')}
            </span>
            <span className="text-base font-black font-mono text-emerald-700 mt-0.5 block">
              {formatCurrency(history.totalPaid, business.defaultCurrency, 'USD', business.khrExchangeRate)}
            </span>
          </div>

          <div className="p-3 bg-white border border-slate-200 rounded-xl">
            <span className="text-[10px] uppercase font-bold text-red-600 block">
              {pickLang(lang, 'Outstanding', 'នៅខ្វះសរុប')}
            </span>
            <span className="text-base font-black font-mono text-red-600 mt-0.5 block">
              {formatCurrency(history.outstandingBalance, business.defaultCurrency, 'USD', business.khrExchangeRate)}
            </span>
          </div>
        </div>

        {/* Quotes list */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
              <FileText className="w-4 h-4 text-indigo-500" />
              <span>{pickLang(lang, 'Quotations', 'សម្រង់តម្លៃ')} ({history.quotes.length})</span>
            </h4>
            <button
              onClick={() => {
                onClose();
                onCreateQuoteForClient(client.id);
              }}
              className="text-xs font-bold text-indigo-600 hover:text-indigo-800 flex items-center gap-1"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>{pickLang(lang, 'New Quote', 'សម្រង់តម្លៃថ្មី')}</span>
            </button>
          </div>

          {history.quotes.length === 0 ? (
            <p className="text-xs text-slate-400 italic py-2">
              {pickLang(lang, 'No quotations created yet.', 'មិនទាន់មានសម្រង់តម្លៃនៅឡើយទេ។')}
            </p>
          ) : (
            <div className="space-y-2 max-h-48 overflow-y-auto">
              {history.quotes.map((q) => (
                <div
                  key={q.id}
                  onClick={() => {
                    onClose();
                    onPreviewQuote(q.id);
                  }}
                  className="p-3 rounded-xl border border-slate-200 hover:border-indigo-400 hover:bg-indigo-50/40 transition-colors cursor-pointer flex items-center justify-between text-xs"
                >
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-bold text-slate-900">{q.quoteNumber}</span>
                    <StatusBadge status={q.status} lang={lang} size="sm" />
                    <span className="text-slate-400 text-[11px]">{formatDate(q.issueDate)}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-bold text-slate-900">${q.total.toFixed(2)}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Invoices list */}
        <div className="space-y-3">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
            <Receipt className="w-4 h-4 text-emerald-600" />
            <span>{pickLang(lang, 'Invoices', 'វិក្កយបត្រ')} ({history.invoices.length})</span>
          </h4>

          {history.invoices.length === 0 ? (
            <p className="text-xs text-slate-400 italic py-2">
              {pickLang(lang, 'No invoices created yet.', 'មិនទាន់មានវិក្កយបត្រនៅឡើយទេ។')}
            </p>
          ) : (
            <div className="space-y-2 max-h-48 overflow-y-auto">
              {history.invoices.map((inv) => (
                <div
                  key={inv.id}
                  onClick={() => {
                    onClose();
                    onPreviewInvoice(inv.id);
                  }}
                  className="p-3 rounded-xl border border-slate-200 hover:border-emerald-400 hover:bg-emerald-50/40 transition-colors cursor-pointer flex items-center justify-between text-xs"
                >
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-bold text-slate-900">{inv.invoiceNumber}</span>
                    <StatusBadge status={inv.status} lang={lang} size="sm" />
                    <span className="text-slate-400 text-[11px]">{formatDate(inv.issueDate)}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="text-right">
                      <span className="font-mono font-bold text-slate-900">${inv.total.toFixed(2)}</span>
                      {inv.outstandingBalance > 0 && (
                        <div className="text-[10px] text-red-600 font-bold">
                          {pickLang(lang, 'Due:', 'នៅខ្វះ៖')} ${inv.outstandingBalance.toFixed(2)}
                        </div>
                      )}
                    </div>
                    <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </Modal>
  );
};
