import React, { useState } from 'react';
import { Modal } from './Modal';
import { Quotation, Invoice, Business, Client } from '../../types';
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
}) => {
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedMessage, setCopiedMessage] = useState(false);
  const [isExporting, setIsExporting] = useState<'image' | 'pdf' | null>(null);

  const docNumber = isInvoice
    ? (doc as Invoice).invoiceNumber
    : (doc as Quotation).quoteNumber;
  const docLabel = isInvoice ? 'Invoice' : 'Quotation';
  const publicUrl = getPublicDocumentUrl(doc.publicShareId, isInvoice);
  const clientName = client?.contactPerson || client?.name || 'Client';

  const shareSummary = isInvoice
    ? `Hello ${clientName},\n\nHere is your invoice ${docNumber} totaling $${doc.total.toFixed(
        2
      )}${
        (doc as Invoice).outstandingBalance > 0
          ? ` (Balance Due: $${(doc as Invoice).outstandingBalance.toFixed(2)})`
          : ' (Paid)'
      } from ${business.name}.\n\nView & pay online via ABA KHQR:\n${publicUrl}\n\nThank you!`
    : `Hello ${clientName},\n\nHere is your quotation ${docNumber} totaling $${doc.total.toFixed(
        2
      )} from ${business.name}.\n\nYou can review, download, and accept or decline it online:\n${publicUrl}\n\nThank you!`;

  const shortShareText = `${docLabel} ${docNumber} from ${business.name} — $${doc.total.toFixed(2)}`;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(publicUrl).then(() => {
      setCopiedLink(true);
      onNotify?.('Public link copied to clipboard!', 'success');
      setTimeout(() => setCopiedLink(false), 2200);
    });
  };

  const handleCopyMessage = () => {
    navigator.clipboard.writeText(shareSummary).then(() => {
      setCopiedMessage(true);
      onNotify?.('Message & link copied to clipboard!', 'success');
      setTimeout(() => setCopiedMessage(false), 2200);
    });
  };

  const handleMessengerClick = () => {
    // Copy full message + link automatically so user can immediately paste in Messenger chat
    navigator.clipboard.writeText(shareSummary).catch(() => {});
    onMarkedAsSent?.();
    onNotify?.(
      'Link & summary copied — paste directly into your Messenger chat!',
      'info'
    );
  };

  const handleNativeFileShare = async (type: 'image' | 'pdf') => {
    const targetEl =
      documentElementRef?.current?.querySelector('.printable-document') ||
      documentElementRef?.current;

    if (!targetEl) {
      onNotify?.('Open document preview first to attach a file.', 'info');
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
        // Fallback: download the file + copy share text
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
          `${file.name} downloaded & message copied — attach it directly in Telegram or Messenger!`,
          'success'
        );
      }
    } catch (err: any) {
      if (err?.name !== 'AbortError') {
        onNotify?.('Unable to export file for sharing. Please try again.', 'error');
      }
    } finally {
      setIsExporting(null);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={title || `Share ${docLabel}`}
      subtitle={`${docNumber} • ${client?.name || 'Client Partner'} • $${doc.total.toFixed(2)}`}
      maxWidth="lg"
    >
      <div className="space-y-4">
        {/* Public URL copy bar */}
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">
            Public Client Link ({isInvoice ? '/inv/[token]' : '/q/[token]'})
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
                  <span>Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Pre-written message */}
        <div>
          <div className="flex items-center justify-between mb-1">
            <label className="text-xs font-bold text-slate-700">
              Client Message Preview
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
              <span>{copiedMessage ? 'Copied!' : 'Copy Message'}</span>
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
            Direct Share Channels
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
                `${docLabel} ${docNumber} from ${business.name}`
              )}&body=${encodeURIComponent(shareSummary)}`}
              onClick={() => onMarkedAsSent?.()}
              className="px-3 py-2.5 bg-slate-100 text-slate-800 hover:bg-slate-200 border border-slate-200 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-colors"
            >
              <Mail className="w-4 h-4" />
              <span>Email</span>
            </a>
          </div>
          <p className="text-[11px] text-slate-400 mt-1.5">
            Messenger automatically copies the formatted link &amp; summary to your clipboard so you can paste straight into any conversation.
          </p>
        </div>

        {/* Share 1-Page A4 Image or PDF file directly */}
        {documentElementRef && (
          <div className="pt-2 border-t border-slate-100">
            <span className="block text-xs font-bold text-slate-700 mb-2 flex items-center gap-1.5">
              <Share2 className="w-3.5 h-3.5 text-indigo-600" />
              <span>Send 1-Page A4 File (Image or PDF)</span>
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
                  {isExporting === 'image' ? 'Preparing PNG...' : 'Share A4 Image'}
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
                  {isExporting === 'pdf' ? 'Preparing PDF...' : 'Share 1-Page PDF'}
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
              <span>Open Public {docLabel} Portal</span>
            </button>
          ) : (
            <span />
          )}
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-xl cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </Modal>
  );
};
