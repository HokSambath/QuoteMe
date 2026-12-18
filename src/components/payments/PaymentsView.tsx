import React, { useState, useMemo } from 'react';
import {
  Payment,
  Invoice,
  Client,
  Business,
  Language,
} from '../../types';
import { formatDate, formatPaymentMethodLabel } from '../../utils/formatters';
import {
  CreditCard,
  Search,
  Filter,
  Plus,
  CheckCircle2,
  Eye,
  Edit2,
  Trash2,
} from 'lucide-react';
import { Modal } from '../common/Modal';
import { ConfirmModal } from '../common/ConfirmModal';

interface PaymentsViewProps {
  payments: Payment[];
  invoices: Invoice[];
  clients: Client[];
  business: Business;
  lang: Language;
  onRecordPayment: () => void;
  onEditPayment: (payment: Payment) => void;
  onDeletePayment: (paymentId: string) => void;
  onViewInvoice: (invoice: Invoice) => void;
}

export const PaymentsView: React.FC<PaymentsViewProps> = ({
  payments,
  invoices,
  clients,
  business,
  onRecordPayment,
  onEditPayment,
  onDeletePayment,
  onViewInvoice,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMethod, setSelectedMethod] = useState<string>('all');
  const [selectedPayment, setSelectedPayment] = useState<Payment | null>(null);
  const [deletingPayment, setDeletingPayment] = useState<Payment | null>(null);

  const clientMap = useMemo(() => new Map(clients.map((c) => [c.id, c])), [clients]);
  const invoiceMap = useMemo(() => new Map(invoices.map((i) => [i.id, i])), [invoices]);

  const totalCollected = payments.reduce((sum, p) => sum + p.amount, 0);

  const now = new Date();
  const currentMonthPayments = payments.filter((p) => {
    const d = new Date(p.date || p.createdAt);
    return d.getFullYear() === now.getFullYear() && d.getMonth() === now.getMonth();
  });
  const monthTotal = currentMonthPayments.reduce((sum, p) => sum + p.amount, 0);

  const filteredPayments = payments.filter((p) => {
    const inv = invoiceMap.get(p.invoiceId);
    const client = inv ? clientMap.get(inv.clientId) : null;
    const clientName = client ? client.name.toLowerCase() : '';
    const invNumber = inv ? inv.invoiceNumber.toLowerCase() : '';
    const ref = (p.reference || '').toLowerCase();
    const notes = (p.notes || '').toLowerCase();
    const methodText = formatPaymentMethodLabel(p.paymentMethod, p.customPaymentMethod).toLowerCase();
    const query = searchQuery.toLowerCase();

    const matchesSearch =
      clientName.includes(query) ||
      invNumber.includes(query) ||
      ref.includes(query) ||
      notes.includes(query) ||
      methodText.includes(query);
    const matchesMethod = selectedMethod === 'all' || p.paymentMethod === selectedMethod;

    return matchesSearch && matchesMethod;
  });

  return (
    <div className="space-y-6 pb-12">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
            Payments Ledger
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Track confirmed bank transfers, ABA KHQR settlements, and cash receipts.
          </p>
        </div>

        <button
          type="button"
          onClick={onRecordPayment}
          className="px-4 py-2.5 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl transition-all shadow-sm shadow-indigo-200 flex items-center gap-1.5 self-start sm:self-auto active:scale-95 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Record New Payment</span>
        </button>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Total Collected</span>
          <div className="text-2xl font-black font-mono text-emerald-700 mt-1">
            ${totalCollected.toFixed(2)}
          </div>
          <div className="text-xs font-mono text-slate-400 mt-0.5">
            {Math.round(totalCollected * (business.khrExchangeRate || 4100)).toLocaleString()} ៛
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
          <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-600">This Month</span>
          <div className="text-2xl font-black font-mono text-slate-900 mt-1">
            ${monthTotal.toFixed(2)}
          </div>
          <div className="text-xs text-slate-500 mt-0.5">
            {currentMonthPayments.length} transaction(s) recorded
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Primary Channels</span>
          <div className="flex items-center gap-2 mt-2 flex-wrap text-xs font-bold text-slate-700">
            <span className="px-2 py-1 rounded-lg bg-blue-50 text-blue-700 border border-blue-100">ABA Bank</span>
            <span className="px-2 py-1 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-100">ACLEDA</span>
            <span className="px-2 py-1 rounded-lg bg-amber-50 text-amber-700 border border-amber-100">Wing</span>
            <span className="px-2 py-1 rounded-lg bg-slate-100 text-slate-700">Cash</span>
          </div>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-center gap-3">
        <div className="relative flex-1 w-full">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by client, invoice #, method, reference or notes..."
            className="w-full pl-10 pr-4 py-2.5 text-xs font-medium border border-slate-200 rounded-xl bg-white shadow-xs focus:ring-2 focus:ring-indigo-500 focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <Filter className="w-3.5 h-3.5 text-slate-400 shrink-0" />
          <select
            value={selectedMethod}
            onChange={(e) => setSelectedMethod(e.target.value)}
            className="px-3 py-2.5 text-xs font-bold border border-slate-200 rounded-xl bg-white shadow-xs w-full sm:w-auto"
          >
            <option value="all">All Payment Methods</option>
            <option value="aba_bank">ABA Bank</option>
            <option value="acleda_bank">ACLEDA Bank</option>
            <option value="wing">Wing Bank</option>
            <option value="truemoney">TrueMoney</option>
            <option value="cash">Cash</option>
            <option value="bank_transfer">Bank Transfer</option>
            <option value="other">Other / Custom</option>
          </select>
        </div>
      </div>

      {/* Payments Table */}
      <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-xs">
        {filteredPayments.length === 0 ? (
          <div className="text-center py-16 px-4 space-y-3">
            <CreditCard className="w-10 h-10 text-slate-300 mx-auto" />
            <p className="text-xs text-slate-500">No payment records found.</p>
            <button
              type="button"
              onClick={onRecordPayment}
              className="px-4 py-2 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl transition-all shadow-xs cursor-pointer"
            >
              Record Payment
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-500 font-bold uppercase tracking-wider border-b border-slate-200">
                <tr>
                  <th className="py-3 px-4">Date</th>
                  <th className="py-3 px-4">Invoice #</th>
                  <th className="py-3 px-4">Client</th>
                  <th className="py-3 px-4">Method</th>
                  <th className="py-3 px-4">Reference &amp; Notes</th>
                  <th className="py-3 px-4 text-right">Amount (USD)</th>
                  <th className="py-3 px-4 text-right">Amount (KHR)</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredPayments.map((p) => {
                  const inv = invoiceMap.get(p.invoiceId);
                  const client = inv ? clientMap.get(inv.clientId) : null;

                  return (
                    <tr key={p.id} className="hover:bg-slate-50 transition-colors">
                      <td className="py-3.5 px-4 font-medium text-slate-900 whitespace-nowrap">
                        {formatDate(p.date || p.createdAt)}
                      </td>
                      <td className="py-3.5 px-4 font-mono font-bold text-indigo-600 whitespace-nowrap">
                        {inv ? (
                          <button
                            type="button"
                            onClick={() => onViewInvoice(inv)}
                            className="hover:underline cursor-pointer"
                          >
                            {inv.invoiceNumber}
                          </button>
                        ) : (
                          'INV-MANUAL'
                        )}
                      </td>
                      <td className="py-3.5 px-4 font-medium text-slate-800">
                        {client ? client.name : 'Direct Client'}
                      </td>
                      <td className="py-3.5 px-4">
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-slate-100 text-slate-700 border border-slate-200 whitespace-nowrap">
                          {formatPaymentMethodLabel(p.paymentMethod, p.customPaymentMethod)}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 max-w-[220px]">
                        <div className="font-mono text-slate-700 truncate">
                          {p.reference || '—'}
                        </div>
                        {p.notes && (
                          <div className="text-[11px] text-slate-400 truncate mt-0.5">
                            {p.notes}
                          </div>
                        )}
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono font-bold text-emerald-700 whitespace-nowrap">
                        ${p.amount.toFixed(2)}
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono text-slate-400 whitespace-nowrap">
                        {Math.round(p.amount * (business.khrExchangeRate || 4100)).toLocaleString()} ៛
                      </td>
                      <td className="py-3.5 px-4 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => setSelectedPayment(p)}
                            className="px-2 py-1 text-[11px] font-bold text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors inline-flex items-center gap-1 cursor-pointer"
                            title="View Receipt"
                          >
                            <Eye className="w-3 h-3" />
                            <span>Receipt</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => onEditPayment(p)}
                            className="p-1.5 text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors cursor-pointer"
                            title="Edit Payment"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setDeletingPayment(p)}
                            className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer"
                            title="Delete Payment"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Payment Receipt Modal */}
      {selectedPayment && (
        <Modal
          isOpen={true}
          onClose={() => setSelectedPayment(null)}
          title="Payment Confirmation Receipt"
          maxWidth="md"
        >
          <div className="space-y-5 p-2">
            <div className="text-center py-4 bg-emerald-50 rounded-2xl border border-emerald-200">
              <div className="w-10 h-10 rounded-full bg-emerald-600 text-white flex items-center justify-center mx-auto mb-2">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <div className="text-xs font-bold uppercase tracking-wider text-emerald-800">
                Payment Verified
              </div>
              <div className="text-2xl font-black font-mono text-emerald-950 mt-1">
                ${selectedPayment.amount.toFixed(2)} USD
              </div>
              <div className="text-xs font-mono font-semibold text-emerald-700">
                {Math.round(selectedPayment.amount * (business.khrExchangeRate || 4100)).toLocaleString()} KHR
              </div>
            </div>

            <div className="space-y-2.5 text-xs">
              <div className="flex justify-between py-1.5 border-b border-slate-100">
                <span className="text-slate-500">Receipt No.</span>
                <span className="font-mono font-bold text-slate-900">REC-{selectedPayment.id.slice(-6).toUpperCase()}</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-slate-100">
                <span className="text-slate-500">Payment Date</span>
                <span className="font-semibold text-slate-800">{formatDate(selectedPayment.date)}</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-slate-100">
                <span className="text-slate-500">Method</span>
                <span className="font-bold text-slate-800">
                  {formatPaymentMethodLabel(
                    selectedPayment.paymentMethod,
                    selectedPayment.customPaymentMethod
                  )}
                </span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-slate-100">
                <span className="text-slate-500">Transaction Ref</span>
                <span className="font-mono font-bold text-slate-900">{selectedPayment.reference || 'N/A'}</span>
              </div>
              {selectedPayment.notes && (
                <div className="flex justify-between gap-4 py-1.5 border-b border-slate-100">
                  <span className="text-slate-500 shrink-0">Notes</span>
                  <span className="text-slate-700 text-right">{selectedPayment.notes}</span>
                </div>
              )}
              <div className="flex justify-between py-1.5 border-b border-slate-100">
                <span className="text-slate-500">Business</span>
                <span className="font-semibold text-slate-800">{business.name}</span>
              </div>
            </div>

            <div className="pt-2 flex gap-2">
              <button
                type="button"
                onClick={() => window.print()}
                className="flex-1 py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold transition-colors cursor-pointer"
              >
                Print / Save Slip
              </button>
              <button
                type="button"
                onClick={() => setSelectedPayment(null)}
                className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </Modal>
      )}

      {/* Delete Payment Confirmation */}
      <ConfirmModal
        isOpen={!!deletingPayment}
        onClose={() => setDeletingPayment(null)}
        onConfirm={() => {
          if (deletingPayment) {
            onDeletePayment(deletingPayment.id);
          }
        }}
        title="Delete Payment Record"
        message={
          deletingPayment
            ? `Delete the $${deletingPayment.amount.toFixed(2)} payment recorded on ${formatDate(
                deletingPayment.date
              )}? The invoice balance and status will automatically update.`
            : ''
        }
        confirmLabel="Delete Payment"
        variant="danger"
      />
    </div>
  );
};
