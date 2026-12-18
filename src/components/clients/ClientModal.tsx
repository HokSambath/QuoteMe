import React, { useState, useEffect } from 'react';
import { Client, Language } from '../../types';
import { db } from '../../services/db';
import { translations, pickLang } from '../../services/i18n';
import { Modal } from '../common/Modal';

interface ClientModalProps {
  isOpen: boolean;
  onClose: () => void;
  client?: Client;
  lang: Language;
  onSaved: (client: Client) => void;
}

export const ClientModal: React.FC<ClientModalProps> = ({
  isOpen,
  onClose,
  client,
  lang,
  onSaved,
}) => {
  const t = translations[lang];

  const [name, setName] = useState(client?.name || '');
  const [company, setCompany] = useState(client?.company || '');
  const [contactPerson, setContactPerson] = useState(client?.contactPerson || '');
  const [email, setEmail] = useState(client?.email || '');
  const [phone, setPhone] = useState(client?.phone || '+855 ');
  const [address, setAddress] = useState(client?.address || '');
  const [cityProvince, setCityProvince] = useState(client?.cityProvince || 'Phnom Penh');
  const [notes, setNotes] = useState(client?.notes || '');

  useEffect(() => {
    if (!isOpen) return;
    setName(client?.name || '');
    setCompany(client?.company || '');
    setContactPerson(client?.contactPerson || '');
    setEmail(client?.email || '');
    setPhone(client?.phone || '+855 ');
    setAddress(client?.address || '');
    setCityProvince(client?.cityProvince || 'Phnom Penh');
    setNotes(client?.notes || '');
  }, [isOpen, client]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    if (client) {
      const updated = db.updateClient(client.id, {
        name: name.trim(),
        company: company.trim() || undefined,
        contactPerson: contactPerson.trim() || undefined,
        email: email.trim(),
        phone: phone.trim(),
        address: address.trim() || undefined,
        cityProvince,
        notes: notes.trim() || undefined,
      });
      onSaved(updated);
    } else {
      const created = db.createClient({
        name: name.trim(),
        company: company.trim() || undefined,
        contactPerson: contactPerson.trim() || undefined,
        email: email.trim(),
        phone: phone.trim(),
        address: address.trim() || undefined,
        cityProvince,
        notes: notes.trim() || undefined,
      });
      onSaved(created);
    }
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={client ? pickLang(lang, 'Edit Client', 'កែសម្រួលព័ត៌មានអតិថិជន') : t.newClient}
      subtitle={pickLang(
        lang,
        'Save corporate or individual client details for fast quotation reuse',
        'រក្សាទុកព័ត៌មានអតិថិជនក្រុមហ៊ុន ឬបុគ្គល ដើម្បីប្រើឡើងវិញបានរហ័ស'
      )}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              {pickLang(lang, 'Client / Organization Name *', 'ឈ្មោះអតិថិជន ឬស្ថាប័ន *')}
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={pickLang(lang, 'e.g. Smart Axiata Co., Ltd.', 'ឧ. Smart Axiata Co., Ltd.')}
              className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              {pickLang(lang, 'Brand / Company Name', 'ឈ្មោះម៉ាកយីហោ / ក្រុមហ៊ុន')}
            </label>
            <input
              type="text"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              placeholder={pickLang(lang, 'e.g. Smart Telecom', 'ឧ. Smart Telecom')}
              className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              {pickLang(lang, 'Contact Person / Representative', 'អ្នកទំនាក់ទំនង / តំណាង')}
            </label>
            <input
              type="text"
              value={contactPerson}
              onChange={(e) => setContactPerson(e.target.value)}
              placeholder={pickLang(lang, 'e.g. Mengleang Vong (Marketing)', 'ឧ. ម៉េងលាង វង្ស (ផ្នែកទីផ្សារ)')}
              className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              {pickLang(lang, 'Email Address', 'អាសយដ្ឋានអ៊ីមែល')}
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="marketing@client.com.kh"
              className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              {pickLang(lang, 'Phone Number (Cambodia) *', 'លេខទូរស័ព្ទ (កម្ពុជា) *')}
            </label>
            <input
              type="text"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+855 12 345 678"
              className="w-full px-3 py-2 text-xs font-mono border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              {pickLang(lang, 'City / Province', 'រាជធានី / ខេត្ត')}
            </label>
            <select
              value={cityProvince}
              onChange={(e) => setCityProvince(e.target.value)}
              className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl bg-white"
            >
              <option value="Phnom Penh">Phnom Penh (រាជធានីភ្នំពេញ)</option>
              <option value="Siem Reap">Siem Reap (ខេត្តសៀមរាប)</option>
              <option value="Battambang">Battambang (ខេត្តបាត់ដំបង)</option>
              <option value="Preah Sihanouk">Preah Sihanouk (ខេត្តព្រះសីហនុ)</option>
              <option value="Kampot">Kampot (ខេត្តកំពត)</option>
              <option value="Kandal">Kandal (ខេត្តកណ្តាល)</option>
              <option value="Other Province">Other Province (ខេត្តផ្សេងៗ)</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">
            {pickLang(lang, 'Street Address / Building', 'អាសយដ្ឋានផ្លូវ / អគារ')}
          </label>
          <input
            type="text"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder={pickLang(
              lang,
              'e.g. St. 51 corner 302, Sangkat BKK1, Khan Chamkarmon',
              'ឧ. ផ្លូវ ៥១ កែង ៣០២ សង្កាត់បឹងកេងកង១ ខណ្ឌបឹងកេងកង'
            )}
            className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">
            {pickLang(
              lang,
              'Client Internal Notes (Preferences, billing contacts)',
              'កំណត់សម្គាល់ផ្ទៃក្នុង (ចំណូលចិត្ត ឬអ្នកទំនាក់ទំនងទូទាត់)'
            )}
          </label>
          <textarea
            rows={2}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder={pickLang(
              lang,
              'e.g. Prefers Telegram invoices or weekend video production...',
              'ឧ. ចូលចិត្តទទួលវិក្កយបត្រតាម Telegram ឬថតវីដេអូចុងសប្តាហ៍...'
            )}
            className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-100">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl"
          >
            {t.cancel}
          </button>
          <button
            type="submit"
            className="px-5 py-2 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl shadow-sm"
          >
            {client ? t.saveChanges : pickLang(lang, 'Save Client', 'រក្សាទុកអតិថិជន')}
          </button>
        </div>
      </form>
    </Modal>
  );
};
