import React, { useState, useEffect } from 'react';
import { Business, Language, TemplateStyle } from '../../types';
import { db } from '../../services/db';
import { translations, pickLang } from '../../services/i18n';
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
            {pickLang(
              lang,
              'Configure your creator profile, Cambodian banking details, and defaults',
              'កំណត់ព័ត៌មានអ្នកបង្កើតមាតិកា ព័ត៌មានធនាគារកម្ពុជា និងការកំណត់លំនាំដើម'
            )}
          </p>
        </div>

        {savedSuccess && (
          <div className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-100 text-emerald-800 rounded-xl text-xs font-bold animate-in fade-in duration-200">
            <Check className="w-4 h-4" />
            <span>{pickLang(lang, 'Profile Saved!', 'បានរក្សាទុកព័ត៌មាន!')}</span>
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Section 1: Creator & Brand Profile */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
            <Building2 className="w-4 h-4 text-indigo-600" />
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
              {pickLang(lang, '1. Creator / Agency Profile', '១. ព័ត៌មានអ្នកបង្កើត / ភ្នាក់ងារ')}
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                {pickLang(lang, 'Business / Creator Name (English) *', 'ឈ្មោះអាជីវកម្ម / អ្នកបង្កើត (អង់គ្លេស) *')}
              </label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => handleChange('name', e.target.value)}
                placeholder={pickLang(lang, 'e.g. Your Studio Name', 'ឧ. ឈ្មោះស្ទូឌីយោរបស់អ្នក')}
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                {pickLang(lang, 'Khmer Business Name (ឈ្មោះជាភាសាខ្មែរ)', 'ឈ្មោះអាជីវកម្មជាភាសាខ្មែរ')}
              </label>
              <input
                type="text"
                value={formData.khmerName || ''}
                onChange={(e) => handleChange('khmerName', e.target.value)}
                placeholder="ឈ្មោះអាជីវកម្មជាភាសាខ្មែរ"
                className="w-full px-3 py-2 text-xs font-kantumruy border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                {pickLang(lang, 'Tagline / Specialty', 'ពាក្យស្លោក / ជំនាញ')}
              </label>
              <input
                type="text"
                value={formData.tagline || ''}
                onChange={(e) => handleChange('tagline', e.target.value)}
                placeholder={pickLang(lang, 'e.g. Creative Studio & Digital Production', 'ឧ. ស្ទូឌីយោច្នៃប្រឌិត និងផលិតកម្មឌីជីថល')}
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                {pickLang(lang, 'Owner / Representative *', 'ម្ចាស់អាជីវកម្ម / តំណាង *')}
              </label>
              <input
                type="text"
                required
                value={formData.ownerName}
                onChange={(e) => handleChange('ownerName', e.target.value)}
                placeholder={pickLang(lang, 'e.g. Your Full Name', 'ឧ. ឈ្មោះពេញរបស់អ្នក')}
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                {pickLang(lang, 'Official Email', 'អ៊ីមែលផ្លូវការ')}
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
                {pickLang(lang, 'Phone Number (Cambodia) *', 'លេខទូរស័ព្ទ (កម្ពុជា) *')}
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
                {pickLang(lang, 'Studio / Office Address', 'អាសយដ្ឋានស្ទូឌីយោ / ការិយាល័យ')}
              </label>
              <input
                type="text"
                value={formData.address}
                onChange={(e) => handleChange('address', e.target.value)}
                placeholder={pickLang(lang, 'e.g. Street 2004, Sen Sok, Phnom Penh', 'ឧ. ផ្លូវ ២០០៤ ខណ្ឌសែនសុខ រាជធានីភ្នំពេញ')}
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>

          {/* Social Links */}
          <div className="pt-2">
            <label className="block text-xs font-bold text-slate-700 mb-2">
              {pickLang(
                lang,
                'Social Channels (Displayed on Creator template)',
                'បណ្តាញសង្គម (បង្ហាញលើទម្រង់អ្នកបង្កើតមាតិកា)'
              )}
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <span className="text-[11px] text-slate-500 mb-1 block">Telegram</span>
                <input
                  type="text"
                  value={formData.socialLinks?.telegram || ''}
                  onChange={(e) => handleSocialChange('telegram', e.target.value)}
                  placeholder="@username"
                  className="w-full px-3 py-1.5 text-xs border border-slate-300 rounded-lg"
                />
              </div>
              <div>
                <span className="text-[11px] text-slate-500 mb-1 block">TikTok</span>
                <input
                  type="text"
                  value={formData.socialLinks?.tiktok || ''}
                  onChange={(e) => handleSocialChange('tiktok', e.target.value)}
                  placeholder="@handle"
                  className="w-full px-3 py-1.5 text-xs border border-slate-300 rounded-lg"
                />
              </div>
              <div>
                <span className="text-[11px] text-slate-500 mb-1 block">Instagram</span>
                <input
                  type="text"
                  value={formData.socialLinks?.instagram || ''}
                  onChange={(e) => handleSocialChange('instagram', e.target.value)}
                  placeholder="@handle"
                  className="w-full px-3 py-1.5 text-xs border border-slate-300 rounded-lg"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Section 2: KHQR & Cambodian Bank Payment */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3 flex-wrap gap-2">
            <div className="flex items-center gap-2">
              <QrCode className="w-4 h-4 text-emerald-600" />
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
                {pickLang(lang, '2. KHQR & Cambodian Bank Integration', '២. ព័ត៌មានធនាគារកម្ពុជា និងការទូទាត់')}
              </h3>
            </div>
            <span className="text-[10px] font-bold bg-emerald-100 text-emerald-800 px-2.5 py-0.5 rounded-md">
              {pickLang(lang, 'National Bank of Cambodia Standard', 'ស្តង់ដារធនាគារជាតិនៃកម្ពុជា')}
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Form inputs */}
            <div className="lg:col-span-8 space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {pickLang(lang, 'Primary Bank Name *', 'ឈ្មោះធនាគារចម្បង *')}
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
                    <option value="Other Bank">{pickLang(lang, 'Other Bank', 'ធនាគារផ្សេងទៀត')}</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {pickLang(lang, 'Account Holder Name *', 'ឈ្មោះម្ចាស់គណនី *')}
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.bankAccount?.accountName || ''}
                    onChange={(e) => handleBankChange('accountName', e.target.value)}
                    placeholder={pickLang(lang, 'e.g. ACCOUNT HOLDER NAME', 'ឧ. ឈ្មោះម្ចាស់គណនី')}
                    className="w-full px-3 py-2 text-xs font-bold uppercase border border-slate-300 rounded-xl"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {pickLang(lang, 'Account Number *', 'លេខគណនី *')}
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
                    {pickLang(lang, 'Account Currency', 'រូបិយប័ណ្ណគណនី')}
                  </label>
                  <select
                    value={formData.bankAccount?.currency || 'USD'}
                    onChange={(e) => handleBankChange('currency', e.target.value)}
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl bg-white"
                  >
                    <option value="USD">{pickLang(lang, 'USD (US Dollar)', 'USD (ដុល្លារអាមេរិក)')}</option>
                    <option value="KHR">{pickLang(lang, 'KHR (Khmer Riel)', 'KHR (ប្រាក់រៀលខ្មែរ)')}</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  {pickLang(
                    lang,
                    'Bakong / KHQR String Payload (Auto-generated or custom Bakong ID)',
                    'លេខសម្គាល់ Bakong / KHQR (បង្កើតស្វ័យប្រវត្តិ ឬបញ្ចូលផ្ទាល់ខ្លួន)'
                  )}
                </label>
                <input
                  type="text"
                  value={formData.bankAccount?.qrString || ''}
                  onChange={(e) => handleBankChange('qrString', e.target.value)}
                  placeholder="e.g. username@ababank or 000201010211..."
                  className="w-full px-3 py-2 text-xs font-mono border border-slate-300 rounded-xl"
                />
                <p className="text-[11px] text-slate-400 mt-1">
                  {pickLang(
                    lang,
                    'Your bank details are displayed clearly on quotations and invoices for fast transfers via ABA, ACLEDA, Wing, or Sathapana.',
                    'ព័ត៌មានធនាគាររបស់អ្នកត្រូវបានបង្ហាញយ៉ាងច្បាស់លើសម្រង់តម្លៃ និងវិក្កយបត្រ ដើម្បីផ្ទេរប្រាក់បានរហ័សតាម ABA, ACLEDA, Wing ឬស្ថាបនា។'
                  )}
                </p>
              </div>
            </div>

            {/* Live QR Preview Box */}
            <div className="lg:col-span-4 flex flex-col items-center p-4 bg-slate-50 border border-slate-200 rounded-2xl">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-3">
                {pickLang(lang, 'Payment Reference Preview', 'ការបង្ហាញគំរូធនាគារ')}
              </span>
              <KhqrBadge
                payload={formData.bankAccount?.qrString || formData.bankAccount?.accountNumber || ''}
                bankName={formData.bankAccount?.bankName || 'ABA Bank'}
                accountName={formData.bankAccount?.accountName || 'CREATOR'}
                accountNumber={formData.bankAccount?.accountNumber || '000 000 000'}
                size={140}
                lang={lang}
              />
            </div>
          </div>
        </div>

        {/* Section 3: Currency, Exchange Rate & Defaults */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
            <DollarSign className="w-4 h-4 text-indigo-600" />
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
              {pickLang(lang, '3. Currency & Exchange Rate', '៣. រូបិយប័ណ្ណ និងអត្រាប្តូរប្រាក់')}
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                {t.defaultCurrency}
              </label>
              <select
                value={formData.defaultCurrency}
                onChange={(e) => handleChange('defaultCurrency', e.target.value)}
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl bg-white"
              >
                <option value="USD">{pickLang(lang, 'USD ($) - Standard', 'USD ($) - ស្តង់ដារ')}</option>
                <option value="KHR">{pickLang(lang, 'KHR (៛) - Khmer Riel', 'KHR (៛) - ប្រាក់រៀលខ្មែរ')}</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                {pickLang(lang, 'USD to KHR Exchange Rate *', 'អត្រាប្តូរប្រាក់ USD ទៅ KHR *')}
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
                {pickLang(lang, 'Default VAT / Tax (%)', 'ពន្ធអាករ / VAT លំនាំដើម (%)')}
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
                {pickLang(lang, 'Default Payment Terms', 'លក្ខខណ្ឌទូទាត់លំនាំដើម')}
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
                {pickLang(lang, 'Default Template Style', 'ទម្រង់ឯកសារលំនាំដើម')}
              </label>
              <select
                value={formData.defaultTemplate}
                onChange={(e) => handleChange('defaultTemplate', e.target.value as TemplateStyle)}
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl bg-white"
              >
                <option value="creator">{pickLang(lang, 'Creator (Modern Hero)', 'Creator (ស្ទូឌីយោទំនើប)')}</option>
                <option value="minimal">{pickLang(lang, 'Minimal (Clean Typography)', 'Minimal (សាមញ្ញស្អាត)')}</option>
                <option value="professional">{pickLang(lang, 'Professional (Agency Grid)', 'Professional (ផ្លូវការ)')}</option>
              </select>
            </div>
          </div>
        </div>

        {/* Section 4: Document Numbering & Prefixes */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
            <Palette className="w-4 h-4 text-indigo-600" />
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
              {pickLang(lang, '4. Document Numbering & Prefixes', '៤. លេខរៀងឯកសារ និងបុព្វបទ')}
            </h3>
          </div>

          <p className="text-xs text-slate-500">
            {pickLang(
              lang,
              'Customize the sequential numbering prefixes for your quotations and invoices. Numbers will automatically increment (e.g. 001, 002, 003).',
              'កំណត់បុព្វបទលេខរៀងសម្រាប់សម្រង់តម្លៃ និងវិក្កយបត្ររបស់អ្នក។ លេខរៀងនឹងកើនឡើងដោយស្វ័យប្រវត្តិ (ឧ. 001, 002, 003)។'
            )}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                {pickLang(lang, 'Quotation Prefix *', 'បុព្វបទសម្រង់តម្លៃ *')}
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
                {pickLang(lang, 'Next generated quote example:', 'ឧទាហរណ៍លេខសម្រង់តម្លៃបន្ទាប់៖')}{' '}
                <strong className="text-indigo-600 font-mono">{formData.quotationPrefix || 'QUO-2026-'}003</strong>
              </span>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                {pickLang(lang, 'Invoice Prefix *', 'បុព្វបទវិក្កយបត្រ *')}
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
                {pickLang(lang, 'Next generated invoice example:', 'ឧទាហរណ៍លេខវិក្កយបត្របន្ទាប់៖')}{' '}
                <strong className="text-indigo-600 font-mono">{formData.invoicePrefix || 'INV-2026-'}003</strong>
              </span>
            </div>
          </div>
        </div>

        {/* Save button */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
          <div className="flex items-center gap-2 flex-wrap">
            <button
              type="button"
              onClick={handleExportData}
              className="px-3.5 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-xl transition-colors flex items-center gap-1.5 shadow-xs"
            >
              <Download className="w-3.5 h-3.5 text-slate-500" />
              <span>{pickLang(lang, 'Export Database Backup (JSON)', 'នាំចេញទិន្នន័យបម្រុងទុក (JSON)')}</span>
            </button>

            <button
              type="button"
              onClick={() => setIsResetModalOpen(true)}
              className="px-3.5 py-2 text-xs font-semibold text-rose-600 hover:bg-rose-50 rounded-xl transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>{pickLang(lang, 'Clear All Data', 'សម្អាតទិន្នន័យទាំងអស់')}</span>
            </button>
          </div>

          <button
            type="submit"
            className="px-6 py-2.5 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl shadow-md transition-all active:scale-95 flex items-center justify-center gap-1.5 cursor-pointer"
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
        title={pickLang(lang, 'Clear All Workspace Data', 'សម្អាតទិន្នន័យកន្លែងធ្វើការទាំងអស់')}
        message={pickLang(
          lang,
          'Permanently clear all quotations, invoices, payments, clients, services, and business settings to start with a completely blank workspace?',
          'លុបសម្រង់តម្លៃ វិក្កយបត្រ ការទូទាត់ អតិថិជន សេវាកម្ម និងការកំណត់អាជីវកម្មទាំងអស់ជាអចិន្ត្រៃយ៍ ដើម្បីចាប់ផ្តើមពីទទេមែនទេ?'
        )}
        confirmLabel={pickLang(lang, 'Clear All Data', 'សម្អាតទិន្នន័យទាំងអស់')}
        lang={lang}
        variant="danger"
      />
    </div>
  );
};
