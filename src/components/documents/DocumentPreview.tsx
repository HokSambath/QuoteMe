import React, { useState, useRef, useEffect } from 'react';
import {
  Quotation,
  Invoice,
  Business,
  Client,
  Payment,
  Language,
  TemplateStyle,
} from '../../types';
import { TemplateMinimal } from './TemplateMinimal';
import { TemplateCreator } from './TemplateCreator';
import { TemplateProfessional } from './TemplateProfessional';
import { translations, pickLang } from '../../services/i18n';
import {
  exportDocumentAsImage,
  exportDocumentAsPdf,
} from '../../utils/exportDocument';
import { formatDate, formatPaymentMethodLabel } from '../../utils/formatters';
import { ShareDocumentModal } from '../common/ShareDocumentModal';
import { ConfirmModal } from '../common/ConfirmModal';
import {
  Printer,
  Share2,
  ArrowLeft,
  Receipt,
  ExternalLink,
  CreditCard,
  Palette,
  FileDown,
  Image as ImageIcon,
  Plus,
  Edit2,
  Trash2,
  CheckCircle2,
} from 'lucide-react';

interface DocumentPreviewProps {
  document: Quotation | Invoice;
  business: Business;
  client: Client;
  isInvoice: boolean;
  payments?: Payment[];
  onBack: () => void;
  onEdit?: () => void;
  onDuplicate?: () => void;
  onConvertToInvoice?: (quotationId: string) => void;
  onRecordPayment?: (invoiceId: string) => void;
  onEditPayment?: (payment: Payment) => void;
  onDeletePayment?: (paymentId: string) => void;
  onOpenClientPortal?: (publicShareId: string) => void;
  onTemplateChange?: (template: TemplateStyle) => void;
  onNotify?: (message: string, type?: 'success' | 'error' | 'info') => void;
  initialLang?: Language;
}

