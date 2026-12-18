import React, { useState } from 'react';
import { Modal } from './Modal';
import { Quotation, Invoice, Business, Client, Language } from '../../types';
import { pickLang } from '../../services/i18n';
import {
  getPublicDocumentUrl,
  buildTelegramShareUrl,
  buildMessengerShareUrl,
  generateDocumentImageFile,
  generateDocumentPdfFile,
  canNativeShareFile,
} from '../../utils/exportDocument';
import {
  Check,
  Copy,
  MessageCircle,
  Send,
  Mail,
  ExternalLink,
  Image as ImageIcon,
  FileDown,
  Share2,
} from 'lucide-react';

interface ShareDocumentModalProps {
  isOpen: boolean;
  onClose: () => void;
  document: Quotation | Invoice;
  business: Business;
  client?: Client;
  isInvoice: boolean;
  documentElementRef?: React.RefObject<HTMLDivElement | null>;
  onOpenPortal?: (publicShareId: string) => void;
  onMarkedAsSent?: () => void;
  onNotify?: (message: string, type?: 'success' | 'error' | 'info') => void;
  title?: string;
  lang?: Language;
}

export const ShareDocumentModal: React.FC<ShareDocumentModalProps> = ({
  isOpen,
  onClose,
  document: doc,
  business,
  client,
  isInvoice,
  documentElementRef,
  onOpenPortal,
  onMarkedAsSent,
  onNotify,
  title,
  lang = 'en',
}) => {
  const tx = (en: string, km: string) => pickLang(lang, en, km);
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedMessage, setCopiedMessage] = useState(false);
  const [isExporting, setIsExporting] = useState<'image' | 'pdf' | null>(null);

  const docNumber = isInvoice
    ? (doc as Invoice).invoiceNumber
    : (doc as Quotation).quoteNumber;
  const docLabel = isInvoice ? tx('Invoice', 'វិក្កយបត្រ') : tx('Quotation', 'សម្រង់តម្លៃ');
  const publicUrl = getPublicDocumentUrl(doc.publicShareId, isInvoice);
  const clientName = client?.contactPerson || client?.name || tx('Client', 'អតិថិជន');

  const shareSummary = isInvoice
    ? tx(
        `Hello ${clientName},\n\nHere is your invoice ${docNumber} totaling $${doc.total.toFixed(
          2
        )}${
          (doc as Invoice).outstandingBalance > 0
            ? ` (Balance Due: $${(doc as Invoice).outstandingBalance.toFixed(2)})`
            : ' (Paid)'
        } from ${business.name}.\n\nView & pay online:\n${publicUrl}\n\nThank you!`,
        `សួស្តី ${clientName},\n\nនេះគឺជាវិក្កយបត្រ ${docNumber} ដែលមានទឹកប្រាក់សរុប $${doc.total.toFixed(
          2
        )}${
          (doc as Invoice).outstandingBalance > 0
            ? ` (នៅជំពាក់៖ $${(doc as Invoice).outstandingBalance.toFixed(2)})`
            : ' (បានបង់រួច)'
        } ពី ${business.name}។\n\nមើល និងទូទាត់តាមអ៊ីនធឺណិត៖\n${publicUrl}\n\nសូមអរគុណ!`
      )
    : tx(
        `Hello ${clientName},\n\nHere is your quotation ${docNumber} totaling $${doc.total.toFixed(
          2
        )} from ${business.name}.\n\nYou can review, download, and accept or decline it online:\n${publicUrl}\n\nThank you!`,
        `សួស្តី ${clientName},\n\nនេះគឺជាសម្រង់តម្លៃ ${docNumber} ដែលមានទឹកប្រាក់សរុប $${doc.total.toFixed(
          2
        )} ពី ${business.name}។\n\nអ្នកអាចពិនិត្យ ទាញយក និងយល់ព្រម ឬបដិសេធតាមអ៊ីនធឺណិត៖\n${publicUrl}\n\nសូមអរគុណ!`
      );

  const shortShareText = `${docLabel} ${docNumber} - ${business.name} ($${doc.total.toFixed(2)})`;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(publicUrl).then(() => {
      setCopiedLink(true);
      onNotify?.(tx('Public link copied to clipboard!', 'បានចម្លងតំណសាធារណៈ!'), 'success');
      setTimeout(() => setCopiedLink(false), 2200);
    });
  };

  const handleCopyMessage = () => {
    navigator.clipboard.writeText(shareSummary).then(() => {
      setCopiedMessage(true);
      onNotify?.(tx('Message & link copied to clipboard!', 'បានចម្លងសារ និងតំណ!'), 'success');
      setTimeout(() => setCopiedMessage(false), 2200);
    });
  };

  const handleMessengerClick = () => {
    navigator.clipboard.writeText(shareSummary).catch(() => {});
    onMarkedAsSent?.();
    onNotify?.(
      tx(
        'Link & summary copied — paste directly into your Messenger chat!',
        'បានចម្លងតំណ និងសារ — សូមបិទភ្ជាប់ផ្ទាល់ក្នុង Messenger!'
      ),
      'info'
    );
  };

  const handleNativeFileShare = async (type: 'image' | 'pdf') => {
    const targetEl =
      documentElementRef?.current?.querySelector('.printable-document') ||
      documentElementRef?.current;

    if (!targetEl) {
      onNotify?.(
        tx('Open document preview first to attach a file.', 'សូមបើកការមើលឯកសារជាមុនសិន ដើម្បីភ្ជាប់ឯកសារ។'),
        'info'
      );
      return;
    }

    try {
      setIsExporting(type);
      const file =
        type === 'image'
          ? await generateDocumentImageFile(targetEl as HTMLElement, docNumber)
          : await generateDocumentPdfFile(targetEl as HTMLElement, docNumber);

      if (canNativeShareFile(file)) {
        await navigator.share({
          title: `${docLabel} ${docNumber}`,
          text: shareSummary,
          files: [file],
        });
        onMarkedAsSent?.();
      } else {
        const url = URL.createObjectURL(file);
        const a = window.document.createElement('a');
        a.href = url;
        a.download = file.name;
        window.document.body.appendChild(a);
        a.click();
        window.document.body.removeChild(a);
        setTimeout(() => URL.revokeObjectURL(url), 5000);
        await navigator.clipboard.writeText(shareSummary).catch(() => {});
        onNotify?.(
          tx(
            `${file.name} downloaded & message copied — attach it directly in Telegram or Messenger!`,
            `បានទាញយក ${file.name} និងចម្លងសារ — សូមភ្ជាប់វាក្នុង Telegram ឬ Messenger!`
          ),
          'success'
        );
      }
    } catch (err: any) {
      if (err?.name !== 'AbortError') {
        onNotify?.(
          tx('Unable to export file for sharing. Please try again.', 'មិនអាចនាំចេញឯកសារសម្រាប់ចែករំលែកបានទេ។ សូមព្យាយាមម្តងទៀត។'),
          'error'
        );
      }
    } finally {
      setIsExporting(null);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={title || tx(`Share ${docLabel}`, `ចែករំលែក${docLabel}`)}
      subtitle={`${docNumber} • ${client?.name || tx('Client Partner', 'ដៃគូអតិថិជន')} • $${doc.total.toFixed(2)}`}
      maxWidth="lg"
    >
      <div className="space-y-4">
        {/* Public URL copy bar */}
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">
            {tx('Public Client Link', 'តំណសាធារណៈសម្រាប់អតិថិជន')} ({isInvoice ? '/inv/[token]' : '/q/[token]'})
          </label>
          <div className="flex items-center gap-2">
            <input
              type="text"
              readOnly
              value={publicUrl}
              className="w-full px-3 py-2 text-xs font-mono bg-slate-50 border border-slate-300 rounded-xl text-slate-700"
            />
            <button
              type="button"
              onClick={handleCopyLink}
              className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl shrink-0 flex items-center gap-1.5 transition-all cursor-pointer"
            >
              {copiedLink ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>{tx('Copied!', 'បានចម្លង!')}</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  <span>{tx('Copy', 'ចម្លង')}</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Pre-written message */}
        <div>
          <div className="flex items-center justify-between mb-1">
            <label className="text-xs font-bold text-slate-700">
              {tx('Client Message Preview', 'មើលសារសម្រាប់អតិថិជនជាមុន')}
            </label>
            <button
              type="button"
              onClick={handleCopyMessage}
              className="text-xs text-indigo-600 hover:text-indigo-800 font-semibold flex items-center gap-1 cursor-pointer"
            >
              {copiedMessage ? (
                <Check className="w-3.5 h-3.5 text-emerald-600" />
              ) : (
                <Copy className="w-3.5 h-3.5" />
              )}
              <span>{copiedMessage ? tx('Copied!', 'បានចម្លង!') : tx('Copy Message', 'ចម្លងសារ')}</span>
            </button>
          </div>
          <textarea
            readOnly
            rows={4}
            value={shareSummary}
            className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-300 rounded-xl font-mono text-slate-700"
          />
        </div>

        {/* Direct Share to Telegram & Messenger & Email */}
        <div className="pt-2 border-t border-slate-100">
          <span className="block text-xs font-bold text-slate-700 mb-2">
            {tx('Direct Share Channels', 'បណ្តាញចែករំលែកផ្ទាល់')}
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            <a
              href={buildTelegramShareUrl(publicUrl, shortShareText)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => onMarkedAsSent?.()}
              className="px-3 py-2.5 bg-sky-500 hover:bg-sky-600 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-colors shadow-xs"
            >
              <Send className="w-4 h-4" />
              <span>Telegram</span>
            </a>

            <a
              href={buildMessengerShareUrl(publicUrl)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleMessengerClick}
              className="px-3 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-colors shadow-xs"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Messenger</span>
            </a>

            <a
              href={`mailto:${client?.email || ''}?subject=${encodeURIComponent(
                `${docLabel} ${docNumber} - ${business.name}`
              )}&body=${encodeURIComponent(shareSummary)}`}
              onClick={() => onMarkedAsSent?.()}
              className="px-3 py-2.5 bg-slate-100 text-slate-800 hover:bg-slate-200 border border-slate-200 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-colors"
            >
              <Mail className="w-4 h-4" />
              <span>{tx('Email', 'អ៊ីមែល')}</span>
            </a>
          </div>
          <p className="text-[11px] text-slate-400 mt-1.5">
            {tx(
              'Messenger automatically copies the formatted link & summary to your clipboard so you can paste straight into any conversation.',
              'Messenger នឹងចម្លងតំណ និងសារដោយស្វ័យប្រវត្តិ ដើម្បីឱ្យអ្នកអាចបិទភ្ជាប់ផ្ទាល់ទៅក្នុងការសន្ទនាណាមួយ។'
            )}
          </p>
        </div>

        {/* Share 1-Page A4 Image or PDF file directly */}
        {documentElementRef && (
          <div className="pt-2 border-t border-slate-100">
            <span className="block text-xs font-bold text-slate-700 mb-2 flex items-center gap-1.5">
              <Share2 className="w-3.5 h-3.5 text-indigo-600" />
              <span>{tx('Send 1-Page A4 File (Image or PDF)', 'ផ្ញើឯកសារ ១ទំព័រ A4 (រូបភាព ឬ PDF)')}</span>
            </span>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                disabled={isExporting !== null}
                onClick={() => handleNativeFileShare('image')}
                className="px-3 py-2 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer disabled:opacity-50"
              >
                <ImageIcon className="w-4 h-4" />
                <span>
                  {isExporting === 'image'
                    ? tx('Preparing PNG...', 'កំពុងរៀបចំ PNG...')
                    : tx('Share A4 Image', 'ចែករំលែករូបភាព A4')}
                </span>
              </button>
              <button
                type="button"
                disabled={isExporting !== null}
                onClick={() => handleNativeFileShare('pdf')}
                className="px-3 py-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer disabled:opacity-50"
              >
                <FileDown className="w-4 h-4" />
                <span>
                  {isExporting === 'pdf'
                    ? tx('Preparing PDF...', 'កំពុងរៀបចំ PDF...')
                    : tx('Share 1-Page PDF', 'ចែករំលែក PDF ១ទំព័រ')}
                </span>
              </button>
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="flex items-center justify-between pt-3 border-t border-slate-100">
          {onOpenPortal ? (
            <button
              type="button"
              onClick={() => {
                onOpenPortal(doc.publicShareId);
                onClose();
              }}
              className="text-xs font-bold text-indigo-600 hover:text-indigo-800 flex items-center gap-1 cursor-pointer"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>{tx(`Open Public ${docLabel} Portal`, `បើកទំព័រ${docLabel}សាធារណៈ`)}</span>
            </button>
          ) : (
            <span />
          )}
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-xl cursor-pointer"
          >
            {tx('Close', 'បិទ')}
          </button>
        </div>
      </div>
    </Modal>
  );
};
