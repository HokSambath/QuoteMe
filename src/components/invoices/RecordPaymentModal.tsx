import React, { useState, useEffect } from 'react';
import { Invoice, Payment, PaymentMethod, Language, Business } from '../../types';
import { db } from '../../services/db';
import { translations } from '../../services/i18n';
import { Modal } from '../common/Modal';
import { getTodayDateString } from '../../utils/formatters';
import { CheckCircle2, AlertCircle } from 'lucide-react';

interface RecordPaymentModalProps {
  invoice: Invoice | null;
  availableInvoices?: Invoice[];
  editingPayment?: Payment | null;
  business: Business;
  lang: Language;
  isOpen: boolean;
  onClose: () => void;
  onSelectInvoice?: (invoice: Invoice) => void;
  onPaymentRecorded: () => void;
}

export const RecordPaymentModal: React.FC<RecordPaymentModalProps> = ({
  invoice,
  availableInvoices,
  editingPayment,
  business,
  lang,
  isOpen,
  onClose,
  onSelectInvoice,
  onPaymentRecorded,
}) => {
  const t = translations[lang];

  const [amount, setAmount] = useState<number>(0);
  const [date, setDate] = useState<string>(getTodayDateString());
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('aba_bank');
  const [customPaymentMethod, setCustomPaymentMethod] = useState<string>('');
  const [reference, setReference] = useState<string>('');
  const [notes, setNotes] = useState<string>('');
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    setErrorMsg('');
    if (editingPayment) {
      setAmount(editingPayment.amount);
      setDate(editingPayment.date || getTodayDateString());
      setPaymentMethod(editingPayment.paymentMethod);
      setCustomPaymentMethod(editingPayment.customPaymentMethod || '');
      setReference(editingPayment.reference || '');
      setNotes(editingPayment.notes || '');
    } else if (invoice) {
      setAmount(invoice.outstandingBalance || 0);
      setDate(getTodayDateString());
      setPaymentMethod('aba_bank');
      setCustomPaymentMethod('');
      setReference('');
      setNotes('');
    }
  }, [isOpen, invoice?.id, invoice?.outstandingBalance, editingPayment]);

  if (!isOpen || !invoice) return null;

  const isEditing = !!editingPayment;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount || amount <= 0) {
      setErrorMsg('Please enter a valid payment amount greater than $0.00.');
      return;
    }
    if (paymentMethod === 'other' && !customPaymentMethod.trim()) {
      setErrorMsg('Please specify the custom payment method name.');
      return;
    }

    setErrorMsg('');
    setIsSubmitting(true);

    if (isEditing && editingPayment) {
      db.updatePayment(editingPayment.id, {
        amount: Number(amount),
        date,
        paymentMethod,
        customPaymentMethod:
          paymentMethod === 'other' ? customPaymentMethod.trim() : undefined,
        reference: reference.trim() || undefined,
        notes: notes.trim() || undefined,
      });
    } else {
      db.recordPayment({
        invoiceId: invoice.id,
        amount: Number(amount),
        date,
        paymentMethod,
        customPaymentMethod:
          paymentMethod === 'other' ? customPaymentMethod.trim() : undefined,
        reference: reference.trim() || undefined,
        notes: notes.trim() || undefined,
      });
    }

    setIsSubmitting(false);
    onPaymentRecorded();
    onClose();
  };

  const handleFullBalance = () => {
    const target = isEditing
      ? invoice.outstandingBalance + (editingPayment?.amount || 0)
      : invoice.outstandingBalance;
    setAmount(Number(target.toFixed(2)));
  };

  const handleHalfBalance = () => {
    const target = isEditing
      ? (invoice.outstandingBalance + (editingPayment?.amount || 0)) / 2
      : invoice.outstandingBalance / 2;
    setAmount(Number(target.toFixed(2)));
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={isEditing ? 'Edit Payment Record' : t.recordPayment}
      subtitle={`Invoice #${invoice.invoiceNumber}`}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {errorMsg && (
          <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-medium flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Optional Invoice Switcher when recording from Payments tab */}
        {!isEditing && availableInvoices && availableInvoices.length > 1 && onSelectInvoice && (
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Select Invoice
            </label>
            <select
              value={invoice.id}
              onChange={(e) => {
                const picked = availableInvoices.find((inv) => inv.id === e.target.value);
                if (picked) onSelectInvoice(picked);
              }}
              className="w-full px-3 py-2 text-xs font-semibold border border-slate-300 rounded-xl bg-white"
            >
              {availableInvoices.map((inv) => (
                <option key={inv.id} value={inv.id}>
                  {inv.invoiceNumber} — Balance Due: ${inv.outstandingBalance.toFixed(2)} (Total: ${inv.total.toFixed(2)})
                </option>
              ))}
            </select>
          </div>
        )}

        {/* Invoice Summary Card */}
        <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-1.5">
          <div className="flex justify-between text-slate-600">
            <span>Invoice Total:</span>
            <span className="font-mono font-bold text-slate-900">
              ${invoice.total.toFixed(2)}
            </span>
          </div>
          <div className="flex justify-between text-emerald-700">
            <span>Already Collected:</span>
            <span className="font-mono font-semibold">
              ${invoice.paidAmount.toFixed(2)}
            </span>
          </div>
          <div className="flex justify-between text-red-600 font-bold pt-1 border-t border-slate-200">
            <span>Current Balance Due:</span>
            <span className="font-mono text-sm">
              ${invoice.outstandingBalance.toFixed(2)}
            </span>
          </div>
        </div>

        {/* Amount Input */}
        <div>
          <div className="flex items-center justify-between mb-1">
            <label className="block text-xs font-bold text-slate-700">
              Payment Amount ($) *
            </label>
            <div className="flex items-center gap-1.5 text-[10px]">
              <button
                type="button"
                onClick={handleHalfBalance}
                className="px-2 py-0.5 bg-slate-100 hover:bg-slate-200 rounded font-medium text-slate-700 cursor-pointer"
              >
                50% Deposit
              </button>
              <button
                type="button"
                onClick={handleFullBalance}
                className="px-2 py-0.5 bg-indigo-50 hover:bg-indigo-100 rounded font-bold text-indigo-700 cursor-pointer"
              >
                Full Balance
              </button>
            </div>
          </div>
          <div className="relative">
            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sm font-bold text-slate-400">
              $
            </span>
            <input
              type="number"
              min="0.01"
              step="any"
              required
              value={amount}
              onChange={(e) => setAmount(Number(e.target.value))}
              className="w-full pl-8 pr-4 py-2.5 text-base font-mono font-bold border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            />
          </div>
          <p className="text-[11px] text-slate-400 mt-1 font-mono">
            Approx. {Math.round(amount * (business.khrExchangeRate || 4100)).toLocaleString()} KHR
          </p>
        </div>

        {/* Payment Method Selector */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Payment Method *
            </label>
            <select
              value={paymentMethod}
              onChange={(e) => setPaymentMethod(e.target.value as PaymentMethod)}
              className="w-full px-3 py-2 text-xs font-semibold border border-slate-300 rounded-xl bg-white"
            >
              <option value="aba_bank">ABA Bank (KHQR / Payway)</option>
              <option value="acleda_bank">ACLEDA Bank</option>
              <option value="wing">Wing Bank</option>
              <option value="truemoney">TrueMoney</option>
              <option value="cash">Cash (សាច់ប្រាក់សុទ្ធ)</option>
              <option value="bank_transfer">Bank Transfer</option>
              <option value="other">Other (Custom Method)</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Payment Date *
            </label>
            <input
              type="date"
              required
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl"
            />
          </div>
        </div>

        {/* Custom Payment Method input when 'other' selected */}
        {paymentMethod === 'other' && (
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Custom Payment Method Name *
            </label>
            <input
              type="text"
              required
              value={customPaymentMethod}
              onChange={(e) => setCustomPaymentMethod(e.target.value)}
              placeholder="e.g. Pi Pay, Chip Mong Pay, PayPal, Wise..."
              className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500"
            />
          </div>
        )}

        {/* Reference / Transaction ID */}
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">
            Reference / Transaction # (Optional)
          </label>
          <input
            type="text"
            value={reference}
            onChange={(e) => setReference(e.target.value)}
            placeholder="e.g. ABA-TX-882914 or Bank slip number"
            className="w-full px-3 py-2 text-xs font-mono border border-slate-300 rounded-xl"
          />
        </div>

        {/* Notes */}
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">
            Payment Notes (Optional)
          </label>
          <input
            type="text"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="e.g. Received 50% advance for shoot commencement"
            className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl"
          />
        </div>

        {/* Buttons */}
        <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-100">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl cursor-pointer"
          >
            {t.cancel}
          </button>
          <button
            type="submit"
            disabled={isSubmitting || amount <= 0}
            className="px-5 py-2 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl shadow-sm transition-all flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>
              {isEditing
                ? 'Save Payment Changes'
                : `Record $${Number(amount || 0).toFixed(2)} Payment`}
            </span>
          </button>
        </div>
      </form>
    </Modal>
  );
};
