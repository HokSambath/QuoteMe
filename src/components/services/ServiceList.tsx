import React, { useState, useMemo } from 'react';
import { Service, Business, Language } from '../../types';
import { translations, pickLang } from '../../services/i18n';
import { EmptyState } from '../common/EmptyState';
import { ConfirmModal } from '../common/ConfirmModal';
import {
  Briefcase,
  Search,
  Plus,
  Clock,
  Edit2,
  Trash2,
} from 'lucide-react';

interface ServiceListProps {
  services: Service[];
  business: Business;
  lang: Language;
  onAddService: () => void;
  onEditService: (service: Service) => void;
  onDeleteService: (id: string) => void;
  onAddToQuote?: (service: Service) => void;
}

export const ServiceList: React.FC<ServiceListProps> = ({
  services,
  business,
  lang,
  onAddService,
  onEditService,
  onDeleteService,
  onAddToQuote,
}) => {
  const t = translations[lang];
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [deletingService, setDeletingService] = useState<Service | null>(null);

  const categories = useMemo(() => {
    const set = new Set<string>();
    services.forEach((s) => {
      if (s.category) set.add(s.category);
    });
    return Array.from(set);
  }, [services]);

  const filteredServices = useMemo(() => {
    return services.filter((s) => {
      const q = searchTerm.toLowerCase();
      const matchSearch =
        s.name.toLowerCase().includes(q) ||
        (s.description && s.description.toLowerCase().includes(q)) ||
        (s.category && s.category.toLowerCase().includes(q));

      const matchCategory =
        selectedCategory === 'all' || s.category === selectedCategory;

      return matchSearch && matchCategory;
    });
  }, [services, searchTerm, selectedCategory]);

  return (
    <div className="space-y-6">
      {/* Top search & add */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder={pickLang(
              lang,
              'Search creator packages, video deliverables, retainers...',
              'ស្វែងរកកញ្ចប់សេវាកម្ម ការងារវីដេអូ ឬសេវាប្រចាំខែ...'
            )}
            className="w-full pl-9 pr-4 py-2.5 text-xs bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 shadow-xs outline-hidden"
          />
        </div>

        <button
          type="button"
          onClick={onAddService}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl shadow-sm hover:shadow transition-all active:scale-95 shrink-0 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>{t.newService}</span>
        </button>
      </div>

      {/* Category Pills */}
      {categories.length > 0 && (
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
              selectedCategory === 'all'
                ? 'bg-indigo-600 text-white shadow-xs'
                : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
          >
            {pickLang(lang, 'All Packages', 'កញ្ចប់សេវាកម្មទាំងអស់')} ({services.length})
          </button>
          {categories.map((cat) => (
            <button
              type="button"
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      )}

      {/* Grid */}
      {filteredServices.length === 0 ? (
        <EmptyState
          icon={Briefcase}
          title={pickLang(lang, 'No services found', 'មិនមានសេវាកម្មទេ')}
          description={
            searchTerm || selectedCategory !== 'all'
              ? pickLang(
                  lang,
                  'No packages match the current filter.',
                  'មិនមានកញ្ចប់សេវាកម្មត្រូវនឹងតម្រងបច្ចុប្បន្នទេ។'
                )
              : pickLang(
                  lang,
                  'Add your photography, video, design, or social media packages to speed up quote creation.',
                  'បន្ថែមកញ្ចប់ថតរូប វីដេអូ រចនាក្រាហ្វិក ឬបណ្តាញសង្គម ដើម្បីបង្កើតសម្រង់តម្លៃកាន់តែលឿន។'
                )
          }
          actionLabel={t.newService}
          onAction={onAddService}
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredServices.map((service) => (
            <div
              key={service.id}
              className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs hover:border-indigo-300 hover:shadow-md transition-all flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1">
                    {service.category && (
                      <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-md mb-2">
                        {service.category}
                      </span>
                    )}
                    <h3 className="font-bold text-sm text-slate-900 line-clamp-1 group-hover:text-indigo-600 transition-colors">
                      {service.name}
                    </h3>
                  </div>

                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => onEditService(service)}
                      className="p-1.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors cursor-pointer"
                      title={pickLang(lang, 'Edit Service', 'កែសម្រួលសេវាកម្ម')}
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeletingService(service)}
                      className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer"
                      title={pickLang(lang, 'Delete Service', 'លុបសេវាកម្ម')}
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {service.description && (
                  <p className="text-xs text-slate-500 mt-2 line-clamp-3 leading-relaxed">
                    {service.description}
                  </p>
                )}

                {service.turnaroundTime && (
                  <div className="flex items-center gap-1.5 text-[11px] text-slate-400 mt-3 font-medium">
                    <Clock className="w-3.5 h-3.5 text-slate-400" />
                    <span>{pickLang(lang, 'Turnaround:', 'រយៈពេលបញ្ចប់៖')} {service.turnaroundTime}</span>
                  </div>
                )}
              </div>

              <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                <div>
                  <span className="font-black font-mono text-indigo-700 text-lg">
                    ${service.defaultPrice}
                  </span>
                  <div className="text-[10px] font-mono text-slate-400">
                    {Math.round(service.defaultPrice * (business.khrExchangeRate || 4100)).toLocaleString()} ៛
                  </div>
                </div>

                {onAddToQuote ? (
                  <button
                    type="button"
                    onClick={() => onAddToQuote(service)}
                    className="inline-flex items-center gap-1 text-xs text-indigo-700 hover:text-white font-bold bg-indigo-50 hover:bg-indigo-600 border border-indigo-200 hover:border-indigo-600 px-3 py-1.5 rounded-xl transition-all cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>{pickLang(lang, 'Add to Quote', 'បន្ថែមទៅសម្រង់តម្លៃ')}</span>
                  </button>
                ) : (
                  <div className="text-[11px] text-indigo-600 font-semibold bg-indigo-50 px-2.5 py-1 rounded-lg">
                    {pickLang(lang, '1-Click Insert Ready', 'រួចរាល់សម្រាប់បញ្ចូលភ្លាមៗ')}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Delete Confirmation Modal */}
      <ConfirmModal
        isOpen={!!deletingService}
        onClose={() => setDeletingService(null)}
        onConfirm={() => {
          if (deletingService) {
            onDeleteService(deletingService.id);
          }
        }}
        title={pickLang(lang, 'Delete Service Package', 'លុបកញ្ចប់សេវាកម្ម')}
        message={
          deletingService
            ? pickLang(
                lang,
                `Delete service "${deletingService.name}" from your catalog? Existing quotations and invoices will not be affected.`,
                `លុបសេវាកម្ម "${deletingService.name}" ចេញពីបញ្ជីមែនទេ? សម្រង់តម្លៃ និងវិក្កយបត្រដែលមានស្រាប់នឹងមិនត្រូវបានប៉ះពាល់ឡើយ។`
              )
            : ''
        }
        confirmLabel={pickLang(lang, 'Delete Package', 'លុបកញ្ចប់')}
        lang={lang}
        variant="danger"
      />
    </div>
  );
};
