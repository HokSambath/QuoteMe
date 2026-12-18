import React, { useState, useEffect } from 'react';
import { Business, Language, TemplateStyle } from '../../types';
import { db } from '../../services/db';
import { translations } from '../../services/i18n';
import { KhqrBadge } from '../common/KhqrBadge';
import { ConfirmModal } from '../common/ConfirmModal';
import {
  Building2,
  QrCode,
  CreditCard,
  DollarSign,
  Palette,
  Save,
  Check,
  RefreshCw,
  Download,
  Share2,
  Globe,
  ExternalLink,
} from 'lucide-react';

interface SettingsViewProps {
  business: Business;
  lang: Language;
  onUpdateBusiness: (business: Business) => void;
  onResetData: () => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({
  business: initialBusiness,
  lang,
  onUpdateBusiness,
  onResetData,
}) => {
  const t = translations[lang];
  const [formData, setFormData] = useState<Business>({
    ...initialBusiness,
    bankAccount: initialBusiness.bankAccount || initialBusiness.paymentDetails || {
      bankName: 'ABA Bank',
      accountName: '',
      accountNumber: '',
    },
  });
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [isResetModalOpen, setIsResetModalOpen] = useState(false);

  useEffect(() => {
    setFormData({
      ...initialBusiness,
      bankAccount: initialBusiness.bankAccount || initialBusiness.paymentDetails || {
        bankName: 'ABA Bank',
        accountName: '',
        accountNumber: '',
      },
    });
  }, [initialBusiness]);

  const handleChange = (field: keyof Business, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleBankChange = (field: string, value: any) => {
    setFormData((prev) => ({
      ...prev,
      bankAccount: {
        bankName: 'ABA Bank',
        accountName: '',
        accountNumber: '',
        ...prev.bankAccount,
        [field]: value,
      },
    }));
  };

  const handleSocialChange = (platform: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      socialLinks: {
        ...prev.socialLinks,
        [platform]: value,
      },
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const updated = db.updateBusinessProfile({
      ...formData,
      paymentDetails: {
        ...formData.paymentDetails,
        ...formData.bankAccount,
      },
    });
    onUpdateBusiness(updated);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2500);
  };

  const handleExportData = () => {
    const dataStr = db.exportDatabaseJSON();
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `quoteme-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-16">
      {/* Top Banner */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-900">{t.settings}</h2>
          <p className="text-xs text-slate-500">
            Configure your creator profile, Cambodian KHQR payments, and defaults
          </p>
        </div>

        {savedSuccess && (
          <div className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-100 text-emerald-800 rounded-xl text-xs font-bold animate-in fade-in duration-200">
            <Check className="w-4 h-4" />
            <span>Profile Saved!</span>
          </div>
        )}
      </div>

      {/* Developer Information Card (Scraped from hoksambath.com) */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white p-5 rounded-2xl border border-slate-800 shadow-md">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-700 flex items-center justify-center text-white font-black text-lg shadow-md border border-white/20">
              HS
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-base font-black tracking-tight text-white">
                  Hok Sambath
                </span>
                <span className="font-kantumruy text-xs text-indigo-300">
                  (ហុក សម្បត្តិ)
                </span>
                <span className="px-2 py-0.5 text-[10px] font-bold bg-indigo-500/30 text-indigo-200 rounded-md border border-indigo-400/30">
                  Developer & Creator
                </span>
              </div>
              <p className="text-xs text-slate-300 mt-0.5">
                Digital Marketer, Video Director & Tech Reviewer • Based in Phnom Penh
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <a
              href="https://hoksambath.com"
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold transition-all shadow-xs flex items-center gap-1.5"
            >
              <span>hoksambath.com</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <a
              href="https://t.me/hoksambath"
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 bg-white/10 hover:bg-white/20 text-white rounded-xl text-xs font-bold transition-all flex items-center gap-1.5"
            >
              <span>Telegram</span>
            </a>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Section 1: Creator & Brand Profile */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
            <Building2 className="w-4 h-4 text-indigo-600" />
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
              1. Creator / Agency Profile
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Business / Creator Name (English) *
              </label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => handleChange('name', e.target.value)}
                placeholder="e.g. B-win Tech"
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Khmer Business Name (ឈ្មោះជាភាសាខ្មែរ)
              </label>
              <input
                type="text"
                value={formData.khmerName || ''}
                onChange={(e) => handleChange('khmerName', e.target.value)}
                placeholder="e.g. ហុក សម្បត្តិ - B-win Tech"
                className="w-full px-3 py-2 text-xs font-kantumruy border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Tagline / Specialty
              </label>
              <input
                type="text"
                value={formData.tagline || ''}
                onChange={(e) => handleChange('tagline', e.target.value)}
                placeholder="e.g. Turning Ideas into Visual Stories"
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Owner / Representative *
              </label>
              <input
                type="text"
                required
                value={formData.ownerName}
                onChange={(e) => handleChange('ownerName', e.target.value)}
                placeholder="e.g. Hok Sambath"
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Official Email
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => handleChange('email', e.target.value)}
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Phone Number (Cambodia) *
              </label>
              <input
                type="text"
                required
                value={formData.phone}
                onChange={(e) => handleChange('phone', e.target.value)}
                className="w-full px-3 py-2 text-xs font-mono border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Studio / Office Address
              </label>
              <input
                type="text"
                value={formData.address}
                onChange={(e) => handleChange('address', e.target.value)}
                placeholder="e.g. Street 2004, Sen Sok, Phnom Penh"
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>

          {/* Social Links */}
          <div className="pt-2">
            <label className="block text-xs font-bold text-slate-700 mb-2">
              Social Channels (Displayed on Creator template)
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <span className="text-[11px] text-slate-500 mb-1 block">Telegram</span>
                <input
                  type="text"
                  value={formData.socialLinks?.telegram || ''}
                  onChange={(e) => handleSocialChange('telegram', e.target.value)}
                  placeholder="@sophy_visuals"
                  className="w-full px-3 py-1.5 text-xs border border-slate-300 rounded-lg"
                />
              </div>
              <div>
                <span className="text-[11px] text-slate-500 mb-1 block">TikTok</span>
                <input
                  type="text"
                  value={formData.socialLinks?.tiktok || ''}
                  onChange={(e) => handleSocialChange('tiktok', e.target.value)}
                  placeholder="@sophyvisuals"
                  className="w-full px-3 py-1.5 text-xs border border-slate-300 rounded-lg"
                />
              </div>
              <div>
                <span className="text-[11px] text-slate-500 mb-1 block">Instagram</span>
                <input
                  type="text"
                  value={formData.socialLinks?.instagram || ''}
                  onChange={(e) => handleSocialChange('instagram', e.target.value)}
                  placeholder="@sophy.visuals"
                  className="w-full px-3 py-1.5 text-xs border border-slate-300 rounded-lg"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Section 2: KHQR & Cambodian Bank Payment */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2">
              <QrCode className="w-4 h-4 text-emerald-600" />
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
                2. KHQR & Cambodian Bank Integration
              </h3>
            </div>
            <span className="text-[10px] font-bold bg-emerald-100 text-emerald-800 px-2.5 py-0.5 rounded-md">
              National Bank of Cambodia Standard
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Form inputs */}
            <div className="lg:col-span-8 space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Primary Bank Name *
                  </label>
                  <select
                    value={formData.bankAccount?.bankName || 'ABA Bank'}
                    onChange={(e) => handleBankChange('bankName', e.target.value)}
                    className="w-full px-3 py-2 text-xs font-semibold border border-slate-300 rounded-xl bg-white"
                  >
                    <option value="ABA Bank">ABA Bank (Advanced Bank of Asia)</option>
                    <option value="ACLEDA Bank">ACLEDA Bank Plc.</option>
                    <option value="Wing Bank">Wing Bank</option>
                    <option value="Canadia Bank">Canadia Bank</option>
                    <option value="Sathapana Bank">Sathapana Bank</option>
                    <option value="Chip Mong Bank">Chip Mong Bank</option>
                    <option value="Other Bank">Other Bank</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Account Holder Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.bankAccount?.accountName || ''}
                    onChange={(e) => handleBankChange('accountName', e.target.value)}
                    placeholder="e.g. SOPHY CHAN"
                    className="w-full px-3 py-2 text-xs font-bold uppercase border border-slate-300 rounded-xl"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Account Number *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.bankAccount?.accountNumber || ''}
                    onChange={(e) => handleBankChange('accountNumber', e.target.value)}
                    placeholder="e.g. 001 234 567"
                    className="w-full px-3 py-2 text-xs font-mono font-bold border border-slate-300 rounded-xl"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Account Currency
                  </label>
                  <select
                    value={formData.bankAccount?.currency || 'USD'}
                    onChange={(e) => handleBankChange('currency', e.target.value)}
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl bg-white"
                  >
                    <option value="USD">USD (US Dollar)</option>
                    <option value="KHR">KHR (Khmer Riel)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Bakong / KHQR String Payload (Auto-generated or custom Bakong ID)
                </label>
                <input
                  type="text"
                  value={formData.bankAccount?.qrString || ''}
                  onChange={(e) => handleBankChange('qrString', e.target.value)}
                  placeholder="e.g. sophy_chan@ababank or 000201010211..."
                  className="w-full px-3 py-2 text-xs font-mono border border-slate-300 rounded-xl"
                />
                <p className="text-[11px] text-slate-400 mt-1">
                  Your clients in Cambodia can scan this directly in any banking app (ABA, ACLEDA, Wing, Sathapana, etc.)
                </p>
              </div>
            </div>

            {/* Live QR Preview Box */}
            <div className="lg:col-span-4 flex flex-col items-center p-4 bg-slate-50 border border-slate-200 rounded-2xl">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-3">
                Document QR Preview
              </span>
              <KhqrBadge
                payload={formData.bankAccount?.qrString || formData.bankAccount?.accountNumber || ''}
                bankName={formData.bankAccount?.bankName || 'ABA Bank'}
                accountName={formData.bankAccount?.accountName || 'CREATOR'}
                accountNumber={formData.bankAccount?.accountNumber || '000 000 000'}
                size={140}
              />
            </div>
          </div>
        </div>

        {/* Section 3: Currency, Exchange Rate & Defaults */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
            <DollarSign className="w-4 h-4 text-indigo-600" />
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
              3. Currency & Exchange Rate
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Default Currency
              </label>
              <select
                value={formData.defaultCurrency}
                onChange={(e) => handleChange('defaultCurrency', e.target.value)}
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl bg-white"
              >
                <option value="USD">USD ($) - Standard</option>
                <option value="KHR">KHR (៛) - Khmer Riel</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                USD to KHR Exchange Rate *
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  min="3800"
                  max="4500"
                  step="10"
                  required
                  value={formData.khrExchangeRate}
                  onChange={(e) => handleChange('khrExchangeRate', Number(e.target.value))}
                  className="w-full px-3 py-2 text-xs font-mono font-bold border border-slate-300 rounded-xl"
                />
                <span className="text-xs font-mono text-slate-500 shrink-0">៛ / $1</span>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Default VAT / Tax (%)
              </label>
              <input
                type="number"
                min="0"
                max="100"
                value={formData.taxPercentage || 0}
                onChange={(e) => handleChange('taxPercentage', Number(e.target.value))}
                className="w-full px-3 py-2 text-xs font-mono border border-slate-300 rounded-xl"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Default Payment Terms
              </label>
              <input
                type="text"
                value={formData.defaultPaymentTerms}
                onChange={(e) => handleChange('defaultPaymentTerms', e.target.value)}
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Default Template Style
              </label>
              <select
                value={formData.defaultTemplate}
                onChange={(e) => handleChange('defaultTemplate', e.target.value as TemplateStyle)}
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl bg-white capitalize"
              >
                <option value="creator">Creator (Modern Hero)</option>
                <option value="minimal">Minimal (Clean Typography)</option>
                <option value="professional">Professional (Agency Grid)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Section 4: Document Numbering & Prefixes */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
            <Palette className="w-4 h-4 text-indigo-600" />
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
              4. Document Numbering & Prefixes
            </h3>
          </div>

          <p className="text-xs text-slate-500">
            Customize the sequential numbering prefixes for your quotations and invoices. Numbers will automatically increment (e.g. 001, 002, 003).
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Quotation Prefix *
              </label>
              <input
                type="text"
                required
                value={formData.quotationPrefix || 'QUO-2026-'}
                onChange={(e) => handleChange('quotationPrefix', e.target.value)}
                placeholder="QUO-2026-"
                className="w-full px-3 py-2 text-xs font-mono font-bold border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500"
              />
              <span className="text-[11px] text-slate-500 mt-1 block">
                Next generated quote example: <strong className="text-indigo-600 font-mono">{formData.quotationPrefix || 'QUO-2026-'}003</strong>
              </span>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Invoice Prefix *
              </label>
              <input
                type="text"
                required
                value={formData.invoicePrefix || 'INV-2026-'}
                onChange={(e) => handleChange('invoicePrefix', e.target.value)}
                placeholder="INV-2026-"
                className="w-full px-3 py-2 text-xs font-mono font-bold border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500"
              />
              <span className="text-[11px] text-slate-500 mt-1 block">
                Next generated invoice example: <strong className="text-indigo-600 font-mono">{formData.invoicePrefix || 'INV-2026-'}003</strong>
              </span>
            </div>
          </div>
        </div>

        {/* Save button */}
        <div className="flex items-center justify-between pt-2">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleExportData}
              className="px-3.5 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-xl transition-colors flex items-center gap-1.5 shadow-xs"
            >
              <Download className="w-3.5 h-3.5 text-slate-500" />
              <span>Export Database Backup (JSON)</span>
            </button>

            <button
              type="button"
              onClick={() => setIsResetModalOpen(true)}
              className="px-3.5 py-2 text-xs font-semibold text-rose-600 hover:bg-rose-50 rounded-xl transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Reset Demo Data</span>
            </button>
          </div>

          <button
            type="submit"
            className="px-6 py-2.5 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl shadow-md transition-all active:scale-95 flex items-center gap-1.5 cursor-pointer"
          >
            <Save className="w-4 h-4" />
            <span>{t.saveChanges}</span>
          </button>
        </div>
      </form>

      <ConfirmModal
        isOpen={isResetModalOpen}
        onClose={() => setIsResetModalOpen(false)}
        onConfirm={() => {
          onResetData();
        }}
        title="Reset Demo Data"
        message="Reset all quotations, invoices, payments, clients, and business settings back to the clean sample dataset?"
        confirmLabel="Reset Data"
        variant="warning"
      />
    </div>
  );
};
