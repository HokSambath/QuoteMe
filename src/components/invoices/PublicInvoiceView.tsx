import React, { useState, useEffect, useRef } from 'react';
import { Invoice, Business, Client, Language } from '../../types';
import { db } from '../../services/db';
import { translations, pickLang } from '../../services/i18n';
import { TemplateMinimal } from '../documents/TemplateMinimal';
import { TemplateCreator } from '../documents/TemplateCreator';
import { TemplateProfessional } from '../documents/TemplateProfessional';
import { Modal } from '../common/Modal';
import { ShareDocumentModal } from '../common/ShareDocumentModal';
import { StatusBadge } from '../common/Badge';
import {
  exportDocumentAsImage,
  exportDocumentAsPdf,
} from '../../utils/exportDocument';
import {
  CheckCircle2,
  Printer,
  ArrowLeft,
  Share2,
  CreditCard,
  Image as ImageIcon,
  FileDown,
} from 'lucide-react';

interface PublicInvoiceViewProps {
  invoice: Invoice;
  business: Business;
  client: Client;
  initialLang?: Language;
  onLanguageChange?: (lang: Language) => void;
  onBackToApp?: () => void;
  onPaymentRecorded?: () => void;
}

export const PublicInvoiceView: React.FC<PublicInvoiceViewProps> = ({
  invoice: initialInvoice,
  business,
  client,
  initialLang = 'en',
  onLanguageChange,
  onBackToApp,
  onPaymentRecorded,
}) => {
  const [invoice, setInvoice] = useState<Invoice>(initialInvoice);
  const [lang, setLang] = useState<Language>(initialLang);
  const [isRecordSlipModalOpen, setIsRecordSlipModalOpen] = useState(false);
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [isExporting, setIsExporting] = useState<'image' | 'pdf' | null>(null);

  // Client payment submission state
  const [reference, setReference] = useState('');
  const [paidAmount, setPaidAmount] = useState(initialInvoice.outstandingBalance);
  const [paymentMethod, setPaymentMethod] = useState<'aba_bank' | 'acleda_bank' | 'wing' | 'bank_transfer'>('aba_bank');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  const docWrapperRef = useRef<HTMLDivElement>(null);
  const t = translations[lang];
  const tx = (en: string, km: string) => pickLang(lang, en, km);

  const switchLang = (next: Language) => {
    setLang(next);
    onLanguageChange?.(next);
  };

  useEffect(() => {
    setLang(initialLang);
  }, [initialLang]);

  useEffect(() => {
    setInvoice(initialInvoice);
    setPaidAmount(initialInvoice.outstandingBalance);
  }, [initialInvoice]);

  const getPrintableEl = (): HTMLElement | null =>
    (docWrapperRef.current?.querySelector('.printable-document') as HTMLElement) ||
    docWrapperRef.current;

  const showNotice = (msg: string) => {
    setSuccessMessage(msg);
    setTimeout(() => setSuccessMessage(''), 3500);
  };

  const handleSaveImage = async () => {
    const el = getPrintableEl();
    if (!el) return;
    try {
      setIsExporting('image');
      await exportDocumentAsImage(el, invoice.invoiceNumber);
      showNotice(tx(`${invoice.invoiceNumber}.png saved as 1-page A4!`, `បានរក្សាទុក ${invoice.invoiceNumber}.png ជាទម្រង់ A4 ១ទំព័រ!`));
    } catch {
      showNotice(tx('Could not export image. Try Print A4 instead.', 'មិនអាចនាំចេញរូបភាពបានទេ។ សូមសាកល្បងបោះពុម្ព A4 ជំនួសវិញ។'));
    } finally {
      setIsExporting(null);
    }
  };

  const handleSavePdf = async () => {
    const el = getPrintableEl();
    if (!el) return;
    try {
      setIsExporting('pdf');
      await exportDocumentAsPdf(el, invoice.invoiceNumber);
      showNotice(tx(`${invoice.invoiceNumber}.pdf saved as 1-page A4!`, `បានរក្សាទុក ${invoice.invoiceNumber}.pdf ជាទម្រង់ A4 ១ទំព័រ!`));
    } catch {
      showNotice(tx('Could not export PDF. Try Print A4 instead.', 'មិនអាចនាំចេញ PDF បានទេ។ សូមសាកល្បងបោះពុម្ព A4 ជំនួសវិញ។'));
    } finally {
      setIsExporting(null);
    }
  };

  const handleClientSubmitPayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reference.trim() || paidAmount <= 0) return;

    setIsSubmitting(true);
    const payment = db.recordPayment({
      invoiceId: invoice.id,
      amount: paidAmount,
      paymentMethod,
      reference: reference.trim(),
      date: new Date().toISOString().split('T')[0],
      notes: 'Submitted by client via online invoice portal',
    });

    if (payment) {
      const refreshed = db.getInvoiceById(invoice.id);
      if (refreshed) {
        setInvoice(refreshed);
        setPaidAmount(refreshed.outstandingBalance);
      }
      setIsRecordSlipModalOpen(false);
      setReference('');
      showNotice(
        tx(
          'Thank you! Your payment reference has been recorded and submitted.',
          'សូមអរគុណ! លេខយោងការបង់ប្រាក់របស់អ្នកត្រូវបានកត់ត្រា និងដាក់ស្នើរួចរាល់។'
        )
      );
      if (onPaymentRecorded) onPaymentRecorded();
    }
    setIsSubmitting(false);
  };

  const isPaid = invoice.status === 'paid' || invoice.outstandingBalance <= 0;

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 flex flex-col selection:bg-indigo-500 selection:text-white print:bg-white print:p-0">
      {/* Top Header / Action Bar */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-slate-200 shadow-xs no-print">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            {onBackToApp && (
              <button
                type="button"
                onClick={onBackToApp}
                className="p-2 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-xl transition-colors flex items-center gap-1.5 text-xs font-semibold cursor-pointer"
                title={tx('Back to App', 'ត្រឡប់ទៅកម្មវិធី')}
              >
                <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">{t.dashboard}</span>
              </button>
            )}
            <div>
              <div className="flex items-center gap-2">
                <span className="font-mono font-bold text-slate-900 text-sm">
                  {invoice.invoiceNumber}
                </span>
                <StatusBadge status={invoice.status} lang={lang} size="sm" />
              </div>
              <p className="text-[11px] text-slate-500 font-medium">
                {tx('Issued by', 'ចេញដោយ')} <span className="font-semibold text-slate-700">{business.name}</span>
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Language Switch */}
            <div className="flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200 text-xs">
              <button
                type="button"
                onClick={() => switchLang('en')}
                className={`px-2 py-1 font-bold rounded-lg transition-all cursor-pointer ${
                  lang === 'en' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => switchLang('km')}
                className={`px-2 py-1 font-bold rounded-lg font-kantumruy transition-all cursor-pointer ${
                  lang === 'km' ? 'bg-white text-indigo-700 shadow-xs' : 'text-slate-500'
                }`}
              >
                ខ្មែរ
              </button>
            </div>

            <button
              type="button"
              disabled={isExporting !== null}
              onClick={handleSaveImage}
              className="px-2.5 py-1.5 text-xs font-bold text-indigo-700 bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 rounded-xl transition-colors flex items-center gap-1 cursor-pointer disabled:opacity-50"
            >
              <ImageIcon className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">
                {isExporting === 'image' ? tx('Saving...', 'កំពុងរក្សាទុក...') : tx('Save Image', 'រក្សាទុករូបភាព')}
              </span>
            </button>

            <button
              type="button"
              disabled={isExporting !== null}
              onClick={handleSavePdf}
              className="px-2.5 py-1.5 text-xs font-bold text-white bg-slate-900 hover:bg-slate-800 rounded-xl transition-colors flex items-center gap-1 cursor-pointer disabled:opacity-50"
            >
              <FileDown className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">
                {isExporting === 'pdf' ? tx('Saving...', 'កំពុងរក្សាទុក...') : tx('Save PDF', 'រក្សាទុក PDF')}
              </span>
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition-colors cursor-pointer"
              title={tx('Print or Save PDF', 'បោះពុម្ព ឬរក្សាទុក PDF')}
            >
              <Printer className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => setIsShareModalOpen(true)}
              className="px-2.5 py-1.5 text-xs font-bold text-white bg-sky-600 hover:bg-sky-700 rounded-xl transition-colors flex items-center gap-1 cursor-pointer"
              title={tx('Share to Telegram / Messenger', 'ចែករំលែកទៅ Telegram / Messenger')}
            >
              <Share2 className="w-3.5 h-3.5" />
              <span className="hidden md:inline">{tx('Share', 'ចែករំលែក')}</span>
            </button>

            {/* Payment Action */}
            {!isPaid && (
              <button
                type="button"
                onClick={() => setIsRecordSlipModalOpen(true)}
                className="px-3.5 py-2 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl shadow-sm shadow-indigo-200 transition-all flex items-center gap-1.5 active:scale-95 cursor-pointer"
              >
                <CreditCard className="w-3.5 h-3.5" />
                <span>{tx('Submit Payment Slip', 'ដាក់ស្នើបង្កាន់ដៃបង់ប្រាក់')}</span>
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Success banner if client just submitted */}
      {successMessage && (
        <div className="max-w-5xl mx-auto w-full px-4 sm:px-6 pt-4 no-print">
          <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl flex items-center gap-3 text-emerald-800 text-xs font-medium">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
            <span>{successMessage}</span>
          </div>
        </div>
      )}

      {/* Status Notice Banner if Paid */}
      {isPaid ? (
        <div className="max-w-5xl mx-auto w-full px-4 sm:px-6 pt-4 no-print">
          <div className="bg-emerald-500 text-white rounded-2xl p-4 shadow-sm flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-100 shrink-0" />
              <div>
                <h4 className="font-extrabold text-sm">{tx('Invoice Fully Paid', 'វិក្កយបត្របានបង់ពេញលេញ')}</h4>
                <p className="text-xs text-emerald-100">
                  {tx(
                    `Total of $${invoice.total.toFixed(2)} settled. Thank you for your business!`,
                    `ទឹកប្រាក់សរុប $${invoice.total.toFixed(2)} ត្រូវបានទូទាត់រួចរាល់។ សូមអរគុណសម្រាប់ការគាំទ្រ!`
                  )}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={handleSavePdf}
              className="px-3 py-1.5 bg-white text-emerald-900 rounded-xl text-xs font-bold hover:bg-emerald-50 transition-colors cursor-pointer shrink-0"
            >
              {tx('Download PDF Receipt', 'ទាញយកបង្កាន់ដៃ PDF')}
            </button>
          </div>
        </div>
      ) : (
        /* Outstanding Balance Pill */
        <div className="max-w-5xl mx-auto w-full px-4 sm:px-6 pt-4 no-print">
          <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                {tx('Outstanding Balance Due', 'សមតុល្យនៅជំពាក់')}
              </span>
              <div className="flex items-baseline gap-2 mt-0.5">
                <span className="text-2xl font-black font-mono text-slate-900">
                  ${invoice.outstandingBalance.toFixed(2)} USD
                </span>
                <span className="text-sm font-mono font-bold text-slate-500">
                  ({Math.round(invoice.outstandingBalance * (invoice.khrExchangeRate || 4100)).toLocaleString()} KHR)
                </span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setIsRecordSlipModalOpen(true)}
                className="w-full sm:w-auto px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl transition-all flex items-center justify-center gap-2 shadow-sm shadow-indigo-200 cursor-pointer"
              >
                <CreditCard className="w-4 h-4" />
                <span>{tx('Submit Payment Reference', 'ដាក់ស្នើលេខយោងបង់ប្រាក់')}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Document Body */}
      <main className="flex-1 max-w-5xl mx-auto w-full px-4 sm:px-6 py-6 print:p-0 print:max-w-none">
        <div
          ref={docWrapperRef}
          className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden print:border-none print:shadow-none print:rounded-none"
        >
          {invoice.templateStyle === 'minimal' && (
            <TemplateMinimal
              document={invoice}
              business={business}
              client={client}
              lang={lang}
              isInvoice={true}
            />
          )}
          {invoice.templateStyle === 'creator' && (
            <TemplateCreator
              document={invoice}
              business={business}
              client={client}
              lang={lang}
              isInvoice={true}
            />
          )}
          {invoice.templateStyle === 'professional' && (
            <TemplateProfessional
              document={invoice}
              business={business}
              client={client}
              lang={lang}
              isInvoice={true}
            />
          )}
        </div>
      </main>

      {/* Share Modal */}
      <ShareDocumentModal
        isOpen={isShareModalOpen}
        onClose={() => setIsShareModalOpen(false)}
        document={invoice}
        business={business}
        client={client}
        isInvoice={true}
        lang={lang}
        documentElementRef={docWrapperRef}
        onNotify={(msg) => showNotice(msg)}
      />

      {/* Record Transfer Slip Modal */}
      {isRecordSlipModalOpen && (
        <Modal
          isOpen={isRecordSlipModalOpen}
          onClose={() => setIsRecordSlipModalOpen(false)}
          title={tx('Submit Payment Transfer Reference', 'ដាក់ស្នើលេខយោងផ្ទេរប្រាក់')}
          maxWidth="md"
        >
          <form onSubmit={handleClientSubmitPayment} className="space-y-4 p-2">
            <p className="text-xs text-slate-500">
              {tx(
                `Provide your transfer slip reference number or ABA transaction ID so ${business.name} can verify and issue your receipt.`,
                `សូមបញ្ចូលលេខយោងបង្កាន់ដៃផ្ទេរប្រាក់ ឬលេខប្រតិបត្តិការ ABA ដើម្បីឱ្យ ${business.name} ផ្ទៀងផ្ទាត់ និងចេញបង្កាន់ដៃជូនអ្នក។`
              )}
            </p>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                {tx('Payment Channel', 'បណ្តាញបង់ប្រាក់')}
              </label>
              <select
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value as any)}
                className="w-full px-3 py-2.5 text-xs font-bold border border-slate-300 rounded-xl bg-white"
              >
                <option value="aba_bank">ABA Bank Mobile</option>
                <option value="acleda_bank">ACLEDA ToanChet</option>
                <option value="wing">Wing Bank</option>
                <option value="bank_transfer">{tx('Other Bank / Bakong', 'ធនាគារផ្សេង / បាគង')}</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                {tx('Amount Transferred (USD) *', 'ទឹកប្រាក់ដែលបានផ្ទេរ (USD) *')}
              </label>
              <input
                type="number"
                step="0.01"
                required
                value={paidAmount}
                onChange={(e) => setPaidAmount(parseFloat(e.target.value) || 0)}
                className="w-full px-3.5 py-2.5 text-xs font-mono font-bold border border-slate-300 rounded-xl"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                {tx('Transaction ID / Slip Reference *', 'លេខប្រតិបត្តិការ / លេខយោងបង្កាន់ដៃ *')}
              </label>
              <input
                type="text"
                required
                value={reference}
                onChange={(e) => setReference(e.target.value)}
                placeholder={tx('e.g. 0987654321 or ABA-TRX-...', 'ឧ. 0987654321 ឬ ABA-TRX-...')}
                className="w-full px-3.5 py-2.5 text-xs font-mono border border-slate-300 rounded-xl"
              />
            </div>

            <div className="pt-2 flex gap-2">
              <button
                type="submit"
                disabled={isSubmitting}
                className="flex-1 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition-all shadow-xs disabled:opacity-50 cursor-pointer"
              >
                {isSubmitting
                  ? tx('Submitting...', 'កំពុងដាក់ស្នើ...')
                  : tx('Confirm & Notify Creator', 'បញ្ជាក់ និងជូនដំណឹង')}
              </button>
              <button
                type="button"
                onClick={() => setIsRecordSlipModalOpen(false)}
                className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold transition-colors cursor-pointer"
              >
                {t.cancel}
              </button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
};
