import React, { useState, useMemo } from 'react';
import { Quotation, Client, Business, Language, QuotationStatus } from '../../types';
import { db } from '../../services/db';
import { translations } from '../../services/i18n';
import { formatCurrency, formatDate } from '../../utils/formatters';
import {
  getPublicDocumentUrl,
  buildTelegramShareUrl,
  buildMessengerShareUrl,
} from '../../utils/exportDocument';
import { StatusBadge } from '../common/Badge';
import { EmptyState } from '../common/EmptyState';
import { Modal } from '../common/Modal';
import { ConfirmModal } from '../common/ConfirmModal';
import { ShareDocumentModal } from '../common/ShareDocumentModal';
import {
  FileText,
  Search,
  Plus,
  Receipt,
  ExternalLink,
  Edit2,
  Trash2,
  Eye,
  CheckCircle2,
  Filter,
  Copy,
  Share2,
  Send,
  Check,
  MessageCircle,
  Mail,
} from 'lucide-react';

interface QuoteListProps {
  quotations: Quotation[];
  clients: Client[];
  business: Business;
  lang: Language;
  onCreateQuote: () => void;
  onPreviewQuote: (quote: Quotation) => void;
  onEditQuote: (quote: Quotation) => void;
  onDeleteQuote: (id: string) => void;
  onConvertToInvoice: (quoteId: string) => void;
  onOpenClientPortal: (publicShareId: string) => void;
  onDuplicateQuote: (id: string) => void;
  onStatusChange?: (id: string, status: QuotationStatus) => void;
  onNotify?: (message: string, type?: 'success' | 'error' | 'info') => void;
}

