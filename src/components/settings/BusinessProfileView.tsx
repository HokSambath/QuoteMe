import React, { useState } from 'react';
import {
  Business,
  Language,
} from '../../types';
import { translations, pickLang } from '../../services/i18n';
import {
  Building,
  User,
  Phone,
  Mail,
  MapPin,
  CreditCard,
  QrCode,
  Globe2,
  CheckCircle2,
  Save,
  Sparkles,
  Camera,
} from 'lucide-react';
import { KhqrBadge } from '../common/KhqrBadge';

interface BusinessProfileViewProps {
  business: Business;
  lang: Language;
  onUpdateBusiness: (updates: Business) => void;
}

export const BusinessProfileView: React.FC<BusinessProfileViewProps> = ({
  business,
  lang,
  onUpdateBusiness,
}) => {
  const t = translations[lang];
  const [formData, setFormData] = useState<Business>({
    ...business,
    bankAccount: business.bankAccount || business.paymentDetails || {
      bankName: 'ABA Bank',
      accountName: '',
      accountNumber: '',
      currency: 'USD',
    },
    socialLinks: business.socialLinks || {},
  });

  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleFieldChange = (field: keyof Business, value: any) => {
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

  const handleSocialChange = (network: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      socialLinks: {
        ...prev.socialLinks,
        [network]: value,
      },
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const updated = {
      ...formData,
      paymentDetails: {
        ...formData.paymentDetails,
        ...formData.bankAccount,
      },
    };
    onUpdateBusiness(updated);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2500);
  };

  return (
    <div className="space-y-8 pb-16">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
            {t.businessProfile}
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            {pickLang(
              lang,
              'Your brand identity, official Cambodian contact info, and ABA / ACLEDA banking credentials.',
              'អត្តសញ្ញាណម៉ាកយីហោ ព័ត៌មានទំនាក់ទំនងផ្លូវការនៅកម្ពុជា និងព័ត៌មានធនាគាររបស់អ្នក។'
            )}
          </p>
        </div>

        {savedSuccess && (
          <div className="px-3.5 py-1.5 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold flex items-center gap-1.5 animate-fade-in self-start sm:self-auto">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>{pickLang(lang, 'Profile Saved Successfully!', 'បានរក្សាទុកព័ត៌មានដោយជោគជ័យ!')}</span>
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Section 1: Brand & Identity */}
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-7 shadow-xs space-y-5">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
            <Building className="w-4 h-4 text-indigo-600" />
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900">
              {pickLang(lang, 'Brand & Creator Identity', 'អត្តសញ្ញាណម៉ាកយីហោ និងអ្នកបង្កើត')}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                {pickLang(lang, 'Studio / Creator Name *', 'ឈ្មោះស្ទូឌីយោ / អ្នកបង្កើត *')}
              </label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => handleFieldChange('name', e.target.value)}
                placeholder={pickLang(lang, 'e.g. Your Studio Name', 'ឧ. ឈ្មោះស្ទូឌីយោរបស់អ្នក')}
                className="w-full px-3.5 py-2.5 text-xs font-semibold border border-slate-300 rounded-xl"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                {pickLang(lang, 'Khmer Script Name (ឈ្មោះជាភាសាខ្មែរ)', 'ឈ្មោះជាភាសាខ្មែរ')}
              </label>
              <input
                type="text"
                value={formData.khmerName || ''}
                onChange={(e) => handleFieldChange('khmerName', e.target.value)}
                placeholder="ឈ្មោះអាជីវកម្មជាភាសាខ្មែរ"
                className="w-full px-3.5 py-2.5 text-xs font-kantumruy font-semibold border border-slate-300 rounded-xl"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                {pickLang(lang, 'Owner / Representative *', 'ម្ចាស់អាជីវកម្ម / តំណាង *')}
              </label>
              <input
                type="text"
                required
                value={formData.ownerName}
                onChange={(e) => handleFieldChange('ownerName', e.target.value)}
                placeholder={pickLang(lang, 'e.g. Your Full Name', 'ឧ. ឈ្មោះពេញរបស់អ្នក')}
                className="w-full px-3.5 py-2.5 text-xs font-semibold border border-slate-300 rounded-xl"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                {pickLang(lang, 'Logo URL', 'តំណភ្ជាប់រូបសញ្ញា (Logo URL)')}
              </label>
              <input
                type="url"
                value={formData.logoUrl || ''}
                onChange={(e) => handleFieldChange('logoUrl', e.target.value)}
                placeholder="https://.../logo.png"
                className="w-full px-3.5 py-2.5 text-xs font-mono border border-slate-300 rounded-xl"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                {pickLang(lang, 'Tagline / Bio', 'ពាក្យស្លោក / ការពិពណ៌នាខ្លី')}
              </label>
              <input
                type="text"
                value={formData.tagline || ''}
                onChange={(e) => handleFieldChange('tagline', e.target.value)}
                placeholder={pickLang(
                  lang,
                  'e.g. Creative Video Production & Tech Reviews in Phnom Penh',
                  'ឧ. ផលិតកម្មវីដេអូច្នៃប្រឌិត និងពិនិត្យបច្ចេកវិទ្យានៅភ្នំពេញ'
                )}
                className="w-full px-3.5 py-2.5 text-xs border border-slate-300 rounded-xl"
              />
            </div>
          </div>
        </div>

        {/* Section 2: Contact & Location */}
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-7 shadow-xs space-y-5">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
            <MapPin className="w-4 h-4 text-indigo-600" />
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900">
              {pickLang(lang, 'Contact & Official Location in Cambodia', 'ព័ត៌មានទំនាក់ទំនង និងទីតាំងផ្លូវការនៅកម្ពុជា')}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                {pickLang(lang, 'Official Email *', 'អ៊ីមែលផ្លូវការ *')}
              </label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => handleFieldChange('email', e.target.value)}
                placeholder="contact@studio.com.kh"
                className="w-full px-3.5 py-2.5 text-xs font-medium border border-slate-300 rounded-xl"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                {pickLang(lang, 'Cambodian Phone / Telegram *', 'លេខទូរស័ព្ទកម្ពុជា / Telegram *')}
              </label>
              <input
                type="text"
                required
                value={formData.phone}
                onChange={(e) => handleFieldChange('phone', e.target.value)}
                placeholder="+855 12 345 678"
                className="w-full px-3.5 py-2.5 text-xs font-mono font-semibold border border-slate-300 rounded-xl"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                {pickLang(lang, 'Physical Street Address', 'អាសយដ្ឋានផ្លូវ / សង្កាត់')}
              </label>
              <input
                type="text"
                value={formData.address}
                onChange={(e) => handleFieldChange('address', e.target.value)}
                placeholder={pickLang(lang, 'Street 2004, Sangkat Teuk Thla', 'ផ្លូវ ២០០៤ សង្កាត់ទឹកថ្លា')}
                className="w-full px-3.5 py-2.5 text-xs border border-slate-300 rounded-xl"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                {pickLang(lang, 'City / Province', 'រាជធានី / ខេត្ត')}
              </label>
              <input
                type="text"
                value={formData.province}
                onChange={(e) => handleFieldChange('province', e.target.value)}
                placeholder={pickLang(lang, 'Phnom Penh', 'ភ្នំពេញ')}
                className="w-full px-3.5 py-2.5 text-xs border border-slate-300 rounded-xl"
              />
            </div>
          </div>
        </div>

        {/* Section 3: Bank Account & KHQR Setup */}
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-7 shadow-xs space-y-5">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
            <CreditCard className="w-4 h-4 text-emerald-600" />
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900">
              {pickLang(
                lang,
                'Cambodian Banking & Payment Configuration',
                'ការកំណត់ព័ត៌មានធនាគារ និងការទូទាត់នៅកម្ពុជា'
              )}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-7 space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  {pickLang(lang, 'Primary Bank *', 'ធនាគារចម្បង *')}
                </label>
                <select
                  value={formData.bankAccount?.bankName || 'ABA Bank'}
                  onChange={(e) => handleBankChange('bankName', e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs font-bold border border-slate-300 rounded-xl bg-white"
                >
                  <option value="ABA Bank">ABA Bank</option>
                  <option value="ACLEDA Bank">ACLEDA Bank</option>
                  <option value="Wing Bank">Wing Bank</option>
                  <option value="Canadia Bank">Canadia Bank</option>
                  <option value="Bakong KHQR">Bakong KHQR Standard</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  {pickLang(lang, 'Bank Account Name (as registered) *', 'ឈ្មោះម្ចាស់គណនីធនាគារ *')}
                </label>
                <input
                  type="text"
                  required
                  value={formData.bankAccount?.accountName || ''}
                  onChange={(e) => handleBankChange('accountName', e.target.value.toUpperCase())}
                  placeholder={pickLang(lang, 'e.g. ACCOUNT HOLDER NAME', 'ឧ. ឈ្មោះម្ចាស់គណនី')}
                  className="w-full px-3.5 py-2.5 text-xs font-bold uppercase border border-slate-300 rounded-xl"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  {pickLang(lang, 'Account Number *', 'លេខគណនី *')}
                </label>
                <input
                  type="text"
                  required
                  value={formData.bankAccount?.accountNumber || ''}
                  onChange={(e) => handleBankChange('accountNumber', e.target.value)}
                  placeholder="e.g. 001 234 567"
                  className="w-full px-3.5 py-2.5 text-xs font-mono font-bold border border-slate-300 rounded-xl"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  {pickLang(lang, 'Bakong ID or Custom QR Payload (Optional)', 'លេខសម្គាល់ Bakong ឬទិន្នន័យ QR (បើមាន)')}
                </label>
                <input
                  type="text"
                  value={formData.bankAccount?.qrString || ''}
                  onChange={(e) => handleBankChange('qrString', e.target.value)}
                  placeholder="e.g. username@ababank or 000201010211..."
                  className="w-full px-3.5 py-2.5 text-xs font-mono border border-slate-300 rounded-xl"
                />
              </div>
            </div>

            {/* Live KHQR preview */}
            <div className="md:col-span-5 flex flex-col items-center justify-center p-5 bg-slate-50 border border-slate-200 rounded-2xl">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-2">
                {pickLang(lang, 'Live Payment Reference Preview', 'ការបង្ហាញគំរូធនាគារ')}
              </span>
              <KhqrBadge
                bankName={formData.bankAccount?.bankName || 'ABA Bank'}
                accountName={formData.bankAccount?.accountName || 'CREATOR'}
                accountNumber={formData.bankAccount?.accountNumber || '000 000 000'}
                amount={500}
                size={140}
                lang={lang}
              />
              <span className="text-[10px] text-slate-400 mt-2 text-center">
                {pickLang(
                  lang,
                  'Displays your primary Cambodian banking info cleanly',
                  'បង្ហាញព័ត៌មានធនាគារកម្ពុជាចម្បងរបស់អ្នកយ៉ាងច្បាស់លាស់'
                )}
              </span>
            </div>
          </div>
        </div>

        {/* Section 4: Social Media Channels */}
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-7 shadow-xs space-y-5">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
            <Globe2 className="w-4 h-4 text-indigo-600" />
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900">
              {pickLang(lang, 'Social Media & Portfolio Channels', 'បណ្តាញសង្គម និងគេហទំព័រស្នាដៃ')}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                {pickLang(lang, 'Telegram Channel / Username', 'ឆានែល / ឈ្មោះគណនី Telegram')}
              </label>
              <input
                type="text"
                value={formData.socialLinks?.telegram || ''}
                onChange={(e) => handleSocialChange('telegram', e.target.value)}
                placeholder="@username"
                className="w-full px-3.5 py-2.5 text-xs border border-slate-300 rounded-xl"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                {pickLang(lang, 'TikTok Handle', 'គណនី TikTok')}
              </label>
              <input
                type="text"
                value={formData.socialLinks?.tiktok || ''}
                onChange={(e) => handleSocialChange('tiktok', e.target.value)}
                placeholder="@creator"
                className="w-full px-3.5 py-2.5 text-xs border border-slate-300 rounded-xl"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                {pickLang(lang, 'YouTube Channel', 'ឆានែល YouTube')}
              </label>
              <input
                type="text"
                value={formData.socialLinks?.youtube || ''}
                onChange={(e) => handleSocialChange('youtube', e.target.value)}
                placeholder="@channel"
                className="w-full px-3.5 py-2.5 text-xs border border-slate-300 rounded-xl"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                {pickLang(lang, 'Facebook Page', 'ទំព័រ Facebook')}
              </label>
              <input
                type="text"
                value={formData.socialLinks?.facebook || ''}
                onChange={(e) => handleSocialChange('facebook', e.target.value)}
                placeholder="fb.com/page"
                className="w-full px-3.5 py-2.5 text-xs border border-slate-300 rounded-xl"
              />
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <div className="flex justify-end pt-2">
          <button
            type="submit"
            className="px-6 py-3 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl shadow-sm shadow-indigo-200 transition-all flex items-center gap-2 active:scale-95"
          >
            <Save className="w-4 h-4" />
            <span>{pickLang(lang, 'Save Profile Changes', 'រក្សាទុកព័ត៌មានអាជីវកម្ម')}</span>
          </button>
        </div>
      </form>
    </div>
  );
};
