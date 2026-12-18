import React, { useState, useEffect } from 'react';
import { Client, Language } from '../../types';
import { db } from '../../services/db';
import { translations } from '../../services/i18n';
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
      title={client ? 'Edit Client' : t.newClient}
      subtitle="Save corporate or individual client details for fast quotation reuse"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Client / Organization Name *
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Smart Axiata Co., Ltd."
              className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Brand / Company Name
            </label>
            <input
              type="text"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              placeholder="e.g. Smart Telecom"
              className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Contact Person / Representative
            </label>
            <input
              type="text"
              value={contactPerson}
              onChange={(e) => setContactPerson(e.target.value)}
              placeholder="e.g. Mengleang Vong (Marketing)"
              className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Email Address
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
              Phone Number (Cambodia) *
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
              City / Province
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
            Street Address / Building
          </label>
          <input
            type="text"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="e.g. St. 51 corner 302, Sangkat BKK1, Khan Chamkarmon"
            className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">
            Client Internal Notes (Preferences, billing contacts)
          </label>
          <textarea
            rows={2}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="e.g. Prefers Telegram invoices or weekend video production..."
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
            {client ? t.saveChanges : 'Save Client'}
          </button>
        </div>
      </form>
    </Modal>
  );
};
