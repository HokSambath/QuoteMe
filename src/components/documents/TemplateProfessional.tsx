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

export const TemplateProfessional: React.FC<TemplateProps> = ({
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
    <div className="printable-document bg-white p-6 sm:p-8 text-slate-800 font-sans max-w-4xl mx-auto shadow-sm border border-slate-300 rounded-xl">
      {/* Top Corporate Border Accent */}
      <div className="h-1.5 bg-slate-900 rounded-full mb-5" />

      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start gap-4 pb-4 border-b-2 border-slate-900">
        <div className="flex items-start gap-3">
          {business.logoUrl && (
            <img
              src={business.logoUrl}
              alt={business.name}
              className="w-11 h-11 rounded-lg object-cover border border-slate-300 shrink-0"
            />
          )}
          <div>
            <div className="flex items-center gap-2.5">
              <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
                {isInvoice
                  ? isKhmer
                    ? 'វិក្កយបត្រពាណិជ្ជកម្ម'
                    : 'INVOICE'
                  : isKhmer
                  ? 'សម្រង់តម្លៃផ្លូវការ'
                  : 'QUOTATION'}
              </h1>
              <StatusBadge status={document.status} lang={lang} size="sm" />
            </div>
            <div className="mt-1 text-xs font-mono font-bold text-slate-600">
              REF NO: {isInvoice ? invoice!.invoiceNumber : quotation!.quoteNumber}
            </div>
          </div>
        </div>

        <div className="sm:text-right text-[11px] space-y-0.5">
          <div className="text-sm font-bold text-slate-900">{business.name || 'My Business'}</div>
          {business.ownerName && <div className="text-slate-600">{business.ownerName}</div>}
          {(business.address || business.province) && (
            <div className="text-slate-600">
              {[business.address, business.province, 'Cambodia'].filter(Boolean).join(', ')}
            </div>
          )}
          {(business.phone || business.email) && (
            <div className="text-slate-600 font-mono">
              {[business.phone ? `Tel: ${business.phone}` : '', business.email].filter(Boolean).join(' • ')}
            </div>
          )}
          {business.website && (
            <div className="text-indigo-700 font-medium">{business.website}</div>
          )}
        </div>
      </div>

      {/* Client and Date Details Box */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-4 p-4 bg-slate-50 rounded-xl border border-slate-200 text-xs">
        <div>
          <div className="font-bold uppercase tracking-wider text-slate-500 text-[10px] mb-1">
            {isKhmer ? 'ព័ត៌មានអតិថិជន (Client Information)' : 'Client Information'}
          </div>
          <div className="text-sm font-bold text-slate-900">{client.name}</div>
          {client.company && (
            <div className="font-semibold text-slate-800">{client.company}</div>
          )}
          {client.contactPerson && (
            <div className="text-slate-600 text-[11px]">Attention: {client.contactPerson}</div>
          )}
          <div className="text-slate-600 text-[11px] mt-0.5">
            {client.email} {client.phone ? `• ${client.phone}` : ''}
          </div>
          {client.address && <div className="text-slate-600 text-[11px]">{client.address}</div>}
        </div>

        <div className="space-y-1.5 sm:text-right">
          <div>
            <span className="font-bold uppercase tracking-wider text-slate-500 text-[10px] block">
              {isKhmer ? 'កាលបរិច្ឆេទចេញ' : 'Issue Date'}
            </span>
            <span className="text-xs font-semibold text-slate-900">
              {formatDate(document.issueDate)}
            </span>
          </div>
          <div>
            <span className="font-bold uppercase tracking-wider text-slate-500 text-[10px] block">
              {isInvoice
                ? isKhmer
                  ? 'កាលបរិច្ឆេទកំណត់ទូទាត់'
                  : 'Due Date'
                : isKhmer
                ? 'កាលបរិច្ឆេទផុតសុពលភាព'
                : 'Valid Until'}
            </span>
            <span className="text-xs font-semibold text-slate-900">
              {formatDate(isInvoice ? invoice!.dueDate : quotation!.validUntil)}
            </span>
          </div>
          <div>
            <span className="font-mono font-bold text-[11px] text-slate-700">
              {document.currency} (1 USD = {document.khrExchangeRate} KHR)
            </span>
          </div>
        </div>
      </div>

      {/* Services Table */}
      <div className="mb-4">
        <table className="w-full text-left border-collapse border border-slate-300">
          <thead>
            <tr className="bg-slate-100 text-slate-900 text-[11px] font-bold border-b border-slate-300">
              <th className="p-2 border-r border-slate-300 w-10 text-center">#</th>
              <th className="p-2 border-r border-slate-300">{isKhmer ? 'ការពិពណ៌នាសេវាកម្ម / Deliverables' : 'Description of Services'}</th>
              <th className="p-2 border-r border-slate-300 w-14 text-center">{isKhmer ? 'បរិមាណ' : 'Qty'}</th>
              <th className="p-2 border-r border-slate-300 w-24 text-right">{isKhmer ? 'តម្លៃឯកតា' : 'Unit Price'}</th>
              <th className="p-2 w-24 text-right">{isKhmer ? 'សរុប' : 'Amount'}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 text-xs">
            {document.items.map((item, idx) => (
              <tr key={item.id}>
                <td className="p-2 text-center text-slate-500 font-mono border-r border-slate-300">
                  {idx + 1}
                </td>
                <td className="p-2 border-r border-slate-300">
                  <div className="font-bold text-slate-900">{item.name}</div>
                  {item.description && (
                    <div className="text-slate-600 mt-0.5 text-[11px] leading-snug">
                      {item.description}
                    </div>
                  )}
                </td>
                <td className="p-2 text-center font-mono border-r border-slate-300">
                  {item.quantity}
                </td>
                <td className="p-2 text-right font-mono border-r border-slate-300">
                  {formatCurrency(item.unitPrice, document.currency, 'USD', document.khrExchangeRate)}
                </td>
                <td className="p-2 text-right font-mono font-semibold text-slate-900">
                  {formatCurrency(item.amount, document.currency, 'USD', document.khrExchangeRate)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Subtotal & Totals Grid */}
      <div className="flex flex-col sm:flex-row justify-between items-start gap-6 mb-4">
        <div className="w-full sm:w-1/2 space-y-2.5 text-[11px]">
          {document.paymentTerms && (
            <div className="p-3 rounded-xl border border-slate-300 bg-slate-50">
              <span className="font-bold uppercase tracking-wider text-slate-700 text-[10px] block mb-0.5">
                {isKhmer ? 'លក្ខខណ្ឌនៃការទូទាត់' : 'Payment Terms & Conditions'}
              </span>
              <p className="text-slate-700 leading-snug">{document.paymentTerms}</p>
            </div>
          )}

          {document.notes && (
            <div className="text-slate-600">
              <span className="font-bold block mb-0.5">
                {isKhmer ? 'កំណត់សម្គាល់បន្ថែម:' : 'Additional Notes:'}
              </span>
              <p className="leading-snug">{document.notes}</p>
            </div>
          )}
        </div>

        {/* Totals Table */}
        <div className="w-full sm:w-72 border border-slate-300 rounded-xl overflow-hidden text-xs shrink-0">
          <div className="flex justify-between p-2 border-b border-slate-200 bg-slate-50">
            <span className="font-medium text-slate-600">{isKhmer ? 'សរុបរង' : 'Subtotal'}</span>
            <span className="font-mono font-semibold text-slate-900">
              {formatCurrency(document.subtotal, document.currency, 'USD', document.khrExchangeRate)}
            </span>
          </div>

          {document.discount > 0 && (
            <div className="flex justify-between p-2 border-b border-slate-200 text-emerald-700">
              <span>{isKhmer ? 'បញ្ចុះតម្លៃ' : 'Discount'}</span>
              <span className="font-mono font-semibold">
                - {formatCurrency(document.discount, document.currency, 'USD', document.khrExchangeRate)}
              </span>
            </div>
          )}

          {document.tax > 0 && (
            <div className="flex justify-between p-2 border-b border-slate-200 text-slate-600">
              <span>{isKhmer ? 'ពន្ធអាករ' : 'VAT / Tax'} ({document.taxPercentage}%)</span>
              <span className="font-mono font-semibold text-slate-900">
                + {formatCurrency(document.tax, document.currency, 'USD', document.khrExchangeRate)}
              </span>
            </div>
          )}

          <div className="flex justify-between p-3 bg-slate-900 text-white font-bold text-xs">
            <span>{isKhmer ? 'សរុបចុងក្រោយ' : 'Total Payable'}</span>
            <div className="text-right font-mono">
              <div className="text-sm">{formatCurrency(document.total, document.currency, 'USD', document.khrExchangeRate)}</div>
              <div className="text-[11px] text-slate-300 font-normal">
                {formatCurrency(document.total, document.currency, 'KHR', document.khrExchangeRate)}
              </div>
            </div>
          </div>

          {isInvoice && invoice && (
            <>
              <div className="flex justify-between p-2 border-b border-slate-200 text-emerald-700 bg-emerald-50/50">
                <span>{isKhmer ? 'ប្រាក់បានទទួល' : 'Amount Paid'}</span>
                <span className="font-mono font-semibold">
                  {formatCurrency(invoice.paidAmount, document.currency, 'USD', document.khrExchangeRate)}
                </span>
              </div>
              <div className="flex justify-between p-2 text-red-700 bg-red-50/50 font-bold">
                <span>{isKhmer ? 'សមតុល្យនៅសល់' : 'Balance Due'}</span>
                <span className="font-mono">
                  {formatCurrency(invoice.outstandingBalance, document.currency, 'USD', document.khrExchangeRate)}
                </span>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Remittance Banking & KHQR */}
      <div className="pt-4 border-t-2 border-slate-900 grid grid-cols-1 sm:grid-cols-2 gap-6 items-start">
        <div className="text-[11px] space-y-1.5">
          <div className="font-bold uppercase tracking-wider text-slate-900 text-[10px]">
            {isKhmer ? 'ព័ត៌មានផ្ទេរប្រាក់ (Payment Information)' : 'Payment Information'}
          </div>
          <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-0.5 text-slate-700">
            <div>
              <span className="font-semibold text-slate-900">Bank: </span>
              {business.paymentDetails.bankName}
            </div>
            <div>
              <span className="font-semibold text-slate-900">Account Name: </span>
              {business.paymentDetails.accountName}
            </div>
            <div>
              <span className="font-semibold text-slate-900">Account Number: </span>
              <span className="font-mono font-bold text-red-700">
                {business.paymentDetails.accountNumber}
              </span>
            </div>
            {business.paymentDetails.bakongAccountId && (
              <div>
                <span className="font-semibold text-slate-900">Bakong ID: </span>
                <span className="font-mono">{business.paymentDetails.bakongAccountId}</span>
              </div>
            )}
            {business.paymentDetails.additionalInstructions && (
              <p className="text-[10px] text-slate-500 pt-0.5">
                {business.paymentDetails.additionalInstructions}
              </p>
            )}
          </div>
        </div>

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

      {/* Dual Signatures & Thank You Footer */}
      <div className="mt-5 pt-4 border-t border-slate-200 grid grid-cols-2 gap-8 text-[11px]">
        <div>
          <div className="h-9 flex items-end border-b border-slate-400 pb-0.5">
            <span className="font-serif italic text-sm text-slate-800">
              {business.ownerName}
            </span>
          </div>
          <div className="mt-1 font-bold text-slate-900">{business.name}</div>
          <div className="text-slate-500 text-[10px]">{isKhmer ? 'ហត្ថលេខាអ្នកចេញ' : 'Authorized Representative'}</div>
        </div>

        <div>
          <div className="h-9 flex items-end border-b border-slate-400 pb-0.5">
            {quotation?.acceptedAt ? (
              <span className="font-serif italic text-sm text-emerald-800">
                {quotation.acceptanceSignature || quotation.acceptedByName || client.name}
              </span>
            ) : (
              <span className="text-slate-300 italic text-[11px]">
                {isKhmer ? 'ហត្ថលេខាអតិថិជន' : 'Client Signature'}
              </span>
            )}
          </div>
          <div className="mt-1 font-bold text-slate-900">
            {quotation?.acceptedByName || client.company || client.name}
          </div>
          <div className="text-slate-500 text-[10px]">
            {quotation?.acceptedAt
              ? `Accepted on ${formatDate(quotation.acceptedAt)}`
              : isKhmer
              ? 'ការយល់ព្រមទទួលយករបស់អតិថិជន'
              : 'Client Acceptance & Date'}
          </div>
        </div>
      </div>

      <div className="mt-3 pt-2 border-t border-slate-100 text-center text-[10px] text-slate-400">
        {isKhmer ? 'សូមអរគុណសម្រាប់ការគាំទ្រអាជីវកម្មរបស់យើង។' : 'Thank you for your business.'}
      </div>
    </div>
  );
};