export const DocumentPreview: React.FC<DocumentPreviewProps> = ({
  document: doc,
  business,
  client,
  isInvoice,
  payments = [],
  onBack,
  onEdit,
  onDuplicate,
  onConvertToInvoice,
  onRecordPayment,
  onEditPayment,
  onDeletePayment,
  onOpenClientPortal,
  onTemplateChange,
  onNotify,
  initialLang = 'en',
}) => {
  const [currentTemplate, setCurrentTemplate] = useState<TemplateStyle>(
    doc.templateStyle || business.defaultTemplate || 'creator'
  );
  const [docLang, setDocLang] = useState<Language>(initialLang);
  const [isExporting, setIsExporting] = useState<'pdf' | 'image' | null>(null);
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [deletingPayment, setDeletingPayment] = useState<Payment | null>(null);

  const previewContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setDocLang(initialLang);
  }, [initialLang]);

  useEffect(() => {
    setCurrentTemplate(doc.templateStyle || business.defaultTemplate || 'creator');
  }, [doc.id, doc.templateStyle, business.defaultTemplate]);

  const t = translations[docLang];
  const tx = (en: string, km: string) => pickLang(docLang, en, km);
  const docNumber = isInvoice
    ? (doc as Invoice).invoiceNumber
    : (doc as Quotation).quoteNumber;
  const invoice = isInvoice ? (doc as Invoice) : undefined;

  const getPrintableNode = (): HTMLElement | null => {
    return (
      (previewContainerRef.current?.querySelector('.printable-document') as HTMLElement) ||
      previewContainerRef.current
    );
  };

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadPdf = async () => {
    const el = getPrintableNode();
    if (!el) return;
    try {
      setIsExporting('pdf');
      await exportDocumentAsPdf(el, docNumber);
      onNotify?.(
        tx(`${docNumber}.pdf saved as 1-page A4!`, `បានរក្សាទុក ${docNumber}.pdf ជាទម្រង់ A4 ១ទំព័រ!`),
        'success'
      );
    } catch {
      onNotify?.(
        tx('Failed to generate PDF. Try using Print A4 instead.', 'បរាជ័យក្នុងការបង្កើត PDF។ សូមសាកល្បងបោះពុម្ព A4 ជំនួសវិញ។'),
        'error'
      );
    } finally {
      setIsExporting(null);
    }
  };

  const handleDownloadImage = async () => {
    const el = getPrintableNode();
    if (!el) return;
    try {
      setIsExporting('image');
      await exportDocumentAsImage(el, docNumber);
      onNotify?.(
        tx(`${docNumber}.png saved in 1-page A4 format!`, `បានរក្សាទុក ${docNumber}.png ជាទម្រង់ A4 ១ទំព័រ!`),
        'success'
      );
    } catch {
      onNotify?.(
        tx('Failed to export image. Please try again.', 'បរាជ័យក្នុងការនាំចេញរូបភាព។ សូមព្យាយាមម្តងទៀត។'),
        'error'
      );
    } finally {
      setIsExporting(null);
    }
  };

  const handleSelectTemplate = (style: TemplateStyle) => {
    setCurrentTemplate(style);
    if (onTemplateChange) {
      onTemplateChange(style);
    }
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Top Action Bar (hidden in print) */}
      <div className="no-print bg-white p-4 rounded-2xl border border-slate-200 shadow-sm space-y-3">
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3">
          {/* Left: Back, Template Switcher & Language */}
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={onBack}
              className="p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition-colors flex items-center gap-1.5 text-xs font-semibold cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{t.back}</span>
            </button>

            <div className="h-4 w-px bg-slate-200 hidden sm:block" />

            {/* Template pills */}
            <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl text-xs font-medium">
              <span className="text-slate-400 px-1.5 flex items-center gap-1">
                <Palette className="w-3.5 h-3.5" />
              </span>
              {(['creator', 'minimal', 'professional'] as TemplateStyle[]).map((style) => (
                <button
                  type="button"
                  key={style}
                  onClick={() => handleSelectTemplate(style)}
                  className={`px-2.5 py-1 rounded-lg capitalize text-xs font-semibold transition-all cursor-pointer ${
                    currentTemplate === style
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {style === 'creator'
                    ? tx('Creator', 'អ្នកបង្កើតមាតិកា')
                    : style === 'minimal'
                    ? tx('Minimal', 'សាមញ្ញ')
                    : tx('Professional', 'វិជ្ជាជីវៈ')}
                </button>
              ))}
            </div>

            {/* Document Language switcher */}
            <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl text-xs">
              <button
                type="button"
                onClick={() => setDocLang('en')}
                className={`px-2 py-1 rounded-lg font-semibold cursor-pointer ${
                  docLang === 'en'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setDocLang('km')}
                className={`px-2 py-1 rounded-lg font-semibold cursor-pointer ${
                  docLang === 'km'
                    ? 'bg-white text-indigo-700 shadow-xs font-kantumruy'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                ខ្មែរ
              </button>
            </div>
          </div>

          {/* Right: Document Editing & Workflow Actions */}
          <div className="flex flex-wrap items-center gap-2">
            {onEdit && (
              <button
                type="button"
                onClick={onEdit}
                className="px-3 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-xl transition-all flex items-center gap-1.5 shadow-xs cursor-pointer"
              >
                <Edit2 className="w-3.5 h-3.5 text-slate-500" />
                <span>{t.edit}</span>
              </button>
            )}

            {onDuplicate && (
              <button
                type="button"
                onClick={onDuplicate}
                className="px-3 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-xl transition-all flex items-center gap-1.5 shadow-xs cursor-pointer"
              >
                <span>{t.duplicate}</span>
              </button>
            )}

            {onOpenClientPortal && (
              <button
                type="button"
                onClick={() => onOpenClientPortal(doc.publicShareId)}
                className="px-3 py-2 text-xs font-bold text-indigo-700 bg-indigo-50 hover:bg-indigo-100 border border-indigo-200/80 rounded-xl transition-all flex items-center gap-1.5 active:scale-95 shadow-xs cursor-pointer"
                title={
                  isInvoice
                    ? tx('Open Client Invoice Portal', 'បើកទំព័រវិក្កយបត្រសម្រាប់អតិថិជន')
                    : tx('Open Client Quote Portal', 'បើកទំព័រសម្រង់តម្លៃសម្រាប់អតិថិជន')
                }
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>{tx('Client Portal', 'ទំព័រអតិថិជន')}</span>
              </button>
            )}

            {!isInvoice && onConvertToInvoice && (
              <button
                type="button"
                onClick={() => onConvertToInvoice(doc.id)}
                className="px-3.5 py-2 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl transition-all shadow-sm flex items-center gap-1.5 active:scale-95 cursor-pointer"
              >
                <Receipt className="w-3.5 h-3.5" />
                <span>{t.convertToInvoice}</span>
              </button>
            )}

            {isInvoice && invoice && onRecordPayment && invoice.outstandingBalance > 0 && (
              <button
                type="button"
                onClick={() => onRecordPayment(doc.id)}
                className="px-3.5 py-2 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl transition-all shadow-sm flex items-center gap-1.5 active:scale-95 cursor-pointer"
              >
                <CreditCard className="w-3.5 h-3.5" />
                <span>{t.recordPayment}</span>
              </button>
            )}
          </div>
        </div>

        {/* Second Row: Dedicated 1-Page A4 Export & Telegram/Messenger Share Bar */}
        <div className="pt-2.5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
          <span className="text-[11px] font-semibold text-slate-500">
            {tx('Single-Page A4 Export & Direct Client Sharing', 'នាំចេញជា ១ទំព័រ A4 និងចែករំលែកផ្ទាល់ទៅអតិថិជន')}
          </span>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              disabled={isExporting !== null}
              onClick={handleDownloadImage}
              className="px-3.5 py-2 text-xs font-bold text-indigo-700 bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 rounded-xl transition-all flex items-center gap-1.5 active:scale-95 cursor-pointer disabled:opacity-50"
            >
              <ImageIcon className="w-3.5 h-3.5" />
              <span>
                {isExporting === 'image'
                  ? tx('Saving PNG...', 'កំពុងរក្សាទុក PNG...')
                  : tx('Save Image (PNG)', 'រក្សាទុកជារូបភាព (PNG)')}
              </span>
            </button>

            <button
              type="button"
              disabled={isExporting !== null}
              onClick={handleDownloadPdf}
              className="px-3.5 py-2 text-xs font-bold text-white bg-slate-900 hover:bg-slate-800 rounded-xl transition-all flex items-center gap-1.5 shadow-xs active:scale-95 cursor-pointer disabled:opacity-50"
            >
              <FileDown className="w-3.5 h-3.5" />
              <span>
                {isExporting === 'pdf'
                  ? tx('Saving PDF...', 'កំពុងរក្សាទុក PDF...')
                  : tx('Save PDF (1-Page A4)', 'រក្សាទុក PDF (១ទំព័រ A4)')}
              </span>
            </button>

            <button
              type="button"
              onClick={handlePrint}
              className="px-3 py-2 text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-all flex items-center gap-1.5 active:scale-95 cursor-pointer"
              title={tx('Open browser print dialog (1-Page A4)', 'បើកផ្ទាំងបោះពុម្ព (១ទំព័រ A4)')}
            >
              <Printer className="w-3.5 h-3.5" />
              <span>{tx('Print A4', 'បោះពុម្ព A4')}</span>
            </button>

            <button
              type="button"
              onClick={() => setIsShareModalOpen(true)}
              className="px-3.5 py-2 text-xs font-bold text-white bg-sky-600 hover:bg-sky-700 rounded-xl transition-all flex items-center gap-1.5 shadow-xs active:scale-95 cursor-pointer"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>{tx('Share (Telegram / Messenger)', 'ចែករំលែក (Telegram / Messenger)')}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Render Selected 1-Page A4 Template */}
      <div ref={previewContainerRef} className="transition-all duration-200">
        {currentTemplate === 'minimal' && (
          <TemplateMinimal
            document={doc}
            business={business}
            client={client}
            isInvoice={isInvoice}
            lang={docLang}
          />
        )}
        {currentTemplate === 'creator' && (
          <TemplateCreator
            document={doc}
            business={business}
            client={client}
            isInvoice={isInvoice}
            lang={docLang}
          />
        )}
        {currentTemplate === 'professional' && (
          <TemplateProfessional
            document={doc}
            business={business}
            client={client}
            isInvoice={isInvoice}
            lang={docLang}
          />
        )}
      </div>

      {/* Invoice Payment History Card (visible in workspace, hidden on print/export) */}
      {isInvoice && invoice && (
        <div className="no-print max-w-4xl mx-auto bg-white rounded-2xl border border-slate-200 shadow-xs p-5 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-3">
            <div>
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <CreditCard className="w-4 h-4 text-emerald-600" />
                <span>{tx('Payment History', 'ប្រវត្តិការបង់ប្រាក់')} ({payments.length})</span>
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                {t.total}: <strong className="font-mono text-slate-900">${invoice.total.toFixed(2)}</strong> •{' '}
                {t.paid}: <strong className="font-mono text-emerald-700">${invoice.paidAmount.toFixed(2)}</strong> •{' '}
                {tx('Balance', 'សមតុល្យ')}: <strong className="font-mono text-rose-600">${invoice.outstandingBalance.toFixed(2)}</strong>
              </p>
            </div>

            {onRecordPayment && invoice.outstandingBalance > 0 ? (
              <button
                type="button"
                onClick={() => onRecordPayment(invoice.id)}
                className="px-3.5 py-2 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl shadow-xs flex items-center gap-1.5 self-start sm:self-auto cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>{tx('Add Payment', 'បន្ថែមការបង់ប្រាក់')}</span>
              </button>
            ) : (
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-200">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>{tx('Paid in Full', 'បានបង់ពេញលេញ')}</span>
              </span>
            )}
          </div>

          {payments.length === 0 ? (
            <p className="text-xs text-slate-400 italic py-4 text-center">
              {tx(
                `No payments recorded yet for ${invoice.invoiceNumber}.`,
                `មិនទាន់មានកំណត់ត្រាការបង់ប្រាក់សម្រាប់ ${invoice.invoiceNumber} នៅឡើយទេ។`
              )}
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 text-slate-500 font-bold uppercase tracking-wider border-b border-slate-200">
                  <tr>
                    <th className="py-2.5 px-3">{tx('Date', 'កាលបរិច្ឆេទ')}</th>
                    <th className="py-2.5 px-3">{tx('Method', 'វិធីបង់ប្រាក់')}</th>
                    <th className="py-2.5 px-3">{tx('Reference', 'លេខយោង')}</th>
                    <th className="py-2.5 px-3">{t.notes}</th>
                    <th className="py-2.5 px-3 text-right">{t.amount}</th>
                    <th className="py-2.5 px-3 text-right">{t.actions}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {payments.map((p) => (
                    <tr key={p.id} className="hover:bg-slate-50/70">
                      <td className="py-2.5 px-3 font-medium text-slate-800 whitespace-nowrap">
                        {formatDate(p.date || p.createdAt)}
                      </td>
                      <td className="py-2.5 px-3">
                        <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-slate-100 text-slate-700 border border-slate-200">
                          {formatPaymentMethodLabel(p.paymentMethod, p.customPaymentMethod, docLang)}
                        </span>
                      </td>
                      <td className="py-2.5 px-3 font-mono text-slate-500">
                        {p.reference || '—'}
                      </td>
                      <td className="py-2.5 px-3 text-slate-600 max-w-xs truncate">
                        {p.notes || '—'}
                      </td>
                      <td className="py-2.5 px-3 text-right font-mono font-bold text-emerald-700 whitespace-nowrap">
                        ${p.amount.toFixed(2)}
                      </td>
                      <td className="py-2.5 px-3 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-1">
                          {onEditPayment && (
                            <button
                              type="button"
                              onClick={() => onEditPayment(p)}
                              className="p-1.5 text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors cursor-pointer"
                              title={tx('Edit Payment', 'កែសម្រួលការបង់ប្រាក់')}
                            >
                              <Edit2 className="w-3.5 h-3.5" />
                            </button>
                          )}
                          {onDeletePayment && (
                            <button
                              type="button"
                              onClick={() => setDeletingPayment(p)}
                              className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer"
                              title={tx('Delete Payment', 'លុបការបង់ប្រាក់')}
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* Share Modal */}
      <ShareDocumentModal
        isOpen={isShareModalOpen}
        onClose={() => setIsShareModalOpen(false)}
        document={doc}
        business={business}
        client={client}
        isInvoice={isInvoice}
        lang={docLang}
        documentElementRef={previewContainerRef}
        onOpenPortal={onOpenClientPortal}
        onNotify={onNotify}
      />

      {/* Delete Payment Confirmation Modal */}
      <ConfirmModal
        isOpen={!!deletingPayment}
        onClose={() => setDeletingPayment(null)}
        onConfirm={() => {
          if (deletingPayment && onDeletePayment) {
            onDeletePayment(deletingPayment.id);
          }
        }}
        lang={docLang}
        title={tx('Delete Payment Entry', 'លុបកំណត់ត្រាការបង់ប្រាក់')}
        message={
          deletingPayment
            ? tx(
                `Remove the $${deletingPayment.amount.toFixed(2)} payment recorded on ${formatDate(
                  deletingPayment.date
                )}? The invoice balance and status will recalculate automatically.`,
                `លុបការបង់ប្រាក់ $${deletingPayment.amount.toFixed(2)} ដែលបានកត់ត្រានៅថ្ងៃ ${formatDate(
                  deletingPayment.date
                )}? សមតុល្យ និងស្ថានភាពវិក្កយបត្រនឹងគណនាឡើងវិញដោយស្វ័យប្រវត្តិ។`
              )
            : ''
        }
        confirmLabel={tx('Delete Payment', 'លុបការបង់ប្រាក់')}
        variant="danger"
      />
    </div>
  );
};