export const QuoteList: React.FC<QuoteListProps> = ({
  quotations,
  clients,
  business,
  lang,
  onCreateQuote,
  onPreviewQuote,
  onEditQuote,
  onDeleteQuote,
  onConvertToInvoice,
  onOpenClientPortal,
  onDuplicateQuote,
  onStatusChange,
  onNotify,
}) => {
  const t = translations[lang];
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  // Modal states for Share, Send & Delete actions
  const [sharingQuote, setSharingQuote] = useState<Quotation | null>(null);
  const [sendingQuote, setSendingQuote] = useState<Quotation | null>(null);
  const [deletingQuote, setDeletingQuote] = useState<Quotation | null>(null);
  const [copiedMessage, setCopiedMessage] = useState(false);

  const clientMap = useMemo(() => {
    return new Map(clients.map((c) => [c.id, c]));
  }, [clients]);

  const filteredQuotes = useMemo(() => {
    return quotations.filter((q) => {
      const client = clientMap.get(q.clientId);
      const clientName = client ? `${client.name} ${client.company || ''}` : '';
      const matchSearch =
        q.quoteNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
        clientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        q.items.some((item) =>
          item.name.toLowerCase().includes(searchTerm.toLowerCase())
        );

      const matchStatus =
        statusFilter === 'all' || q.status === statusFilter;

      return matchSearch && matchStatus;
    });
  }, [quotations, searchTerm, statusFilter, clientMap]);

  const getSendMessage = (quote: Quotation, client?: Client) => {
    const url = getPublicDocumentUrl(quote.publicShareId, false);
    const clientName = client?.contactPerson || client?.name || 'Client';
    return `Hello ${clientName},\n\nHere is your quotation ${quote.quoteNumber} totaling $${quote.total.toFixed(
      2
    )} from ${business.name}.\n\nYou can review, download, and accept or decline it directly online:\n${url}\n\nThank you!`;
  };

  const handleCopySendMessage = (quote: Quotation, client?: Client) => {
    const message = getSendMessage(quote, client);
    navigator.clipboard.writeText(message).then(() => {
      setCopiedMessage(true);
      onNotify?.('Message & public link copied!', 'success');
      setTimeout(() => setCopiedMessage(false), 2000);
    });
  };

  const handleConfirmSend = (quote: Quotation) => {
    db.markQuotationAsSent(quote.id);
    if (onStatusChange) {
      onStatusChange(quote.id, 'sent');
    }
    setSendingQuote(null);
  };

  return (
    <div className="space-y-6">
      {/* Top Controls: Search, Filter & Create */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search quotations by quote #, client, or service..."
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
              <option value="all">All Statuses ({quotations.length})</option>
              <option value="draft">{t.draft}</option>
              <option value="sent">{t.sent}</option>
              <option value="viewed">{t.viewed}</option>
              <option value="accepted">{t.accepted}</option>
              <option value="declined">{t.declined}</option>
              <option value="expired">{t.expired}</option>
              <option value="cancelled">{t.cancelled}</option>
            </select>
          </div>

          <button
            type="button"
            onClick={onCreateQuote}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl shadow-sm hover:shadow transition-all active:scale-95 shrink-0 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>{t.createQuote}</span>
          </button>
        </div>
      </div>

      {/* Quotations List */}
      {filteredQuotes.length === 0 ? (
        <EmptyState
          icon={FileText}
          title="No quotations found"
          description={
            searchTerm || statusFilter !== 'all'
              ? 'Try adjusting your search query or status filter.'
              : 'Create your first professional quotation in less than a minute.'
          }
          actionLabel={t.createQuote}
          onAction={onCreateQuote}
        />
      ) : (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
          <div className="divide-y divide-slate-100">
            {filteredQuotes.map((quote) => {
              const client = clientMap.get(quote.clientId);
              const isConverted = !!quote.convertedToInvoiceId;

              return (
                <div
                  key={quote.id}
                  className="p-4 sm:p-5 hover:bg-slate-50/70 transition-colors flex flex-col md:flex-row items-start md:items-center justify-between gap-4 group"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 shrink-0 mt-0.5 group-hover:scale-105 transition-transform">
                      <FileText className="w-5 h-5" />
                    </div>

                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono font-bold text-sm text-slate-900">
                          {quote.quoteNumber}
                        </span>
                        <StatusBadge status={quote.status} lang={lang} size="sm" />
                        {isConverted && (
                          <span className="inline-flex items-center gap-1 text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 px-2 py-0.5 rounded-md">
                            <CheckCircle2 className="w-3 h-3" />
                            Invoice Created
                          </span>
                        )}
                      </div>

                      <div className="text-xs font-semibold text-slate-700 mt-1">
                        {client ? client.name : 'Unknown Client'}
                        {client?.company && (
                          <span className="text-slate-400 font-normal ml-1">
                            • {client.company}
                          </span>
                        )}
                      </div>

                      <div className="text-[11px] text-slate-400 mt-0.5">
                        Issued: {formatDate(quote.issueDate)} • Valid until: {formatDate(quote.validUntil)}
                      </div>

                      <div className="mt-1.5 flex flex-wrap gap-1">
                        {quote.items.slice(0, 2).map((item) => (
                          <span
                            key={item.id}
                            className="text-[10px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded-md font-medium"
                          >
                            {item.quantity}x {item.name}
                          </span>
                        ))}
                        {quote.items.length > 2 && (
                          <span className="text-[10px] text-slate-400 self-center">
                            +{quote.items.length - 2} more
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Right: Amounts and All 8 Actions */}
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between sm:justify-end gap-3 w-full md:w-auto pt-3 md:pt-0 border-t md:border-t-0 border-slate-100">
                    <div className="sm:text-right">
                      <div className="text-base font-black font-mono text-slate-900">
                        {formatCurrency(quote.total, quote.currency, 'USD', quote.khrExchangeRate)}
                      </div>
                      <div className="text-[11px] font-mono text-slate-400">
                        {Math.round(quote.total * (quote.khrExchangeRate || 4100)).toLocaleString()} ៛
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5">
                      {!isConverted && (
                        <button
                          type="button"
                          onClick={() => onConvertToInvoice(quote.id)}
                          className="px-2.5 py-1.5 text-xs font-bold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200/80 rounded-xl transition-colors flex items-center gap-1 cursor-pointer"
                          title="Convert this quote to an invoice (links quotationId)"
                        >
                          <Receipt className="w-3.5 h-3.5" />
                          <span>Convert to Invoice</span>
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={() => setSendingQuote(quote)}
                        className="px-2.5 py-1.5 text-xs font-bold text-blue-700 bg-blue-50 hover:bg-blue-100 border border-blue-200/80 rounded-xl transition-colors flex items-center gap-1 cursor-pointer"
                        title="Send quote to client via Telegram, Messenger, or Email"
                      >
                        <Send className="w-3.5 h-3.5" />
                        <span className="hidden xl:inline">Send</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setSharingQuote(quote)}
                        className="p-2 text-indigo-600 hover:bg-indigo-50 border border-transparent hover:border-indigo-100 rounded-xl transition-colors cursor-pointer"
                        title="Share public quote link (/q/[token])"
                      >
                        <Share2 className="w-4 h-4" />
                      </button>

                      <button
                        type="button"
                        onClick={() => onPreviewQuote(quote)}
                        className="p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition-colors cursor-pointer"
                        title="Preview & Export 1-Page A4 PDF/Image"
                      >
                        <Eye className="w-4 h-4" />
                      </button>

                      <button
                        type="button"
                        onClick={() => onDuplicateQuote(quote.id)}
                        className="p-2 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition-colors cursor-pointer"
                        title="Duplicate this quotation"
                      >
                        <Copy className="w-4 h-4" />
                      </button>

                      <button
                        type="button"
                        onClick={() => onEditQuote(quote)}
                        className="p-2 text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-colors cursor-pointer"
                        title="Edit Quotation"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>

                      <button
                        type="button"
                        onClick={() => onOpenClientPortal(quote.publicShareId)}
                        className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-colors cursor-pointer"
                        title="Open Public Client Portal"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </button>

                      <button
                        type="button"
                        onClick={() => setDeletingQuote(quote)}
                        className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-colors cursor-pointer"
                        title="Delete quotation"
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

      {/* SHARE MODAL */}
      {sharingQuote && (
        <ShareDocumentModal
          isOpen={true}
          onClose={() => setSharingQuote(null)}
          document={sharingQuote}
          business={business}
          client={clientMap.get(sharingQuote.clientId)}
          isInvoice={false}
          onOpenPortal={onOpenClientPortal}
          onNotify={onNotify}
        />
      )}

      {/* SEND MODAL */}
      {sendingQuote && (
        <Modal
          isOpen={true}
          onClose={() => setSendingQuote(null)}
          title="Send Quotation to Client"
          subtitle={`Deliver ${sendingQuote.quoteNumber} to ${clientMap.get(sendingQuote.clientId)?.name || 'Client'}`}
        >
          <div className="space-y-4">
            <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl space-y-1 text-xs">
              <div className="flex justify-between font-bold text-slate-800">
                <span>Total Deliverables:</span>
                <span className="font-mono text-indigo-600">${sendingQuote.total.toFixed(2)}</span>
              </div>
              <div className="text-slate-500">
                Client: {clientMap.get(sendingQuote.clientId)?.name || 'Unknown'}
                {clientMap.get(sendingQuote.clientId)?.phone && ` • ${clientMap.get(sendingQuote.clientId)?.phone}`}
                {clientMap.get(sendingQuote.clientId)?.email && ` • ${clientMap.get(sendingQuote.clientId)?.email}`}
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="text-xs font-bold text-slate-700">
                  Pre-Written Client Message
                </label>
                <button
                  type="button"
                  onClick={() => handleCopySendMessage(sendingQuote, clientMap.get(sendingQuote.clientId))}
                  className="text-xs text-indigo-600 hover:text-indigo-800 font-semibold flex items-center gap-1 cursor-pointer"
                >
                  {copiedMessage ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                  <span>{copiedMessage ? 'Copied Message!' : 'Copy Message'}</span>
                </button>
              </div>
              <textarea
                readOnly
                rows={5}
                value={getSendMessage(sendingQuote, clientMap.get(sendingQuote.clientId))}
                className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-300 rounded-xl font-mono text-slate-700"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-2">
              <a
                href={buildTelegramShareUrl(
                  getPublicDocumentUrl(sendingQuote.publicShareId, false),
                  `Quotation ${sendingQuote.quoteNumber} from ${business.name} ($${sendingQuote.total.toFixed(2)})`
                )}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => handleConfirmSend(sendingQuote)}
                className="px-3 py-2.5 bg-sky-500 hover:bg-sky-600 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Telegram</span>
              </a>

              <a
                href={buildMessengerShareUrl(
                  getPublicDocumentUrl(sendingQuote.publicShareId, false)
                )}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  navigator.clipboard
                    .writeText(getSendMessage(sendingQuote, clientMap.get(sendingQuote.clientId)))
                    .catch(() => {});
                  handleConfirmSend(sendingQuote);
                  onNotify?.('Message & link copied — paste directly in Messenger!', 'info');
                }}
                className="px-3 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Messenger</span>
              </a>

              <a
                href={`mailto:${clientMap.get(sendingQuote.clientId)?.email || ''}?subject=${encodeURIComponent(
                  `Quotation ${sendingQuote.quoteNumber} from ${business.name}`
                )}&body=${encodeURIComponent(
                  getSendMessage(sendingQuote, clientMap.get(sendingQuote.clientId))
                )}`}
                onClick={() => handleConfirmSend(sendingQuote)}
                className="px-3 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <Mail className="w-4 h-4" />
                <span>Email</span>
              </a>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={() => handleConfirmSend(sendingQuote)}
                className="px-4 py-2 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200 rounded-xl text-xs font-bold cursor-pointer"
              >
                Mark Status as &quot;Sent&quot;
              </button>

              <button
                type="button"
                onClick={() => setSendingQuote(null)}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-xl cursor-pointer"
              >
                Cancel
              </button>
            </div>
          </div>
        </Modal>
      )}

      {/* Delete Confirmation Modal */}
      <ConfirmModal
        isOpen={!!deletingQuote}
        onClose={() => setDeletingQuote(null)}
        onConfirm={() => {
          if (deletingQuote) {
            onDeleteQuote(deletingQuote.id);
          }
        }}
        title="Delete Quotation"
        message={
          deletingQuote
            ? `Delete quotation ${deletingQuote.quoteNumber}? This action cannot be undone.`
            : ''
        }
        confirmLabel="Delete Quotation"
        variant="danger"
      />
    </div>
  );
};
