import React, { useState, useEffect } from 'react';
import {
  Quotation,
  QuotationItem,
  Business,
  Client,
  Service,
  Language,
  TemplateStyle,
} from '../../types';
import { db } from '../../services/db';
import { translations, pickLang } from '../../services/i18n';
import {
  formatCurrency,
  getTodayDateString,
  getDateDaysLater,
  calculateTotals,
} from '../../utils/formatters';
import {
  Plus,
  Trash2,
  Briefcase,
  UserPlus,
  ArrowLeft,
  Sparkles,
  Layers,
} from 'lucide-react';
import { Modal } from '../common/Modal';

interface QuoteEditorProps {
  initialQuote?: Quotation;
  business: Business;
  clients: Client[];
  services: Service[];
  lang: Language;
  onSave: (quote: Quotation) => void;
  onCancel: () => void;
  onQuickAddClient: () => void;
}

export const QuoteEditor: React.FC<QuoteEditorProps> = ({
  initialQuote,
  business,
  clients,
  services,
  lang,
  onSave,
  onCancel,
  onQuickAddClient,
}) => {
  const t = translations[lang];
  const tx = (en: string, km: string) => pickLang(lang, en, km);

  // Core state
  const [clientId, setClientId] = useState<string>(
    initialQuote?.clientId || (clients.length > 0 ? clients[0].id : '')
  );
  const [quoteNumber, setQuoteNumber] = useState<string>(
    initialQuote?.quoteNumber || db.getNextQuotationNumber()
  );
  const [issueDate, setIssueDate] = useState<string>(
    initialQuote?.issueDate || getTodayDateString()
  );
  const [validUntil, setValidUntil] = useState<string>(
    initialQuote?.validUntil || getDateDaysLater(14)
  );

  // Items
  const [items, setItems] = useState<QuotationItem[]>(
    initialQuote?.items || [
      {
        id: `item_${Date.now()}`,
        name: '',
        description: '',
        quantity: 1,
        unitPrice: 0,
        amount: 0,
      },
    ]
  );

  // Financials
  const [discountType, setDiscountType] = useState<'percentage' | 'fixed'>(
    initialQuote?.discountType || 'percentage'
  );
  const [discountValue, setDiscountValue] = useState<number>(
    initialQuote?.discountValue || 0
  );
  const [taxPercentage, setTaxPercentage] = useState<number>(
    initialQuote?.taxPercentage || business.taxPercentage || 0
  );

  // Terms & Notes
  const [paymentTerms, setPaymentTerms] = useState<string>(
    initialQuote?.paymentTerms ||
      business.defaultPaymentTerms ||
      '50% deposit before commencement, 50% upon final delivery.'
  );
  const [notes, setNotes] = useState<string>(
    initialQuote?.notes || 'Thank you for choosing our creative services!'
  );
  const [templateStyle, setTemplateStyle] = useState<TemplateStyle>(
    initialQuote?.templateStyle || business.defaultTemplate || 'creator'
  );

  // Service picker modal & validation
  const [isServicePickerOpen, setIsServicePickerOpen] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (!clientId && clients.length > 0) {
      setClientId(clients[0].id);
    }
  }, [clients, clientId]);

  // Dynamic calculations
  const { subtotal, discountAmount, taxAmount, total } = calculateTotals(
    items,
    discountType,
    discountValue,
    taxPercentage
  );

  // Item helpers
  const handleItemChange = (
    index: number,
    field: keyof QuotationItem,
    value: any
  ) => {
    const updated = [...items];
    const current = { ...updated[index], [field]: value };

    if (field === 'quantity' || field === 'unitPrice') {
      const q = field === 'quantity' ? Number(value) : current.quantity;
      const p = field === 'unitPrice' ? Number(value) : current.unitPrice;
      current.amount = Math.max(0, q * p);
    }

    updated[index] = current;
    setItems(updated);
  };

  const handleAddItem = () => {
    setItems([
      ...items,
      {
        id: `item_${Date.now()}`,
        name: '',
        description: '',
        quantity: 1,
        unitPrice: 0,
        amount: 0,
      },
    ]);
  };

  const handleRemoveItem = (index: number) => {
    if (items.length <= 1) return;
    setItems(items.filter((_, i) => i !== index));
  };

  const handleSelectServiceFromLibrary = (service: Service) => {
    // If the only line item is empty, replace it, otherwise append
    if (items.length === 1 && !items[0].name.trim() && items[0].unitPrice === 0) {
      setItems([
        {
          id: `item_${Date.now()}`,
          serviceId: service.id,
          name: service.name,
          description: service.description || '',
          quantity: 1,
          unitPrice: service.defaultPrice,
          amount: service.defaultPrice,
        },
      ]);
    } else {
      setItems([
        ...items,
        {
          id: `item_${Date.now()}`,
          serviceId: service.id,
          name: service.name,
          description: service.description || '',
          quantity: 1,
          unitPrice: service.defaultPrice,
          amount: service.defaultPrice,
        },
      ]);
    }
    setIsServicePickerOpen(false);
  };

  // Payment term presets
  const applyPaymentTermsPreset = (preset: string) => {
    setPaymentTerms(preset);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!clientId) {
      setErrorMsg(tx('Please select or create a client first.', 'សូមជ្រើសរើស ឬបង្កើតអតិថិជនជាមុនសិន។'));
      return;
    }
    setErrorMsg('');

    const cleanedItems = items.map((i) => ({
      ...i,
      quantity: Number(i.quantity) || 1,
      unitPrice: Number(i.unitPrice) || 0,
      amount: (Number(i.quantity) || 1) * (Number(i.unitPrice) || 0),
    }));

    if (initialQuote) {
      const updated = db.updateQuotation(initialQuote.id, {
        clientId,
        quoteNumber,
        issueDate,
        validUntil,
        items: cleanedItems,
        subtotal,
        discount: discountAmount,
        discountType,
        discountValue,
        tax: taxAmount,
        taxPercentage,
        total,
        paymentTerms,
        notes,
        templateStyle,
      });
      onSave(updated);
    } else {
      const created = db.createQuotation({
        clientId,
        quoteNumber,
        issueDate,
        validUntil,
        items: cleanedItems,
        subtotal,
        discount: discountAmount,
        discountType,
        discountValue,
        tax: taxAmount,
        taxPercentage,
        total,
        currency: business.defaultCurrency,
        khrExchangeRate: business.khrExchangeRate || 4100,
        paymentTerms,
        notes,
        status: 'draft',
        templateStyle,
      });
      onSave(created);
    }
  };

  return (
    <div className="max-w-4xl mx-auto pb-16">
      {/* Header bar */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="p-2 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-xl transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              {initialQuote ? t.edit : t.createQuote}
            </h2>
            <p className="text-xs text-slate-500">
              {tx(
                'Create and price a creator deliverable in under 60 seconds',
                'បង្កើត និងកំណត់តម្លៃសេវាកម្មក្នុងរយៈពេលតិចជាង ៦០ វិនាទី'
              )}
            </p>
          </div>
        </div>

        {/* Live Total Pill */}
        <div className="hidden sm:flex flex-col items-end bg-indigo-50 border border-indigo-200/80 px-4 py-2 rounded-2xl">
          <span className="text-[10px] uppercase font-bold text-indigo-700 tracking-wider">
            {tx('Live Total', 'សរុបបច្ចុប្បន្ន')}
          </span>
          <span className="text-sm font-black text-indigo-950 font-mono">
            {formatCurrency(total, business.defaultCurrency, 'DUAL', business.khrExchangeRate)}
          </span>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {errorMsg && (
          <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs font-semibold text-rose-700">
            {errorMsg}
          </div>
        )}
        {/* Step 1: Client & Dates Card */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
          <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider text-indigo-600 flex items-center gap-2">
            <span>{tx('1. Client & Document Info', '១. ព័ត៌មានអតិថិជន និងឯកសារ')}</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
            {/* Client Selector */}
            <div className="sm:col-span-6">
              <label className="block text-xs font-bold text-slate-700 mb-1">
                {t.client} *
              </label>
              <div className="flex gap-2">
                <select
                  required
                  value={clientId}
                  onChange={(e) => setClientId(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 bg-white"
                >
                  <option value="" disabled>
                    {t.selectClient}
                  </option>
                  {clients.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name} {c.company ? `(${c.company})` : ''}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={onQuickAddClient}
                  className="px-3 py-2 text-indigo-600 bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 rounded-xl text-xs font-bold flex items-center gap-1 shrink-0 cursor-pointer"
                  title={t.addClient}
                >
                  <UserPlus className="w-4 h-4" />
                  <span className="hidden md:inline">{tx('New', 'ថ្មី')}</span>
                </button>
              </div>
            </div>

            {/* Quote Number */}
            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-slate-700 mb-1">
                {t.quoteNumber}
              </label>
              <input
                type="text"
                required
                value={quoteNumber}
                onChange={(e) => setQuoteNumber(e.target.value)}
                className="w-full px-3 py-2 text-xs font-mono font-semibold border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-hidden"
              />
            </div>

            {/* Issue Date */}
            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-slate-700 mb-1">
                {t.issueDate}
              </label>
              <input
                type="date"
                required
                value={issueDate}
                onChange={(e) => setIssueDate(e.target.value)}
                className="w-full px-2.5 py-2 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-hidden"
              />
            </div>

            {/* Valid Until */}
            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-slate-700 mb-1">
                {t.validUntil}
              </label>
              <input
                type="date"
                required
                value={validUntil}
                onChange={(e) => setValidUntil(e.target.value)}
                className="w-full px-2.5 py-2 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-hidden"
              />
            </div>
          </div>
        </div>

        {/* Step 2: Line Items */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider text-indigo-600">
              2. {t.lineItems}
            </h3>
            <button
              type="button"
              onClick={() => setIsServicePickerOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-indigo-700 bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 rounded-xl transition-all"
            >
              <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
              <span>{t.addFromServices}</span>
            </button>
          </div>

          <div className="space-y-3">
            {items.map((item, index) => (
              <div
                key={item.id}
                className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/50 hover:bg-slate-50 transition-colors space-y-3"
              >
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-start">
                  {/* Name & Description */}
                  <div className="sm:col-span-6 space-y-2">
                    <input
                      type="text"
                      required
                      placeholder={tx(
                        'Deliverable or Service Name (e.g. YouTube Video Review)',
                        'ឈ្មោះសេវាកម្ម ឬផលិតផល (ឧ. វីដេអូផ្សព្វផ្សាយ YouTube)'
                      )}
                      value={item.name}
                      onChange={(e) =>
                        handleItemChange(index, 'name', e.target.value)
                      }
                      className="w-full px-3 py-1.5 text-sm font-semibold border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 bg-white"
                    />
                    <input
                      type="text"
                      placeholder={tx(
                        'Short description / specs / scope...',
                        'ការពិពណ៌នាខ្លី / លក្ខណៈបច្ចេកទេស / វិសាលភាព...'
                      )}
                      value={item.description || ''}
                      onChange={(e) =>
                        handleItemChange(index, 'description', e.target.value)
                      }
                      className="w-full px-3 py-1 text-xs border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 bg-white text-slate-600"
                    />
                  </div>

                  {/* Quantity */}
                  <div className="sm:col-span-2">
                    <label className="block text-[10px] uppercase font-bold text-slate-500 mb-1">
                      {t.qty}
                    </label>
                    <input
                      type="number"
                      min="1"
                      step="1"
                      required
                      value={item.quantity}
                      onChange={(e) =>
                        handleItemChange(index, 'quantity', e.target.value)
                      }
                      className="w-full px-2.5 py-1.5 text-xs font-mono font-semibold border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 bg-white text-center"
                    />
                  </div>

                  {/* Unit Price */}
                  <div className="sm:col-span-2">
                    <label className="block text-[10px] uppercase font-bold text-slate-500 mb-1">
                      {t.unitPrice} ($)
                    </label>
                    <input
                      type="number"
                      min="0"
                      step="any"
                      required
                      value={item.unitPrice}
                      onChange={(e) =>
                        handleItemChange(index, 'unitPrice', e.target.value)
                      }
                      className="w-full px-2.5 py-1.5 text-xs font-mono font-semibold border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 bg-white text-right"
                    />
                  </div>

                  {/* Amount & Remove */}
                  <div className="sm:col-span-2 flex items-center justify-between sm:justify-end gap-3 pt-4 sm:pt-6">
                    <div className="text-right">
                      <span className="text-xs font-mono font-bold text-slate-900">
                        ${(item.amount || 0).toFixed(2)}
                      </span>
                    </div>
                    <button
                      type="button"
                      disabled={items.length <= 1}
                      onClick={() => handleRemoveItem(index)}
                      className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors disabled:opacity-30"
                      title="Remove Item"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={handleAddItem}
            className="w-full py-2.5 border-2 border-dashed border-slate-300 hover:border-indigo-400 hover:bg-indigo-50/50 rounded-xl text-xs font-bold text-slate-600 hover:text-indigo-700 transition-all flex items-center justify-center gap-1.5"
          >
            <Plus className="w-4 h-4" />
            <span>{t.addItem}</span>
          </button>
        </div>

        {/* Step 3: Financials, Discounts & Taxes */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
          <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider text-indigo-600">
            {tx('3. Discounts & Totals', '៣. ការបញ្ចុះតម្លៃ និងសរុប')}
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-start">
            {/* Left: Adjustments */}
            <div className="sm:col-span-6 space-y-4">
              {/* Discount */}
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {tx('Discount Type', 'ប្រភេទបញ្ចុះតម្លៃ')}
                  </label>
                  <select
                    value={discountType}
                    onChange={(e) =>
                      setDiscountType(e.target.value as 'percentage' | 'fixed')
                    }
                    className="w-full px-3 py-1.5 text-xs border border-slate-300 rounded-xl bg-white"
                  >
                    <option value="percentage">{tx('Percentage (%)', 'ភាគរយ (%)')}</option>
                    <option value="fixed">{tx('Fixed Amount ($)', 'ទឹកប្រាក់ថេរ ($)')}</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {tx('Discount Value', 'តម្លៃបញ្ចុះ')}
                  </label>
                  <input
                    type="number"
                    min="0"
                    step="any"
                    value={discountValue}
                    onChange={(e) => setDiscountValue(Number(e.target.value))}
                    className="w-full px-3 py-1.5 text-xs font-mono font-semibold border border-slate-300 rounded-xl"
                  />
                </div>
              </div>

              {/* Tax / VAT */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  {tx('VAT / Tax Percentage (Optional, default 0%)', 'អាករ / ពន្ធ % (ស្រេចចិត្ត លំនាំដើម 0%)')}
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    min="0"
                    max="100"
                    step="any"
                    value={taxPercentage}
                    onChange={(e) => setTaxPercentage(Number(e.target.value))}
                    className="w-32 px-3 py-1.5 text-xs font-mono font-semibold border border-slate-300 rounded-xl"
                  />
                  <span className="text-xs text-slate-500">%</span>
                </div>
              </div>
            </div>

            {/* Right: Summary Ledger */}
            <div className="sm:col-span-6 p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-2">
              <div className="flex justify-between text-slate-600">
                <span>{t.subtotal}:</span>
                <span className="font-mono font-semibold">
                  ${subtotal.toFixed(2)}
                </span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-emerald-700 font-medium">
                  <span>{t.discount}:</span>
                  <span className="font-mono">-${discountAmount.toFixed(2)}</span>
                </div>
              )}
              {taxAmount > 0 && (
                <div className="flex justify-between text-slate-600">
                  <span>{t.tax} ({taxPercentage}%):</span>
                  <span className="font-mono">+${taxAmount.toFixed(2)}</span>
                </div>
              )}
              <div className="pt-2 border-t border-slate-200 flex justify-between items-baseline">
                <span className="text-sm font-bold text-slate-900">{t.total}:</span>
                <div className="text-right">
                  <div className="text-base font-black font-mono text-indigo-700">
                    ${total.toFixed(2)}
                  </div>
                  <div className="text-xs font-mono text-slate-500">
                    {Math.round(total * (business.khrExchangeRate || 4100)).toLocaleString()} ៛
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Step 4: Terms, Notes & Design Template */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
          <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider text-indigo-600">
            {tx('4. Terms, Notes & Template', '៤. លក្ខខណ្ឌ កំណត់សម្គាល់ និងគំរូ')}
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Payment Terms */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="block text-xs font-bold text-slate-700">
                  {t.paymentTerms} *
                </label>
              </div>
              {/* Presets */}
              <div className="flex flex-wrap gap-1.5 mb-1.5">
                <button
                  type="button"
                  onClick={() =>
                    applyPaymentTermsPreset(
                      tx(
                        '50% advance deposit before commencement, 50% upon final delivery of assets.',
                        'កក់មុន ៥០% មុនចាប់ផ្តើមការងារ និងបង់ ៥០% ទៀតពេលប្រគល់លទ្ធផលចុងក្រោយ។'
                      )
                    )
                  }
                  className="px-2 py-0.5 text-[10px] bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-md font-medium cursor-pointer"
                >
                  {tx('50/50 Deposit', 'កក់ ៥០/៥០')}
                </button>
                <button
                  type="button"
                  onClick={() =>
                    applyPaymentTermsPreset(
                      tx(
                        '100% full payment upon client approval and invoice issuance.',
                        'បង់ប្រាក់ពេញ ១០០% ពេលអតិថិជនយល់ព្រម និងចេញវិក្កយបត្រ។'
                      )
                    )
                  }
                  className="px-2 py-0.5 text-[10px] bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-md font-medium cursor-pointer"
                >
                  {tx('100% Upfront', 'បង់មុន ១០០%')}
                </button>
                <button
                  type="button"
                  onClick={() =>
                    applyPaymentTermsPreset(
                      tx(
                        'Net 14 days from document date via ABA Bank transfer.',
                        'ទូទាត់ក្នុងរយៈពេល ១៤ ថ្ងៃតាមធនាគារ ABA។'
                      )
                    )
                  }
                  className="px-2 py-0.5 text-[10px] bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-md font-medium cursor-pointer"
                >
                  {tx('Net 14 Days', '១៤ ថ្ងៃ')}
                </button>
              </div>
              <textarea
                rows={2}
                required
                value={paymentTerms}
                onChange={(e) => setPaymentTerms(e.target.value)}
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            {/* Notes to Client */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-slate-700">
                {t.notesToClient}
              </label>
              <textarea
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500"
                placeholder={tx(
                  'Include Google Drive links, deliverables specifications...',
                  'បញ្ចូលតំណ Google Drive ឬលក្ខខណ្ឌការងារបន្ថែម...'
                )}
              />
            </div>
          </div>

          {/* Template Style Choice */}
          <div className="pt-2">
            <label className="block text-xs font-bold text-slate-700 mb-2 flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-indigo-600" />
              <span>{tx('Document Design Template', 'គំរូរចនាឯកសារ')}</span>
            </label>
            <div className="grid grid-cols-3 gap-3">
              {(['creator', 'minimal', 'professional'] as TemplateStyle[]).map(
                (style) => (
                  <button
                    key={style}
                    type="button"
                    onClick={() => setTemplateStyle(style)}
                    className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                      templateStyle === style
                        ? 'border-indigo-600 bg-indigo-50/50 ring-2 ring-indigo-500/20 shadow-xs'
                        : 'border-slate-200 hover:border-slate-300 bg-white'
                    }`}
                  >
                    <div className="text-xs font-bold capitalize text-slate-900">
                      {style === 'creator'
                        ? tx('Creator', 'អ្នកបង្កើតមាតិកា')
                        : style === 'minimal'
                        ? tx('Minimal', 'សាមញ្ញ')
                        : tx('Professional', 'វិជ្ជាជីវៈ')}
                    </div>
                    <p className="text-[10px] text-slate-500 mt-0.5">
                      {style === 'creator' && tx('Modern with social badges & hero tone', 'ទំនើប មានតំណបណ្តាញសង្គម')}
                      {style === 'minimal' && tx('Clean, typography-focused layout', 'ស្អាត ផ្តោតលើអក្សរច្បាស់លាស់')}
                      {style === 'professional' && tx('Corporate border grid for agencies', 'ប្លង់ផ្លូវការសម្រាប់ក្រុមហ៊ុន')}
                    </p>
                  </button>
                )
              )}
            </div>
          </div>
        </div>

        {/* Bottom Save bar */}
        <div className="flex items-center justify-end gap-3 pt-4">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-200/60 rounded-xl transition-colors cursor-pointer"
          >
            {t.cancel}
          </button>
          <button
            type="submit"
            className="px-6 py-2.5 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl shadow-md hover:shadow-lg transition-all active:scale-95 cursor-pointer"
          >
            {initialQuote
              ? t.saveChanges
              : tx('Save & Preview Quotation', 'រក្សាទុក និងមើលសម្រង់តម្លៃ')}
          </button>
        </div>
      </form>

      {/* Reusable Service Picker Modal */}
      <Modal
        isOpen={isServicePickerOpen}
        onClose={() => setIsServicePickerOpen(false)}
        title={t.addFromServices}
        subtitle={tx('Click any item to add directly to this quotation', 'ចុចលើសេវាកម្មណាមួយដើម្បីបន្ថែមទៅសម្រង់តម្លៃនេះ')}
        maxWidth="xl"
      >
        <div className="space-y-2">
          {services.length === 0 ? (
            <div className="text-center py-8 text-xs text-slate-500">
              {tx(
                'No reusable services found. Create some in the Services tab!',
                'មិនទាន់មានសេវាកម្មនៅឡើយទេ។ សូមបង្កើតក្នុងផ្ទាំង សេវាកម្ម!'
              )}
            </div>
          ) : (
            services.map((srv) => (
              <div
                key={srv.id}
                onClick={() => handleSelectServiceFromLibrary(srv)}
                className="p-3 rounded-xl border border-slate-200 hover:border-indigo-400 hover:bg-indigo-50/50 transition-all cursor-pointer flex items-center justify-between group"
              >
                <div>
                  <div className="text-xs font-bold text-slate-900 group-hover:text-indigo-700">
                    {srv.name}
                  </div>
                  {srv.description && (
                    <p className="text-[11px] text-slate-500 line-clamp-1 mt-0.5">
                      {srv.description}
                    </p>
                  )}
                  {srv.category && (
                    <span className="inline-block mt-1 text-[10px] font-semibold bg-slate-100 text-slate-600 px-2 py-0.5 rounded-md">
                      {srv.category}
                    </span>
                  )}
                </div>
                <div className="text-right shrink-0 ml-4">
                  <span className="text-sm font-black font-mono text-slate-900 group-hover:text-indigo-700">
                    ${srv.defaultPrice}
                  </span>
                  <div className="text-[10px] text-slate-400">
                    {Math.round(srv.defaultPrice * (business.khrExchangeRate || 4100)).toLocaleString()} ៛
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </Modal>
    </div>
  );
};
