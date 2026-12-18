import React, { useState, useEffect, useRef } from 'react';
import { Quotation, Business, Client, Language } from '../../types';
import { db } from '../../services/db';
import { translations } from '../../services/i18n';
import { TemplateMinimal } from '../documents/TemplateMinimal';
import { TemplateCreator } from '../documents/TemplateCreator';
import { TemplateProfessional } from '../documents/TemplateProfessional';
import { Modal } from '../common/Modal';
import { ShareDocumentModal } from '../common/ShareDocumentModal';
import {
  exportDocumentAsImage,
  exportDocumentAsPdf,
} from '../../utils/exportDocument';
import {
  CheckCircle2,
  XCircle,
  Printer,
  ShieldCheck,
  ArrowLeft,
  Share2,
  Image as ImageIcon,
  FileDown,
} from 'lucide-react';
import { formatDate } from '../../utils/formatters';

interface PublicQuoteViewProps {
  quotation: Quotation;
  business: Business;
  client: Client;
  onBackToApp?: () => void;
  onAcceptedOrDeclined?: () => void;
}

export const PublicQuoteView: React.FC<PublicQuoteViewProps> = ({
  quotation: initialQuote,
  business,
  client,
  onBackToApp,
  onAcceptedOrDeclined,
}) => {
  const [quote, setQuote] = useState<Quotation>(initialQuote);
  const [lang, setLang] = useState<Language>('en');
  const [isAcceptModalOpen, setIsAcceptModalOpen] = useState(false);
  const [isDeclineModalOpen, setIsDeclineModalOpen] = useState(false);
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [isExporting, setIsExporting] = useState<'image' | 'pdf' | null>(null);
  const [notice, setNotice] = useState<string>('');

  // Form states
  const [acceptName, setAcceptName] = useState(client.contactPerson || client.name || '');
  const [signatureText, setSignatureText] = useState('');
  const [declineReason, setDeclineReason] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const docWrapperRef = useRef<HTMLDivElement>(null);
  const t = translations[lang];

  useEffect(() => {
    setQuote(initialQuote);
  }, [initialQuote]);

  // Automatic viewed status tracking when client opens public URL
  useEffect(() => {
    if (quote.status === 'sent' || quote.status === 'draft') {
      const updated = db.markQuotationAsViewed(quote.id);
      if (updated) {
        setQuote(updated);
        if (onAcceptedOrDeclined) onAcceptedOrDeclined();
      }
    }
  }, [quote.id]);

  const showNotice = (msg: string) => {
    setNotice(msg);
    setTimeout(() => setNotice(''), 3000);
  };

  const getPrintableEl = (): HTMLElement | null =>
    (docWrapperRef.current?.querySelector('.printable-document') as HTMLElement) ||
    docWrapperRef.current;

  const handleSaveImage = async () => {
    const el = getPrintableEl();
    if (!el) return;
    try {
      setIsExporting('image');
      await exportDocumentAsImage(el, quote.quoteNumber);
      showNotice(`${quote.quoteNumber}.png downloaded!`);
    } catch {
      showNotice('Could not export image. Please try Print A4.');
    } finally {
      setIsExporting(null);
    }
  };

  const handleSavePdf = async () => {
    const el = getPrintableEl();
    if (!el) return;
    try {
      setIsExporting('pdf');
      await exportDocumentAsPdf(el, quote.quoteNumber);
      showNotice(`${quote.quoteNumber}.pdf saved as 1-page A4!`);
    } catch {
      showNotice('Could not export PDF. Please try Print A4.');
    } finally {
      setIsExporting(null);
    }
  };

  const handleAccept = (e: React.FormEvent) => {
    e.preventDefault();
    if (!acceptName.trim()) return;

    setIsSubmitting(true);
    const updated = db.clientAcceptQuotation(
      quote.id,
      acceptName.trim(),
      signatureText.trim() || acceptName.trim()
    );

    if (updated) {
      setQuote(updated);
      setIsAcceptModalOpen(false);
      if (onAcceptedOrDeclined) onAcceptedOrDeclined();
    }
    setIsSubmitting(false);
  };

  const handleDecline = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    const updated = db.clientDeclineQuotation(quote.id, declineReason.trim());

    if (updated) {
      setQuote(updated);
      setIsDeclineModalOpen(false);
      if (onAcceptedOrDeclined) onAcceptedOrDeclined();
    }
    setIsSubmitting(false);
  };

  const isAccepted = quote.status === 'accepted';
  const isDeclined = quote.status === 'declined';
  const canRespond = quote.status === 'draft' || quote.status === 'sent' || quote.status === 'viewed';

  return (
    <div className="min-h-screen bg-slate-100 py-8 px-4 sm:px-6 print:bg-white print:p-0">
      <div className="max-w-4xl mx-auto space-y-5 print:max-w-none">
        {/* Top Floating Client Action Banner */}
        <div className="no-print bg-white p-4 sm:p-5 rounded-2xl border border-slate-200 shadow-md space-y-3">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="flex items-center gap-3 w-full md:w-auto">
              {onBackToApp && (
                <button
                  type="button"
                  onClick={onBackToApp}
                  className="p-2 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-xl transition-colors cursor-pointer"
                  title="Return to Studio"
                >
                  <ArrowLeft className="w-5 h-5" />
                </button>
              )}
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
                    Client Review Portal
                  </span>
                  <span className="text-xs text-slate-400">•</span>
                  <span className="text-xs text-slate-500 font-mono">
                    {quote.quoteNumber}
                  </span>
                </div>
                <h2 className="text-base sm:text-lg font-extrabold text-slate-900 leading-tight">
                  Quotation from {business.name}
                </h2>
              </div>
            </div>

            {/* Action Decision Buttons */}
            <div className="flex flex-wrap items-center gap-2 w-full md:w-auto justify-end">
              {/* Language Switch */}
              <div className="flex items-center bg-slate-100 p-1 rounded-xl text-xs">
                <button
                  type="button"
                  onClick={() => setLang('en')}
                  className={`px-2.5 py-1 rounded-lg font-semibold cursor-pointer ${
                    lang === 'en' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                  }`}
                >
                  EN
                </button>
                <button
                  type="button"
                  onClick={() => setLang('km')}
                  className={`px-2.5 py-1 rounded-lg font-semibold cursor-pointer ${
                    lang === 'km' ? 'bg-white text-indigo-700 shadow-xs font-kantumruy' : 'text-slate-600'
                  }`}
                >
                  ខ្មែរ
                </button>
              </div>

              {isAccepted && (
                <div className="flex items-center gap-1.5 px-4 py-2 bg-emerald-100 text-emerald-800 rounded-xl text-xs font-bold">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Quote Accepted</span>
                </div>
              )}

              {isDeclined && (
                <div className="flex items-center gap-1.5 px-4 py-2 bg-rose-100 text-rose-800 rounded-xl text-xs font-bold">
                  <XCircle className="w-4 h-4 text-rose-600" />
                  <span>Quote Declined</span>
                </div>
              )}

              {canRespond && (
                <>
                  <button
                    type="button"
                    onClick={() => setIsDeclineModalOpen(true)}
                    className="px-3.5 py-2 text-xs font-bold text-rose-700 bg-rose-50 hover:bg-rose-100 border border-rose-200 rounded-xl transition-all active:scale-95 cursor-pointer"
                  >
                    {t.declineQuote}
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsAcceptModalOpen(true)}
                    className="px-5 py-2 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl transition-all shadow-md shadow-emerald-200 active:scale-95 flex items-center gap-1.5 cursor-pointer"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>{t.acceptQuote}</span>
                  </button>
                </>
              )}
            </div>
          </div>

          {/* Export & Share Bar */}
          <div className="pt-2.5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
            <span className="text-[11px] text-slate-500 font-medium">
              {notice ? <span className="text-emerald-700 font-bold">{notice}</span> : 'Download 1-page A4 or forward this quotation'}
            </span>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                disabled={isExporting !== null}
                onClick={handleSaveImage}
                className="px-3 py-1.5 text-xs font-bold text-indigo-700 bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 rounded-xl transition-colors flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
              >
                <ImageIcon className="w-3.5 h-3.5" />
                <span>{isExporting === 'image' ? 'Saving...' : 'Save Image'}</span>
              </button>
              <button
                type="button"
                disabled={isExporting !== null}
                onClick={handleSavePdf}
                className="px-3 py-1.5 text-xs font-bold text-white bg-slate-900 hover:bg-slate-800 rounded-xl transition-colors flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
              >
                <FileDown className="w-3.5 h-3.5" />
                <span>{isExporting === 'pdf' ? 'Saving...' : 'Save PDF'}</span>
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="px-3 py-1.5 text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors flex items-center gap-1.5 cursor-pointer"
                title="Print quotation"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print</span>
              </button>
              <button
                type="button"
                onClick={() => setIsShareModalOpen(true)}
                className="px-3 py-1.5 text-xs font-bold text-white bg-sky-600 hover:bg-sky-700 rounded-xl transition-colors flex items-center gap-1.5 cursor-pointer"
              >
                <Share2 className="w-3.5 h-3.5" />
                <span>Share</span>
              </button>
            </div>
          </div>
        </div>

        {/* Accepted Celebration Alert */}
        {isAccepted && (
          <div className="no-print p-4 bg-emerald-50 border border-emerald-200 rounded-2xl flex items-start gap-3 text-emerald-900 shadow-xs">
            <ShieldCheck className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />
            <div>
              <div className="text-sm font-bold">{t.quoteAcceptedTitle}</div>
              <p className="text-xs text-emerald-700 mt-0.5">
                {t.quoteAcceptedDesc} Confirmed by <strong>{quote.acceptedByName || client.name}</strong> on{' '}
                {formatDate(quote.acceptedAt || '')}.
              </p>
            </div>
          </div>
        )}

        {/* Declined Notification Alert */}
        {isDeclined && (
          <div className="no-print p-4 bg-rose-50 border border-rose-200 rounded-2xl flex items-start gap-3 text-rose-900 shadow-xs">
            <XCircle className="w-6 h-6 text-rose-600 shrink-0 mt-0.5" />
            <div>
              <div className="text-sm font-bold">Quotation Declined</div>
              <p className="text-xs text-rose-700 mt-0.5">
                This quotation was marked as declined on {formatDate(quote.declinedAt || '')}.
                {quote.declinedReason && (
                  <span className="block mt-1 italic text-slate-600 font-normal">
                    Reason: &ldquo;{quote.declinedReason}&rdquo;
                  </span>
                )}
              </p>
            </div>
          </div>
        )}

        {/* The Actual Rendered Document */}
        <div ref={docWrapperRef} className="bg-white rounded-3xl overflow-hidden shadow-sm print:shadow-none print:rounded-none">
          {quote.templateStyle === 'minimal' && (
            <TemplateMinimal
              document={quote}
              business={business}
              client={client}
              isInvoice={false}
              lang={lang}
            />
          )}
          {quote.templateStyle === 'creator' && (
            <TemplateCreator
              document={quote}
              business={business}
              client={client}
              isInvoice={false}
              lang={lang}
            />
          )}
          {quote.templateStyle === 'professional' && (
            <TemplateProfessional
              document={quote}
              business={business}
              client={client}
              isInvoice={false}
              lang={lang}
            />
          )}
        </div>
      </div>

      {/* Share Modal */}
      <ShareDocumentModal
        isOpen={isShareModalOpen}
        onClose={() => setIsShareModalOpen(false)}
        document={quote}
        business={business}
        client={client}
        isInvoice={false}
        documentElementRef={docWrapperRef}
        onNotify={(msg) => showNotice(msg)}
      />

      {/* Accept Quote Modal */}
      <Modal
        isOpen={isAcceptModalOpen}
        onClose={() => setIsAcceptModalOpen(false)}
        title={t.acceptQuote}
        subtitle={`Approve quotation ${quote.quoteNumber} from ${business.name}`}
      >
        <form onSubmit={handleAccept} className="space-y-4">
          <div className="p-3 bg-slate-50 rounded-xl text-xs text-slate-600 space-y-1">
            <div className="font-semibold text-slate-800">
              Deliverable Total: {business.defaultCurrency} ${quote.total.toFixed(2)}
            </div>
            <div>Payment terms: {quote.paymentTerms}</div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              {t.fullName} *
            </label>
            <input
              type="text"
              required
              value={acceptName}
              onChange={(e) => setAcceptName(e.target.value)}
              placeholder="e.g. Mengleang Vong"
              className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-hidden"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              {t.clientSignature} (Type your name to digitally sign)
            </label>
            <input
              type="text"
              value={signatureText}
              onChange={(e) => setSignatureText(e.target.value)}
              placeholder="Type your signature here..."
              className="w-full px-3.5 py-2 text-sm font-serif italic border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-hidden bg-slate-50"
            />
            <p className="text-[11px] text-slate-400 mt-1">
              By confirming, you authorize {business.name} to commence the deliverables per the stated terms.
            </p>
          </div>

          <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-100">
            <button
              type="button"
              onClick={() => setIsAcceptModalOpen(false)}
              className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl cursor-pointer"
            >
              {t.cancel}
            </button>
            <button
              type="submit"
              disabled={isSubmitting || !acceptName.trim()}
              className="px-5 py-2 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl shadow-sm transition-all cursor-pointer"
            >
              {t.confirmAcceptance}
            </button>
          </div>
        </form>
      </Modal>

      {/* Decline Quote Modal */}
      <Modal
        isOpen={isDeclineModalOpen}
        onClose={() => setIsDeclineModalOpen(false)}
        title={t.declineQuote}
        subtitle="Provide feedback to the creator"
      >
        <form onSubmit={handleDecline} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              {t.reasonForDecline}
            </label>
            <textarea
              rows={3}
              value={declineReason}
              onChange={(e) => setDeclineReason(e.target.value)}
              placeholder="e.g. Budget constraints, project postponed, or scope needs adjustments..."
              className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-hidden"
            />
          </div>

          <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-100">
            <button
              type="button"
              onClick={() => setIsDeclineModalOpen(false)}
              className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl cursor-pointer"
            >
              {t.cancel}
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-5 py-2 text-xs font-bold text-white bg-rose-600 hover:bg-rose-700 rounded-xl shadow-sm transition-all cursor-pointer"
            >
              {t.confirmDecline}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
