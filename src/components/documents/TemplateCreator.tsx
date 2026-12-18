import React from 'react';
import { Quotation, Invoice, Business, Client, Language } from '../../types';
import { formatCurrency, formatDate } from '../../utils/formatters';
import { StatusBadge } from '../common/Badge';
import { Youtube, Facebook, Send, Globe, CheckCircle2 } from 'lucide-react';

interface TemplateProps {
  document: Quotation | Invoice;
  business: Business;
  client: Client;
  isInvoice: boolean;
  lang: Language;
}

export const TemplateCreator: React.FC<TemplateProps> = ({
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
    <div className="printable-document bg-white p-6 sm:p-8 text-slate-800 font-sans max-w-4xl mx-auto shadow-md border border-slate-100 rounded-3xl overflow-hidden">
      {/* Creator Modern Header Banner */}
      <div className="relative rounded-2xl bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 p-5 text-white mb-5 overflow-hidden shadow-sm">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 relative z-10">
          <div className="flex items-center gap-3.5">
            {business.logoUrl ? (
              <img
                src={business.logoUrl}
                alt={business.name}
                className="w-12 h-12 rounded-xl object-cover border-2 border-white/20 shadow-md"
              />
            ) : (
              <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center font-black text-xl text-white shadow-md border-2 border-white/20">
                {(business.name || 'Q').trim().charAt(0).toUpperCase()}
              </div>
            )}
            <div>
              <span className="text-[10px] uppercase font-bold tracking-widest text-indigo-300">
                {isInvoice
                  ? isKhmer
                    ? 'វិក្កយបត្រផ្លូវការ'
                    : 'INVOICE'
                  : isKhmer
                  ? 'សម្រង់តម្លៃផ្លូវការ'
                  : 'QUOTATION'}
              </span>
              <h1 className="text-lg sm:text-xl font-black tracking-tight text-white">
                {business.name || 'My Business'}
              </h1>
              {(business.ownerName || business.address) && (
                <p className="text-[11px] text-slate-300 font-medium">
                  {[business.ownerName, business.address].filter(Boolean).join(' • ')}
                </p>
              )}
            </div>
          </div>

          <div className="sm:text-right">
            <div className="inline-block">
              <StatusBadge status={document.status} lang={lang} size="sm" />
            </div>
            <div className="font-mono text-sm font-bold text-white mt-1">
              {isInvoice ? invoice!.invoiceNumber : quotation!.quoteNumber}
            </div>
            <div className="text-[11px] text-slate-300">
              {isKhmer ? 'ចេញថ្ងៃទី: ' : 'Issue Date: '}
              <span className="font-semibold text-white">
                {formatDate(document.issueDate)}
              </span>
            </div>
          </div>
        </div>

        {/* Social & Website channels bar */}
        {(business.socialLinks || business.website) && (
          <div className="mt-3 pt-2.5 border-t border-white/10 flex flex-wrap gap-3 text-[11px] text-indigo-200">
            {business.website && (
              <span className="flex items-center gap-1 text-white font-semibold">
                <Globe className="w-3 h-3 text-indigo-300" />
                {business.website.replace(/^https?:\/\//, '')}
              </span>
            )}
            {business.socialLinks?.youtube && (
              <span className="flex items-center gap-1">
                <Youtube className="w-3 h-3 text-red-400" />
                {business.socialLinks.youtube.replace(/^https?:\/\/(www\.)?/, '')}
              </span>
            )}
            {business.socialLinks?.tiktok && (
              <span className="flex items-center gap-1 font-semibold text-white">
                <span>♪</span> {business.socialLinks.tiktok.replace(/^https?:\/\/(www\.)?/, '')}
              </span>
            )}
            {business.socialLinks?.facebook && (
              <span className="flex items-center gap-1">
                <Facebook className="w-3 h-3 text-blue-400" />
                {business.socialLinks.facebook.replace(/^https?:\/\/(www\.)?/, '')}
              </span>
            )}
            {business.socialLinks?.telegram && (
              <span className="flex items-center gap-1">
                <Send className="w-3 h-3 text-sky-400" />
                {business.socialLinks.telegram.replace(/^https?:\/\//, '')}
              </span>
            )}
          </div>
        )}
      </div>

      {/* Bill To & Details Card Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
          <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">
            {isKhmer ? 'អតិថិជន / ម៉ាកយីហោ (Client)' : 'Client / Brand Details'}
          </div>
          <div className="text-sm font-bold text-slate-900">{client.name}</div>
          {client.company && (
            <div className="text-xs font-semibold text-indigo-700">{client.company}</div>
          )}
          {client.contactPerson && (
            <div className="text-[11px] text-slate-600 mt-0.5">
              {isKhmer ? 'អ្នកតំណាង: ' : 'Attn: '}
              {client.contactPerson}
            </div>
          )}
          <div className="text-[11px] text-slate-500 mt-0.5 font-mono">
            {client.email} {client.phone ? `• ${client.phone}` : ''}
          </div>
          {client.address && (
            <div className="text-[11px] text-slate-400 mt-0.5">{client.address}</div>
          )}
        </div>

        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 flex flex-col justify-between">
          <div>
            <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">
              {isKhmer ? 'កាលបរិច្ឆេទ & សុពលភាព' : 'Timeline & Validity'}
            </div>
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div>
                <span className="text-slate-500 block text-[11px]">{isKhmer ? 'ថ្ងៃចេញ' : 'Issue Date'}</span>
                <span className="font-bold text-slate-800">{formatDate(document.issueDate)}</span>
              </div>
              <div>
                <span className="text-slate-500 block text-[11px]">
                  {isInvoice
                    ? isKhmer
                      ? 'ថ្ងៃផុតកំណត់'
                      : 'Due Date'
                    : isKhmer
                    ? 'សុពលភាពដល់'
                    : 'Valid Until'}
                </span>
                <span className="font-bold text-indigo-900">
                  {formatDate(isInvoice ? invoice!.dueDate : quotation!.validUntil)}
                </span>
              </div>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-slate-200/60 text-[11px] text-slate-500">
            <span>{business.email}</span> • <span>{business.phone}</span>
          </div>
        </div>
      </div>

      {/* Items Section */}
      <div className="mb-5 overflow-hidden rounded-2xl border border-slate-200">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-900 text-white text-[10px] uppercase tracking-wider">
              <th className="py-2.5 px-3.5 font-semibold">{isKhmer ? 'សេវាកម្ម / Deliverable' : 'Service & Scope'}</th>
              <th className="py-2.5 px-2.5 font-semibold text-center w-14">{isKhmer ? 'ចំនួន' : 'Qty'}</th>
              <th className="py-2.5 px-3.5 font-semibold text-right w-24">{isKhmer ? 'តម្លៃឯកតា' : 'Unit Price'}</th>
              <th className="py-2.5 px-3.5 font-semibold text-right w-28">{isKhmer ? 'តម្លៃសរុប' : 'Total'}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-xs">
            {document.items.map((item, idx) => (
              <tr key={item.id} className={idx % 2 === 1 ? 'bg-slate-50/50' : 'bg-white'}>
                <td className="py-2.5 px-3.5">
                  <div className="font-bold text-slate-900 text-xs">{item.name}</div>
                  {item.description && (
                    <div className="text-slate-500 mt-0.5 text-[11px] leading-snug">
                      {item.description}
                    </div>
                  )}
                </td>
                <td className="py-2.5 px-2.5 text-center font-mono font-medium text-slate-700">
                  {item.quantity}
                </td>
                <td className="py-2.5 px-3.5 text-right font-mono text-slate-700">
                  {formatCurrency(item.unitPrice, document.currency, 'USD', document.khrExchangeRate)}
                </td>
                <td className="py-2.5 px-3.5 text-right font-mono font-bold text-slate-900">
                  {formatCurrency(item.amount, document.currency, 'USD', document.khrExchangeRate)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Financials & Terms Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 mb-5 items-start">
        {/* Left column: Terms & Creator Notes */}
        <div className="sm:col-span-7 space-y-2.5">
          {document.paymentTerms && (
            <div className="p-3 rounded-xl bg-indigo-50/60 border border-indigo-100 text-[11px]">
              <span className="font-bold text-indigo-950 uppercase tracking-wider text-[10px] block mb-0.5">
                {isKhmer ? 'លក្ខខណ្ឌទូទាត់' : 'Payment Schedule & Terms'}
              </span>
              <p className="text-indigo-900 leading-snug font-medium">
                {document.paymentTerms}
              </p>
            </div>
          )}

          {document.notes && (
            <div className="text-[11px] text-slate-600 bg-slate-50 p-3 rounded-xl border border-slate-150">
              <span className="font-bold text-slate-700 block mb-0.5">
                {isKhmer ? 'កំណត់សម្គាល់ការងារ:' : 'Notes & Deliverables:'}
              </span>
              <p className="leading-snug">{document.notes}</p>
            </div>
          )}

          {quotation?.acceptedAt && (
            <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-[11px]">
              <div className="flex items-center gap-1.5 text-emerald-900 font-bold">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                <span>
                  {isKhmer ? 'បានយល់ព្រមទទួលយកដោយអតិថិជន' : 'Client Approved Quotation'}
                </span>
              </div>
              <div className="text-emerald-700 text-[10px] mt-0.5">
                {quotation.acceptedByName || client.name} — {formatDate(quotation.acceptedAt)}
              </div>
              {quotation.acceptanceSignature && (
                <div className="text-emerald-900 font-serif italic text-xs mt-0.5">
                  &ldquo;{quotation.acceptanceSignature}&rdquo;
                </div>
              )}
            </div>
          )}
        </div>

        {/* Right column: Calculations Card */}
        <div className="sm:col-span-5 p-4 rounded-2xl bg-slate-900 text-white space-y-2 text-xs shadow-md">
          <div className="flex justify-between text-slate-300">
            <span>{isKhmer ? 'សរុបរង' : 'Subtotal'}</span>
            <span className="font-mono">
              {formatCurrency(document.subtotal, document.currency, 'USD', document.khrExchangeRate)}
            </span>
          </div>

          {document.discount > 0 && (
            <div className="flex justify-between text-emerald-400">
              <span>{isKhmer ? 'បញ្ចុះតម្លៃ' : 'Discount'}</span>
              <span className="font-mono">
                - {formatCurrency(document.discount, document.currency, 'USD', document.khrExchangeRate)}
              </span>
            </div>
          )}

          {document.tax > 0 && (
            <div className="flex justify-between text-slate-300">
              <span>{isKhmer ? 'ពន្ធអាករ' : 'Tax'} ({document.taxPercentage}%)</span>
              <span className="font-mono">
                + {formatCurrency(document.tax, document.currency, 'USD', document.khrExchangeRate)}
              </span>
            </div>
          )}

          <div className="pt-2 border-t border-slate-800 flex justify-between items-baseline">
            <span className="text-xs font-bold text-white uppercase tracking-wider">
              {isKhmer ? 'តម្លៃសរុប' : 'Total'}
            </span>
            <div className="text-right">
              <div className="text-base font-black font-mono text-white">
                {formatCurrency(document.total, document.currency, 'USD', document.khrExchangeRate)}
              </div>
              <div className="text-[11px] font-mono text-indigo-300">
                {formatCurrency(document.total, document.currency, 'KHR', document.khrExchangeRate)}
              </div>
            </div>
          </div>

          {isInvoice && invoice && (
            <div className="pt-2 border-t border-slate-800 space-y-1">
              <div className="flex justify-between text-emerald-400">
                <span>{isKhmer ? 'បានបង់រួច' : 'Paid'}</span>
                <span className="font-mono">
                  {formatCurrency(invoice.paidAmount, document.currency, 'USD', document.khrExchangeRate)}
                </span>
              </div>
              <div className="flex justify-between text-rose-400 font-bold">
                <span>{isKhmer ? 'ប្រាក់នៅខ្វះ' : 'Balance Due'}</span>
                <span className="font-mono text-xs">
                  {formatCurrency(invoice.outstandingBalance, document.currency, 'USD', document.khrExchangeRate)}
                </span>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Payment Section */}
      {(business.paymentDetails.bankName ||
        business.paymentDetails.accountName ||
        business.paymentDetails.accountNumber) && (
        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-1 text-left">
            <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-600 block">
              {isKhmer ? 'ព័ត៌មានទូទាត់ប្រាក់' : 'Payment Information'}
            </span>
            {business.paymentDetails.bankName && (
              <div className="text-xs font-bold text-slate-900">
                {business.paymentDetails.bankName}
              </div>
            )}
            {business.paymentDetails.accountName && (
              <div className="text-[11px] text-slate-600">
                {isKhmer ? 'ឈ្មោះម្ចាស់គណនី: ' : 'Account Name: '}
                <span className="font-semibold text-slate-900">
                  {business.paymentDetails.accountName}
                </span>
              </div>
            )}
            {business.paymentDetails.additionalInstructions && (
              <p className="text-[10px] text-slate-500">
                {business.paymentDetails.additionalInstructions}
              </p>
            )}
          </div>

          {business.paymentDetails.accountNumber && (
            <div className="sm:text-right">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-0.5">
                {isKhmer ? 'លេខគណនី' : 'Account Number'}
              </span>
              <div className="text-xs font-mono text-red-700 font-bold bg-white px-3 py-1.5 rounded-lg border border-slate-200 inline-block">
                {business.paymentDetails.accountNumber}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Footer & Signature line */}
      <div className="mt-4 pt-3 border-t border-slate-100 flex flex-col sm:flex-row justify-between items-center text-[11px] text-slate-400 gap-2">
        <div>
          {isKhmer ? 'សូមអរគុណសម្រាប់ការគាំទ្រអាជីវកម្មរបស់យើង។' : 'Thank you for your business.'} •{' '}
          <span className="font-semibold text-slate-600">{business.name}</span>
        </div>
        <div className="text-right">
          <span className="font-serif italic text-slate-700 text-xs mr-2">
            {business.ownerName}
          </span>
          <span className="text-[10px] uppercase tracking-wider text-slate-400">
            {isKhmer ? 'ហត្ថលេខាអ្នកចេញ' : 'Authorized Signatory'}
          </span>
        </div>
      </div>
    </div>
  );
};
