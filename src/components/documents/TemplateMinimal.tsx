import React from 'react';
import { Quotation, Invoice, Business, Client, Language } from '../../types';
import { formatCurrency, formatDate } from '../../utils/formatters';
import { KhqrBadge } from '../common/KhqrBadge';
import { StatusBadge } from '../common/Badge';

interface TemplateProps {
  document: Quotation | Invoice;
  business: Business;
  client: Client;
  isInvoice: boolean;
  lang: Language;
}

export const TemplateMinimal: React.FC<TemplateProps> = ({
  document,
  business,
  client,
  isInvoice,
  lang,
}) => {
  const isKhmer = lang === 'km';
  const invoice = isInvoice ? (document as Invoice) : undefined;
  const quotation = !isInvoice ? (document as Quotation) : undefined;

  return (
    <div className="printable-document bg-white p-6 sm:p-8 text-slate-800 font-sans max-w-4xl mx-auto shadow-sm border border-slate-100 rounded-2xl">
      {/* Top Bar: Title, Number & Business Header */}
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-5 border-b border-slate-200">
        <div className="flex items-start gap-3">
          {business.logoUrl && (
            <img
              src={business.logoUrl}
              alt={business.name}
              className="w-11 h-11 rounded-xl object-cover border border-slate-200 shrink-0"
            />
          )}
          <div>
            <div className="flex items-center gap-2.5">
              <h1 className="text-2xl font-light tracking-tight text-slate-900 uppercase">
                {isInvoice
                  ? isKhmer
                    ? 'វិក្កយបត្រ'
                    : 'INVOICE'
                  : isKhmer
                  ? 'សម្រង់តម្លៃ'
                  : 'QUOTATION'}
              </h1>
              <StatusBadge status={document.status} lang={lang} size="sm" />
            </div>
            <p className="font-mono text-xs text-slate-500 mt-0.5 font-semibold">
              {isInvoice ? invoice!.invoiceNumber : quotation!.quoteNumber}
            </p>
          </div>
        </div>

        {/* Business Info */}
        <div className="sm:text-right space-y-0.5 text-[11px]">
          <div className="font-bold text-slate-900 text-sm">{business.name || 'My Business'}</div>
          {business.ownerName && <div className="text-slate-600">{business.ownerName}</div>}
          {(business.email || business.phone) && (
            <div className="text-slate-500">
              {[business.email, business.phone].filter(Boolean).join(' • ')}
            </div>
          )}
          {business.website && (
            <div className="text-indigo-600 font-medium">{business.website}</div>
          )}
          {(business.address || business.province) && (
            <div className="text-slate-400">
              {[business.address, business.province].filter(Boolean).join(', ')}
            </div>
          )}
        </div>
      </div>

      {/* Meta Grid: Bill To & Dates */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 py-4 border-b border-slate-100 text-xs">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
            {isKhmer ? 'ចេញជូនអតិថិជន (Client)' : 'Billed To'}
          </span>
          <div className="font-bold text-slate-900 text-sm">{client.name}</div>
          {client.company && (
            <div className="font-medium text-slate-700">{client.company}</div>
          )}
          {client.contactPerson && (
            <div className="text-slate-600 text-[11px]">Attn: {client.contactPerson}</div>
          )}
          <div className="text-slate-500 text-[11px] mt-0.5">
            {client.email} {client.phone ? `• ${client.phone}` : ''}
          </div>
          {client.address && <div className="text-slate-500 text-[11px]">{client.address}</div>}
        </div>

        <div className="sm:text-right space-y-1.5">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
              {isKhmer ? 'កាលបរិច្ឆេទចេញ' : 'Issue Date'}
            </span>
            <span className="font-semibold text-slate-800 text-xs">
              {formatDate(document.issueDate)}
            </span>
          </div>
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
              {isInvoice
                ? isKhmer
                  ? 'កាលបរិច្ឆេទផុតកំណត់'
                  : 'Due Date'
                : isKhmer
                ? 'មានសុពលភាពរហូតដល់'
                : 'Valid Until'}
            </span>
            <span className="font-semibold text-slate-800 text-xs">
              {formatDate(isInvoice ? invoice!.dueDate : quotation!.validUntil)}
            </span>
          </div>
        </div>
      </div>

      {/* Items Table */}
      <div className="py-4">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-200 text-[10px] uppercase tracking-wider text-slate-400">
              <th className="pb-2 font-semibold">{isKhmer ? 'ការងារ / សេវាកម្ម' : 'Description'}</th>
              <th className="pb-2 font-semibold text-center w-14">{isKhmer ? 'ចំនួន' : 'Qty'}</th>
              <th className="pb-2 font-semibold text-right w-24">{isKhmer ? 'តម្លៃឯកតា' : 'Unit Price'}</th>
              <th className="pb-2 font-semibold text-right w-24">{isKhmer ? 'សរុប' : 'Amount'}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-xs">
            {document.items.map((item) => (
              <tr key={item.id}>
                <td className="py-2.5 pr-3">
                  <div className="font-semibold text-slate-900 text-xs">{item.name}</div>
                  {item.description && (
                    <div className="text-slate-500 mt-0.5 leading-snug text-[11px]">
                      {item.description}
                    </div>
                  )}
                </td>
                <td className="py-2.5 text-center font-mono text-slate-600">{item.quantity}</td>
                <td className="py-2.5 text-right font-mono text-slate-600">
                  {formatCurrency(item.unitPrice, document.currency, 'USD', document.khrExchangeRate)}
                </td>
                <td className="py-2.5 text-right font-mono font-semibold text-slate-900">
                  {formatCurrency(item.amount, document.currency, 'USD', document.khrExchangeRate)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Totals & Terms Section */}
      <div className="pt-3 border-t border-slate-200 flex flex-col sm:flex-row justify-between gap-6">
        <div className="max-w-md space-y-2.5">
          {document.paymentTerms && (
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-0.5">
                {isKhmer ? 'លក្ខខណ្ឌទូទាត់' : 'Payment Terms'}
              </span>
              <p className="text-[11px] text-slate-600 leading-snug bg-slate-50 p-2.5 rounded-lg border border-slate-150">
                {document.paymentTerms}
              </p>
            </div>
          )}

          {document.notes && (
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-0.5">
                {isKhmer ? 'កំណត់សម្គាល់' : 'Notes'}
              </span>
              <p className="text-[11px] text-slate-500 leading-snug">{document.notes}</p>
            </div>
          )}
        </div>

        {/* Calculation Table */}
        <div className="w-full sm:w-68 space-y-1.5 text-xs shrink-0">
          <div className="flex justify-between py-0.5 text-slate-600">
            <span>{isKhmer ? 'សរុបរង' : 'Subtotal'}</span>
            <span className="font-mono">
              {formatCurrency(document.subtotal, document.currency, 'USD', document.khrExchangeRate)}
            </span>
          </div>

          {document.discount > 0 && (
            <div className="flex justify-between py-0.5 text-emerald-600">
              <span>{isKhmer ? 'បញ្ចុះតម្លៃ' : 'Discount'}</span>
              <span className="font-mono">
                - {formatCurrency(document.discount, document.currency, 'USD', document.khrExchangeRate)}
              </span>
            </div>
          )}

          {document.tax > 0 && (
            <div className="flex justify-between py-0.5 text-slate-600">
              <span>{isKhmer ? 'ពន្ធ (VAT)' : 'Tax'} ({document.taxPercentage}%)</span>
              <span className="font-mono">
                + {formatCurrency(document.tax, document.currency, 'USD', document.khrExchangeRate)}
              </span>
            </div>
          )}

          <div className="flex justify-between py-1.5 border-t-2 border-slate-900 text-sm font-bold text-slate-900">
            <span>{isKhmer ? 'តម្លៃសរុប' : 'Total'}</span>
            <span className="font-mono text-right">
              {formatCurrency(document.total, document.currency, business.currencyDisplayMode, document.khrExchangeRate)}
            </span>
          </div>

          {isInvoice && invoice && (
            <>
              <div className="flex justify-between py-0.5 text-slate-600 border-t border-slate-150">
                <span>{isKhmer ? 'ប្រាក់បានបង់' : 'Paid Amount'}</span>
                <span className="font-mono text-emerald-600">
                  {formatCurrency(invoice.paidAmount, document.currency, 'USD', document.khrExchangeRate)}
                </span>
              </div>
              <div className="flex justify-between py-1 border-t border-slate-200 text-xs font-bold text-red-600">
                <span>{isKhmer ? 'ប្រាក់នៅសល់' : 'Balance Due'}</span>
                <span className="font-mono text-right">
                  {formatCurrency(invoice.outstandingBalance, document.currency, business.currencyDisplayMode, document.khrExchangeRate)}
                </span>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Payment Information & KHQR */}
      <div className="mt-5 pt-4 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-6 items-start">
        <div className="space-y-2">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
            {isKhmer ? 'ព័ត៌មានទូទាត់ប្រាក់' : 'Payment Information'}
          </span>
          <div className="text-[11px] space-y-0.5 text-slate-700">
            <div className="font-semibold text-slate-900">{business.paymentDetails.bankName}</div>
            <div>
              <span className="text-slate-500">{isKhmer ? 'ឈ្មោះគណនី: ' : 'Account Name: '}</span>
              <span className="font-mono font-medium">{business.paymentDetails.accountName}</span>
            </div>
            <div>
              <span className="text-slate-500">{isKhmer ? 'លេខគណនី: ' : 'Account No: '}</span>
              <span className="font-mono font-bold text-slate-900">
                {business.paymentDetails.accountNumber}
              </span>
            </div>
            {business.paymentDetails.bakongAccountId && (
              <div>
                <span className="text-slate-500">Bakong ID: </span>
                <span className="font-mono text-slate-700">
                  {business.paymentDetails.bakongAccountId}
                </span>
              </div>
            )}
            {business.paymentDetails.additionalInstructions && (
              <p className="text-[10px] text-slate-500 pt-0.5">
                {business.paymentDetails.additionalInstructions}
              </p>
            )}
          </div>

          {quotation?.acceptedAt && (
            <div className="mt-2 p-2.5 bg-emerald-50 border border-emerald-200 rounded-lg text-[11px] text-emerald-800">
              <div className="font-bold">
                ✓ {isKhmer ? 'បានយល់ព្រមដោយអតិថិជន' : 'Accepted by Client'}
              </div>
              <div className="text-[10px] text-emerald-700">
                {quotation.acceptedByName || client.name} • {formatDate(quotation.acceptedAt)}
              </div>
              {quotation.acceptanceSignature && (
                <div className="italic text-xs font-serif mt-0.5 text-emerald-900">
                  &ldquo;{quotation.acceptanceSignature}&rdquo;
                </div>
              )}
            </div>
          )}
        </div>

        {/* QR Code */}
        <div className="flex justify-start sm:justify-end">
          <KhqrBadge
            bankName={business.paymentDetails.bankName}
            accountName={business.paymentDetails.accountName}
            accountNumber={business.paymentDetails.accountNumber}
            bakongAccountId={business.paymentDetails.bakongAccountId}
            customQrUrl={business.paymentDetails.khqrCodeUrl}
            amount={isInvoice && invoice ? invoice.outstandingBalance : document.total}
            currency={document.currency}
            khrRate={document.khrExchangeRate}
            compact
          />
        </div>
      </div>

      {/* Footer & Signature */}
      <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400">
        <div>
          {isKhmer ? 'សូមអរគុណសម្រាប់ការគាំទ្រអាជីវកម្មរបស់យើង។' : 'Thank you for your business.'}
        </div>
        <div className="text-right">
          <span className="font-serif italic text-slate-700 text-xs mr-2">{business.ownerName}</span>
          <span className="text-[10px] uppercase tracking-wider text-slate-400">Authorized Signature</span>
        </div>
      </div>
    </div>
  );
};
