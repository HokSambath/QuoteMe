import React, { useState, useMemo } from 'react';
import { Client, Business, Language } from '../../types';
import { translations, pickLang } from '../../services/i18n';
import { db } from '../../services/db';
import { formatCurrency } from '../../utils/formatters';
import { EmptyState } from '../common/EmptyState';
import { ConfirmModal } from '../common/ConfirmModal';
import {
  Users,
  Search,
  Plus,
  Building2,
  Mail,
  Phone,
  MapPin,
  FileText,
  Receipt,
  Edit2,
  Trash2,
  ExternalLink,
} from 'lucide-react';

interface ClientListProps {
  clients: Client[];
  business: Business;
  lang: Language;
  onAddClient: () => void;
  onEditClient: (client: Client) => void;
  onDeleteClient: (id: string) => void;
  onViewClientDetail: (client: Client) => void;
  onCreateQuoteForClient: (clientId: string) => void;
}

export const ClientList: React.FC<ClientListProps> = ({
  clients,
  business,
  lang,
  onAddClient,
  onEditClient,
  onDeleteClient,
  onViewClientDetail,
  onCreateQuoteForClient,
}) => {
  const t = translations[lang];
  const [searchTerm, setSearchTerm] = useState('');
  const [deletingClient, setDeletingClient] = useState<Client | null>(null);

  const filteredClients = useMemo(() => {
    return clients.filter((c) => {
      const q = searchTerm.toLowerCase();
      return (
        c.name.toLowerCase().includes(q) ||
        (c.company && c.company.toLowerCase().includes(q)) ||
        (c.contactPerson && c.contactPerson.toLowerCase().includes(q)) ||
        (c.email && c.email.toLowerCase().includes(q)) ||
        c.phone.toLowerCase().includes(q) ||
        (c.cityProvince && c.cityProvince.toLowerCase().includes(q))
      );
    });
  }, [clients, searchTerm]);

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
              'Search clients by name, brand, phone, email...',
              'ស្វែងរកអតិថិជនតាមឈ្មោះ ក្រុមហ៊ុន លេខទូរស័ព្ទ ឬអ៊ីមែល...'
            )}
            className="w-full pl-9 pr-4 py-2.5 text-xs bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 shadow-xs outline-hidden"
          />
        </div>

        <button
          onClick={onAddClient}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl shadow-sm hover:shadow transition-all active:scale-95 shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>{t.newClient}</span>
        </button>
      </div>

      {filteredClients.length === 0 ? (
        <EmptyState
          icon={Users}
          title={pickLang(lang, 'No clients found', 'មិនមានអតិថិជនទេ')}
          description={
            searchTerm
              ? pickLang(
                  lang,
                  'No client matched your search criteria.',
                  'មិនមានអតិថិជនត្រូវនឹងការស្វែងរករបស់អ្នកទេ។'
                )
              : pickLang(
                  lang,
                  'Add brands, agencies, and sponsors you work with for fast document creation.',
                  'បន្ថែមម៉ាកយីហោ ទីភ្នាក់ងារ ឬអតិថិជនដែលអ្នកធ្វើការជាមួយ ដើម្បីបង្កើតឯកសារបានរហ័ស។'
                )
          }
          actionLabel={t.newClient}
          onAction={onAddClient}
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredClients.map((client) => {
            const history = db.getClientHistory(client.id);

            return (
              <div
                key={client.id}
                className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs hover:border-indigo-300 hover:shadow-md transition-all flex flex-col justify-between group"
              >
                <div>
                  {/* Top card bar */}
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1">
                      <h3 className="font-bold text-sm text-slate-900 line-clamp-1 group-hover:text-indigo-600 transition-colors">
                        {client.name}
                      </h3>
                      {client.company && (
                        <div className="flex items-center gap-1 text-xs text-indigo-600 font-semibold mt-0.5">
                          <Building2 className="w-3 h-3 shrink-0" />
                          <span className="line-clamp-1">{client.company}</span>
                        </div>
                      )}
                    </div>

                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => onEditClient(client)}
                        className="p-1.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
                        title={pickLang(lang, 'Edit Client', 'កែសម្រួលអតិថិជន')}
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeletingClient(client)}
                        className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer"
                        title={pickLang(lang, 'Delete Client', 'លុបអតិថិជន')}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Contact details */}
                  <div className="mt-3.5 space-y-1.5 text-xs text-slate-600">
                    {client.contactPerson && (
                      <div className="text-slate-700 font-medium">
                        {pickLang(lang, 'Rep:', 'តំណាង៖')} {client.contactPerson}
                      </div>
                    )}
                    <div className="flex items-center gap-1.5 font-mono text-[11px] text-slate-700">
                      <Phone className="w-3.5 h-3.5 text-slate-400" />
                      <span>{client.phone}</span>
                    </div>
                    {client.email && (
                      <div className="flex items-center gap-1.5 text-[11px] text-slate-500">
                        <Mail className="w-3.5 h-3.5 text-slate-400" />
                        <span className="truncate">{client.email}</span>
                      </div>
                    )}
                    <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
                      <MapPin className="w-3.5 h-3.5 text-slate-400" />
                      <span>{client.cityProvince || pickLang(lang, 'Phnom Penh', 'ភ្នំពេញ')}</span>
                    </div>
                  </div>
                </div>

                {/* Bottom stats & Quick Actions */}
                <div className="mt-4 pt-3 border-t border-slate-100">
                  <div className="flex items-center justify-between text-xs mb-3">
                    <div className="text-slate-500 text-[11px]">
                      {history.quotes.length} {pickLang(lang, 'Quotes', 'សម្រង់តម្លៃ')} • {history.invoices.length} {pickLang(lang, 'Invoices', 'វិក្កយបត្រ')}
                    </div>
                    {history.outstandingBalance > 0 ? (
                      <div className="text-[11px] font-bold font-mono text-red-600">
                        {pickLang(lang, 'Due:', 'នៅខ្វះ៖')} ${history.outstandingBalance.toFixed(2)}
                      </div>
                    ) : (
                      <div className="text-[11px] font-medium text-emerald-600">
                        {pickLang(lang, 'Balance Clear', 'ទូទាត់រួចរាល់')}
                      </div>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => onViewClientDetail(client)}
                      className="flex-1 py-1.5 px-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl text-xs transition-colors flex items-center justify-center gap-1"
                    >
                      <ExternalLink className="w-3 h-3" />
                      <span>{pickLang(lang, 'History', 'ប្រវត្តិ')}</span>
                    </button>
                    <button
                      onClick={() => onCreateQuoteForClient(client.id)}
                      className="flex-1 py-1.5 px-2 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-bold rounded-xl text-xs transition-colors flex items-center justify-center gap-1"
                    >
                      <Plus className="w-3 h-3" />
                      <span>{pickLang(lang, 'Quote', 'សម្រង់តម្លៃ')}</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <ConfirmModal
        isOpen={!!deletingClient}
        onClose={() => setDeletingClient(null)}
        onConfirm={() => {
          if (deletingClient) {
            onDeleteClient(deletingClient.id);
          }
        }}
        title={pickLang(lang, 'Delete Client', 'លុបអតិថិជន')}
        message={
          deletingClient
            ? pickLang(
                lang,
                `Delete client "${deletingClient.name}"? Existing quotations and invoices will keep their history.`,
                `លុបអតិថិជន "${deletingClient.name}" មែនទេ? សម្រង់តម្លៃ និងវិក្កយបត្រដែលមានស្រាប់នឹងនៅតែរក្សាទុកប្រវត្តិ។`
              )
            : ''
        }
        confirmLabel={pickLang(lang, 'Delete Client', 'លុបអតិថិជន')}
        lang={lang}
        variant="danger"
      />
    </div>
  );
};
