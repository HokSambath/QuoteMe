import React, { useState, useEffect } from 'react';
import { Service, Language, Business } from '../../types';
import { db } from '../../services/db';
import { translations } from '../../services/i18n';
import { Modal } from '../common/Modal';

interface ServiceModalProps {
  isOpen: boolean;
  onClose: () => void;
  service?: Service;
  business: Business;
  lang: Language;
  onSaved: (service: Service) => void;
}

export const ServiceModal: React.FC<ServiceModalProps> = ({
  isOpen,
  onClose,
  service,
  business,
  lang,
  onSaved,
}) => {
  const t = translations[lang];

  const [name, setName] = useState(service?.name || '');
  const [description, setDescription] = useState(service?.description || '');
  const [defaultPrice, setDefaultPrice] = useState<number>(service?.defaultPrice || 100);
  const [category, setCategory] = useState(service?.category || 'Video Production');
  const [turnaroundTime, setTurnaroundTime] = useState(service?.turnaroundTime || '3-5 business days');

  useEffect(() => {
    if (!isOpen) return;
    setName(service?.name || '');
    setDescription(service?.description || '');
    setDefaultPrice(service?.defaultPrice ?? 100);
    setCategory(service?.category || 'Video Production');
    setTurnaroundTime(service?.turnaroundTime || '3-5 business days');
  }, [isOpen, service]);

  const categories = [
    'Video Production',
    'Photography',
    'Social Media',
    'Graphic Design',
    'Influencer / Sponsorship',
    'Consulting & Strategy',
    'Other Service',
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    if (service) {
      const updated = db.updateService(service.id, {
        name: name.trim(),
        description: description.trim() || undefined,
        defaultPrice: Number(defaultPrice),
        category,
        turnaroundTime: turnaroundTime.trim() || undefined,
      });
      onSaved(updated);
    } else {
      const created = db.createService({
        name: name.trim(),
        description: description.trim() || undefined,
        defaultPrice: Number(defaultPrice),
        currency: business.defaultCurrency,
        category,
        turnaroundTime: turnaroundTime.trim() || undefined,
      });
      onSaved(created);
    }
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={service ? 'Edit Package / Service' : t.newService}
      subtitle="Save repeatable creator deliverables to insert into quotations in 1 click"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">
            Service or Deliverable Name *
          </label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. 1 TikTok / Reels Video + Script"
            className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Category
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl bg-white"
            >
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Standard Price ($ USD) *
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400">
                $
              </span>
              <input
                type="number"
                min="0"
                step="any"
                required
                value={defaultPrice}
                onChange={(e) => setDefaultPrice(Number(e.target.value))}
                className="w-full pl-7 pr-3 py-2 text-xs font-mono font-bold border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500"
              />
            </div>
            <p className="text-[10px] text-slate-400 mt-1">
              ≈ {Math.round(defaultPrice * (business.khrExchangeRate || 4100)).toLocaleString()} KHR
            </p>
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">
            Turnaround / Delivery Time (Optional)
          </label>
          <input
            type="text"
            value={turnaroundTime}
            onChange={(e) => setTurnaroundTime(e.target.value)}
            placeholder="e.g. 48 hours, 3-5 business days, or 2 weeks"
            className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">
            Scope / Deliverable Description
          </label>
          <textarea
            rows={3}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="e.g. Includes concept ideation, 4K horizontal shooting, color grading, sound design, and 2 revision rounds."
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
            {service ? t.saveChanges : 'Save Package'}
          </button>
        </div>
      </form>
    </Modal>
  );
};
