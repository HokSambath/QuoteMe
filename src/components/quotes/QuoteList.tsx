import React, { useState, useMemo } from 'react';
import { Quotation, Client, Business, Language, QuotationStatus } from '../../types';
import { db } from '../../services/db';
import { translations, pickLang } from '../../services/i18n';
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
  const tx = (en: string, km: string) => pickLang(lang, en, km);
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
    const clientName = client?.contactPerson || client?.name || tx('Client', 'អតិថិជន');
    return tx(
      `Hello ${clientName},\n\nHere is your quotation ${quote.quoteNumber} totaling $${quote.total.toFixed(
        2
      )} from ${business.name}.\n\nYou can review, download, and accept or decline it directly online:\n${url}\n\nThank you!`,
      `សួស្តី ${clientName},\n\nនេះគឺជាសម្រង់តម្លៃ ${quote.quoteNumber} ដែលមានទឹកប្រាក់សរុប $${quote.total.toFixed(
        2
      )} ពី ${business.name}។\n\nអ្នកអាចពិនិត្យ ទាញយក និងយល់ព្រម ឬបដិសេធតាមអ៊ីនធឺណិតបានដោយផ្ទាល់៖\n${url}\n\nសូមអរគុណ!`
    );
  };

  const handleCopySendMessage = (quote: Quotation, client?: Client) => {
    const message = getSendMessage(quote, client);
    navigator.clipboard.writeText(message).then(() => {
      setCopiedMessage(true);
      onNotify?.(tx('Message & public link copied!', 'បានចម្លងសារ និងតំណសាធារណៈ!'), 'success');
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
            placeholder={tx(
              'Search quotations by quote #, client, or service...',
              'ស្វែងរកសម្រង់តម្លៃតាមលេខ អតិថិជន ឬសេវាកម្ម...'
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
              <option value="all">{tx('All Statuses', 'ស្ថានភាពទាំងអស់')} ({quotations.length})</option>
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
          title={tx('No quotations found', 'រកមិនឃើញសម្រង់តម្លៃទេ')}
          description={
            searchTerm || statusFilter !== 'all'
              ? tx('Try adjusting your search query or status filter.', 'សូមកែប្រែពាក្យស្វែងរក ឬតម្រងស្ថានភាព។')
              : tx(
                  'Create your first professional quotation in less than a minute.',
                  'បង្កើតសម្រង់តម្លៃវិជ្ជាជីវៈដំបូងរបស់អ្នកក្នុងរយៈពេលតិចជាងមួយនាទី។'
                )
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
                            {tx('Invoice Created', 'បានបង្កើតវិក្កយបត្រ')}
                          </span>
                        )}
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
                        {tx('Issued', 'ចេញថ្ងៃទី')}: {formatDate(quote.issueDate)} • {t.validUntil}: {formatDate(quote.validUntil)}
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
                            +{quote.items.length - 2} {tx('more', 'ទៀត')}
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
                          title={tx('Convert this quote to an invoice', 'បំប្លែងសម្រង់តម្លៃនេះទៅជាវិក្កយបត្រ')}
                        >
                          <Receipt className="w-3.5 h-3.5" />
                          <span>{t.convertToInvoice}</span>
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={() => setSendingQuote(quote)}
                        className="px-2.5 py-1.5 text-xs font-bold text-blue-700 bg-blue-50 hover:bg-blue-100 border border-blue-200/80 rounded-xl transition-colors flex items-center gap-1 cursor-pointer"
                        title={tx('Send quote to client via Telegram, Messenger, or Email', 'ផ្ញើសម្រង់តម្លៃទៅអតិថិជនតាម Telegram, Messenger ឬ Email')}
                      >
                        <Send className="w-3.5 h-3.5" />
                        <span className="hidden xl:inline">{tx('Send', 'ផ្ញើ')}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setSharingQuote(quote)}
                        className="p-2 text-indigo-600 hover:bg-indigo-50 border border-transparent hover:border-indigo-100 rounded-xl transition-colors cursor-pointer"
                        title={tx('Share public quote link', 'ចែករំលែកតំណសម្រង់តម្លៃសាធារណៈ')}
                      >
                        <Share2 className="w-4 h-4" />
                      </button>

                      <button
                        type="button"
                        onClick={() => onPreviewQuote(quote)}
                        className="p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition-colors cursor-pointer"
                        title={tx('Preview & Export 1-Page A4 PDF/Image', 'មើលជាមុន និងនាំចេញ PDF/រូបភាព ១ទំព័រ A4')}
                      >
                        <Eye className="w-4 h-4" />
                      </button>

                      <button
                        type="button"
                        onClick={() => onDuplicateQuote(quote.id)}
                        className="p-2 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition-colors cursor-pointer"
                        title={tx('Duplicate this quotation', 'ចម្លងសម្រង់តម្លៃនេះ')}
                      >
                        <Copy className="w-4 h-4" />
                      </button>

                      <button
                        type="button"
                        onClick={() => onEditQuote(quote)}
                        className="p-2 text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-colors cursor-pointer"
                        title={tx('Edit Quotation', 'កែសម្រួលសម្រង់តម្លៃ')}
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>

                      <button
                        type="button"
                        onClick={() => onOpenClientPortal(quote.publicShareId)}
                        className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-colors cursor-pointer"
                        title={tx('Open Public Client Portal', 'បើកទំព័រសាធារណៈសម្រាប់អតិថិជន')}
                      >
                        <ExternalLink className="w-4 h-4" />
                      </button>

                      <button
                        type="button"
                        onClick={() => setDeletingQuote(quote)}
                        className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-colors cursor-pointer"
                        title={tx('Delete quotation', 'លុបសម្រង់តម្លៃ')}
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
          lang={lang}
          onOpenPortal={onOpenClientPortal}
          onNotify={onNotify}
        />
      )}

      {/* SEND MODAL */}
      {sendingQuote && (
        <Modal
          isOpen={true}
          onClose={() => setSendingQuote(null)}
          title={tx('Send Quotation to Client', 'ផ្ញើសម្រង់តម្លៃទៅអតិថិជន')}
          subtitle={tx(
            `Deliver ${sendingQuote.quoteNumber} to ${clientMap.get(sendingQuote.clientId)?.name || 'Client'}`,
            `ផ្ញើ ${sendingQuote.quoteNumber} ទៅ ${clientMap.get(sendingQuote.clientId)?.name || 'អតិថិជន'}`
          )}
        >
          <div className="space-y-4">
            <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl space-y-1 text-xs">
              <div className="flex justify-between font-bold text-slate-800">
                <span>{tx('Total Deliverables:', 'ទឹកប្រាក់សរុប៖')}</span>
                <span className="font-mono text-indigo-600">${sendingQuote.total.toFixed(2)}</span>
              </div>
              <div className="text-slate-500">
                {t.client}: {clientMap.get(sendingQuote.clientId)?.name || tx('Unknown', 'មិនស្គាល់')}
                {clientMap.get(sendingQuote.clientId)?.phone && ` • ${clientMap.get(sendingQuote.clientId)?.phone}`}
                {clientMap.get(sendingQuote.clientId)?.email && ` • ${clientMap.get(sendingQuote.clientId)?.email}`}
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="text-xs font-bold text-slate-700">
                  {tx('Pre-Written Client Message', 'សារត្រៀមសម្រាប់អតិថិជន')}
                </label>
                <button
                  type="button"
                  onClick={() => handleCopySendMessage(sendingQuote, clientMap.get(sendingQuote.clientId))}
                  className="text-xs text-indigo-600 hover:text-indigo-800 font-semibold flex items-center gap-1 cursor-pointer"
                >
                  {copiedMessage ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                  <span>
                    {copiedMessage
                      ? tx('Copied Message!', 'បានចម្លងសារ!')
                      : tx('Copy Message', 'ចម្លងសារ')}
                  </span>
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
                  `${tx('Quotation', 'សម្រង់តម្លៃ')} ${sendingQuote.quoteNumber} ${tx('from', 'ពី')} ${business.name} ($${sendingQuote.total.toFixed(2)})`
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
                  onNotify?.(
                    tx(
                      'Message & link copied — paste directly in Messenger!',
                      'បានចម្លងសារ និងតំណ — សូមបិទភ្ជាប់ផ្ទាល់ក្នុង Messenger!'
                    ),
                    'info'
                  );
                }}
                className="px-3 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Messenger</span>
              </a>

              <a
                href={`mailto:${clientMap.get(sendingQuote.clientId)?.email || ''}?subject=${encodeURIComponent(
                  `${tx('Quotation', 'សម្រង់តម្លៃ')} ${sendingQuote.quoteNumber} - ${business.name}`
                )}&body=${encodeURIComponent(
                  getSendMessage(sendingQuote, clientMap.get(sendingQuote.clientId))
                )}`}
                onClick={() => handleConfirmSend(sendingQuote)}
                className="px-3 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <Mail className="w-4 h-4" />
                <span>{tx('Email', 'អ៊ីមែល')}</span>
              </a>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={() => handleConfirmSend(sendingQuote)}
                className="px-4 py-2 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200 rounded-xl text-xs font-bold cursor-pointer"
              >
                {tx('Mark Status as "Sent"', 'សម្គាល់ស្ថានភាពជា "បានផ្ញើ"')}
              </button>

              <button
                type="button"
                onClick={() => setSendingQuote(null)}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-xl cursor-pointer"
              >
                {t.cancel}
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
        lang={lang}
        title={tx('Delete Quotation', 'លុបសម្រង់តម្លៃ')}
        message={
          deletingQuote
            ? tx(
                `Delete quotation ${deletingQuote.quoteNumber}? This action cannot be undone.`,
                `លុបសម្រង់តម្លៃ ${deletingQuote.quoteNumber}? សកម្មភាពនេះមិនអាចត្រឡប់វិញបានទេ។`
              )
            : ''
        }
        confirmLabel={tx('Delete Quotation', 'លុបសម្រង់តម្លៃ')}
        variant="danger"
      />
    </div>
  );
};
