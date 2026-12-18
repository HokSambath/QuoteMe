import React, { useState, useEffect, useRef } from 'react';
import { Invoice, Business, Client, Language } from '../../types';
import { db } from '../../services/db';
import { TemplateMinimal } from '../documents/TemplateMinimal';
import { TemplateCreator } from '../documents/TemplateCreator';
import { TemplateProfessional } from '../documents/TemplateProfessional';
import { KhqrBadge } from '../common/KhqrBadge';
import { Modal } from '../common/Modal';
import { ShareDocumentModal } from '../common/ShareDocumentModal';
import {
  exportDocumentAsImage,
  exportDocumentAsPdf,
} from '../../utils/exportDocument';
import {
  CheckCircle2,
  Printer,
  ArrowLeft,
  Share2,
  QrCode,
  CreditCard,
  Image as ImageIcon,
  FileDown,
} from 'lucide-react';

interface PublicInvoiceViewProps {
  invoice: Invoice;
  business: Business;
  client: Client;
  onBackToApp?: () => void;
  onPaymentRecorded?: () => void;
}

export const PublicInvoiceView: React.FC<PublicInvoiceViewProps> = ({
  invoice: initialInvoice,
  business,
  client,
  onBackToApp,
  onPaymentRecorded,
}) => {
  const [invoice, setInvoice] = useState<Invoice>(initialInvoice);
  const [lang, setLang] = useState<Language>('en');
  const [isPayModalOpen, setIsPayModalOpen] = useState(false);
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
      showNotice(`${invoice.invoiceNumber}.png saved as 1-page A4!`);
    } catch {
      showNotice('Could not export image. Try Print A4 instead.');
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
      showNotice(`${invoice.invoiceNumber}.pdf saved as 1-page A4!`);
    } catch {
      showNotice('Could not export PDF. Try Print A4 instead.');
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
      showNotice('Thank you! Your payment reference has been recorded and submitted.');
      if (onPaymentRecorded) onPaymentRecorded();
    }
    setIsSubmitting(false);
  };

  const isPaid = invoice.status === 'paid' || invoice.outstandingBalance <= 0;
  const isOverdue = invoice.status === 'overdue';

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
                title="Back to App"
              >
                <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Dashboard</span>
              </button>
            )}
            <div>
              <div className="flex items-center gap-2">
                <span className="font-mono font-bold text-slate-900 text-sm">
                  {invoice.invoiceNumber}
                </span>
                <span
                  className={`text-[11px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ${
                    isPaid
                      ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                      : isOverdue
                      ? 'bg-red-50 text-red-700 border border-red-200'
                      : 'bg-amber-50 text-amber-700 border border-amber-200'
                  }`}
                >
                  {invoice.status.replace('_', ' ')}
                </span>
              </div>
              <p className="text-[11px] text-slate-500 font-medium">
                Issued by <span className="font-semibold text-slate-700">{business.name}</span>
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Language Switch */}
            <div className="flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200 text-xs">
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`px-2 py-1 font-bold rounded-lg transition-all cursor-pointer ${
                  lang === 'en' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLang('km')}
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
              <span className="hidden sm:inline">{isExporting === 'image' ? 'Saving...' : 'Save Image'}</span>
            </button>

            <button
              type="button"
              disabled={isExporting !== null}
              onClick={handleSavePdf}
              className="px-2.5 py-1.5 text-xs font-bold text-white bg-slate-900 hover:bg-slate-800 rounded-xl transition-colors flex items-center gap-1 cursor-pointer disabled:opacity-50"
            >
              <FileDown className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{isExporting === 'pdf' ? 'Saving...' : 'Save PDF'}</span>
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition-colors cursor-pointer"
              title="Print or Save PDF"
            >
              <Printer className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => setIsShareModalOpen(true)}
              className="px-2.5 py-1.5 text-xs font-bold text-white bg-sky-600 hover:bg-sky-700 rounded-xl transition-colors flex items-center gap-1 cursor-pointer"
              title="Share to Telegram / Messenger"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span className="hidden md:inline">Share</span>
            </button>

            {/* Payment Actions */}
            {!isPaid && (
              <>
                <button
                  type="button"
                  onClick={() => setIsPayModalOpen(true)}
                  className="px-3.5 py-2 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl shadow-sm shadow-indigo-200 transition-all flex items-center gap-1.5 active:scale-95 cursor-pointer"
                >
                  <QrCode className="w-3.5 h-3.5" />
                  <span>Scan to Pay (KHQR)</span>
                </button>
                <button
                  type="button"
                  onClick={() => setIsRecordSlipModalOpen(true)}
                  className="hidden sm:flex px-3 py-2 text-xs font-bold text-slate-700 bg-white hover:bg-slate-50 border border-slate-300 rounded-xl transition-colors items-center gap-1.5 cursor-pointer"
                >
                  <CreditCard className="w-3.5 h-3.5 text-slate-500" />
                  <span>Submit Slip</span>
                </button>
              </>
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
                <h4 className="font-extrabold text-sm">Invoice Fully Paid</h4>
                <p className="text-xs text-emerald-100">
                  Total of ${invoice.total.toFixed(2)} settled. Thank you for your business!
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={handleSavePdf}
              className="px-3 py-1.5 bg-white text-emerald-900 rounded-xl text-xs font-bold hover:bg-emerald-50 transition-colors cursor-pointer shrink-0"
            >
              Download PDF Receipt
            </button>
          </div>
        </div>
      ) : (
        /* Outstanding Balance Pill */
        <div className="max-w-5xl mx-auto w-full px-4 sm:px-6 pt-4 no-print">
          <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Outstanding Balance Due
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
                onClick={() => setIsPayModalOpen(true)}
                className="w-full sm:w-auto px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl transition-all flex items-center justify-center gap-2 shadow-sm shadow-indigo-200 cursor-pointer"
              >
                <QrCode className="w-4 h-4" />
                <span>Pay Now with ABA / Bakong</span>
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
        documentElementRef={docWrapperRef}
        onNotify={(msg) => showNotice(msg)}
      />

      {/* Interactive Pay with KHQR Modal */}
      {isPayModalOpen && (
        <Modal
          isOpen={isPayModalOpen}
          onClose={() => setIsPayModalOpen(false)}
          title="Scan to Pay with ABA or Bakong KHQR"
          maxWidth="md"
        >
          <div className="space-y-5 p-2 text-center">
            <p className="text-xs text-slate-500">
              Open ABA Mobile, ACLEDA, Wing, or any Bakong-enabled app to scan this QR code.
            </p>

            <div className="flex justify-center py-2">
              <KhqrBadge
                bankName={business.bankAccount?.bankName || business.paymentDetails?.bankName || 'ABA Bank'}
                accountName={business.bankAccount?.accountName || business.paymentDetails?.accountName || business.name}
                accountNumber={business.bankAccount?.accountNumber || business.paymentDetails?.accountNumber || '001 234 567'}
                amount={invoice.outstandingBalance}
                currency={invoice.currency}
                size={180}
              />
            </div>

            <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200 text-left text-xs space-y-1.5">
              <div className="flex justify-between">
                <span className="text-slate-500">Beneficiary:</span>
                <span className="font-bold text-slate-900">
                  {business.bankAccount?.accountName || business.paymentDetails?.accountName || business.name}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Bank:</span>
                <span className="font-bold text-slate-900">
                  {business.bankAccount?.bankName || business.paymentDetails?.bankName || 'ABA Bank'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Account No:</span>
                <span className="font-mono font-bold text-slate-900">
                  {business.bankAccount?.accountNumber || business.paymentDetails?.accountNumber || '001 234 567'}
                </span>
              </div>
              <div className="flex justify-between border-t border-slate-200 pt-1.5 font-bold">
                <span className="text-indigo-900">Exact Amount:</span>
                <span className="font-mono text-indigo-950">${invoice.outstandingBalance.toFixed(2)} USD</span>
              </div>
            </div>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => {
                  setIsPayModalOpen(false);
                  setIsRecordSlipModalOpen(true);
                }}
                className="flex-1 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold transition-all shadow-xs cursor-pointer"
              >
                I Have Transferred → Submit Slip Ref
              </button>
              <button
                type="button"
                onClick={() => setIsPayModalOpen(false)}
                className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </Modal>
      )}

      {/* Record Transfer Slip Modal */}
      {isRecordSlipModalOpen && (
        <Modal
          isOpen={isRecordSlipModalOpen}
          onClose={() => setIsRecordSlipModalOpen(false)}
          title="Submit Payment Transfer Reference"
          maxWidth="md"
        >
          <form onSubmit={handleClientSubmitPayment} className="space-y-4 p-2">
            <p className="text-xs text-slate-500">
              Provide your transfer slip reference number or ABA transaction ID so {business.name} can verify and issue your receipt.
            </p>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Payment Channel
              </label>
              <select
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value as any)}
                className="w-full px-3 py-2.5 text-xs font-bold border border-slate-300 rounded-xl bg-white"
              >
                <option value="aba_bank">ABA Bank Mobile</option>
                <option value="acleda_bank">ACLEDA ToanChet</option>
                <option value="wing">Wing Bank</option>
                <option value="bank_transfer">Other Bank / Bakong</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Amount Transferred (USD) *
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
                Transaction ID / Slip Reference *
              </label>
              <input
                type="text"
                required
                value={reference}
                onChange={(e) => setReference(e.target.value)}
                placeholder="e.g. 0987654321 or ABA-TRX-..."
                className="w-full px-3.5 py-2.5 text-xs font-mono border border-slate-300 rounded-xl"
              />
            </div>

            <div className="pt-2 flex gap-2">
              <button
                type="submit"
                disabled={isSubmitting}
                className="flex-1 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition-all shadow-xs disabled:opacity-50 cursor-pointer"
              >
                {isSubmitting ? 'Submitting...' : 'Confirm & Notify Creator'}
              </button>
              <button
                type="button"
                onClick={() => setIsRecordSlipModalOpen(false)}
                className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold transition-colors cursor-pointer"
              >
                Cancel
              </button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
};
