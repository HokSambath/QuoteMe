import React, { useState } from 'react';
import {
  TemplateStyle,
  Business,
  Language,
  Quotation,
  Client,
} from '../../types';
import { translations } from '../../services/i18n';
import { CheckCircle2, Palette, Sparkles, Layout, ShieldCheck, Eye } from 'lucide-react';
import { TemplateMinimal } from '../documents/TemplateMinimal';
import { TemplateCreator } from '../documents/TemplateCreator';
import { TemplateProfessional } from '../documents/TemplateProfessional';

interface TemplatesViewProps {
  business: Business;
  lang: Language;
  onUpdateBusiness: (updates: Partial<Business>) => void;
}

const TEMPLATES: Array<{
  id: TemplateStyle;
  title: string;
  subtitle: string;
  tag: string;
  description: string;
  recommendedFor: string;
}> = [
  {
    id: 'creator',
    title: 'Creator Studio Bold',
    subtitle: 'High energy & vibrant social identity',
    tag: 'MOST POPULAR',
    description: 'Features a standout header block, social channels, highlighted deliverables, and a prominent NBC-standard KHQR scan badge.',
    recommendedFor: 'YouTubers, TikTokers, Photographers, Podcasters',
  },
  {
    id: 'minimal',
    title: 'Minimalist Clean',
    subtitle: 'Modern Swiss editorial typography',
    tag: 'ELEGANT',
    description: 'Clean monochrome aesthetic with spacious margins and understated borders. Emphasizes typography and crisp line-item deliverables.',
    recommendedFor: 'Boutique Design Studios, Freelance Writers, Developers',
  },
  {
    id: 'professional',
    title: 'Corporate Professional',
    subtitle: 'Structured legal and tax compliant format',
    tag: 'CORPORATE',
    description: 'Formal corporate layout with structured VAT breakdowns, explicit legal terms, and dual currency banking verification.',
    recommendedFor: 'Registered Agencies, B2B Contracts, Enterprise Brands',
  },
];

export const TemplatesView: React.FC<TemplatesViewProps> = ({
  business,
  lang,
  onUpdateBusiness,
}) => {
  const t = translations[lang];
  const [selectedTemplate, setSelectedTemplate] = useState<TemplateStyle>(
    business.defaultTemplate || 'creator'
  );
  const [savedFeedback, setSavedFeedback] = useState(false);

  // Sample layout preview for interactive theme inspection
  const sampleClient: Client = {
    id: 'preview_client',
    businessId: business.id,
    name: 'Client Company Ltd.',
    company: 'Marketing & Brand Division',
    email: 'billing@clientcompany.com',
    phone: '+855 12 000 000',
    cityProvince: 'Phnom Penh',
    createdAt: '',
  };

  const sampleQuote: Quotation = {
    id: 'preview_quote',
    businessId: business.id,
    clientId: sampleClient.id,
    quoteNumber: `${business.quotationPrefix || 'QUO-2026-'}001`,
    issueDate: new Date().toISOString().split('T')[0],
    validUntil: new Date(Date.now() + 14 * 86400000).toISOString().split('T')[0],
    items: [
      {
        id: '1',
        name: '1x Featured Production Package',
        description: 'Full creative production, editing, and asset delivery.',
        quantity: 1,
        unitPrice: 850,
        amount: 850,
      },
      {
        id: '2',
        name: '2x Social Media Assets',
        description: 'Vertical format deliverables with revisions.',
        quantity: 2,
        unitPrice: 200,
        amount: 400,
      },
    ],
    subtotal: 1250,
    discount: 50,
    discountType: 'fixed',
    discountValue: 50,
    tax: 0,
    taxPercentage: 0,
    total: 1200,
    currency: business.defaultCurrency,
    khrExchangeRate: business.khrExchangeRate || 4100,
    paymentTerms: '50% deposit before start, 50% upon final delivery via ABA Bank',
    notes: 'Thank you for partnering with us!',
    status: 'draft',
    templateStyle: selectedTemplate,
    publicShareId: 'preview_sample',
    createdAt: '',
    updatedAt: '',
  };

  const handleSaveDefault = (style: TemplateStyle) => {
    setSelectedTemplate(style);
    onUpdateBusiness({ defaultTemplate: style });
    setSavedFeedback(true);
    setTimeout(() => setSavedFeedback(false), 2000);
  };

  return (
    <div className="space-y-8 pb-16">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
              Document Templates & Themes
            </h1>
            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-indigo-50 text-indigo-700 border border-indigo-100">
              BILINGUAL EN/KH
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            Select and customize the visual theme applied to your quotations, invoices, and client portals.
          </p>
        </div>

        {savedFeedback && (
          <div className="px-3.5 py-1.5 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold flex items-center gap-1.5 animate-fade-in">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>Default Template Updated!</span>
          </div>
        )}
      </div>

      {/* Template Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {TEMPLATES.map((tmpl) => {
          const isSelected = selectedTemplate === tmpl.id;
          const isCurrentDefault = business.defaultTemplate === tmpl.id;

          return (
            <div
              key={tmpl.id}
              onClick={() => setSelectedTemplate(tmpl.id)}
              className={`bg-white rounded-3xl border transition-all cursor-pointer flex flex-col justify-between p-6 relative ${
                isSelected
                  ? 'border-indigo-600 ring-2 ring-indigo-500/20 shadow-md'
                  : 'border-slate-200 hover:border-slate-300 shadow-xs'
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider ${
                    tmpl.id === 'creator'
                      ? 'bg-indigo-50 text-indigo-700 border border-indigo-200'
                      : tmpl.id === 'minimal'
                      ? 'bg-slate-100 text-slate-700 border border-slate-200'
                      : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                  }`}>
                    {tmpl.tag}
                  </span>

                  {isCurrentDefault && (
                    <span className="text-[11px] font-bold text-emerald-600 flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Active Default</span>
                    </span>
                  )}
                </div>

                <div>
                  <h3 className="text-base font-extrabold text-slate-900">{tmpl.title}</h3>
                  <p className="text-xs text-indigo-600 font-medium">{tmpl.subtitle}</p>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed">
                  {tmpl.description}
                </p>

                <div className="pt-2 border-t border-slate-100 text-[11px] text-slate-400">
                  <span className="font-bold text-slate-700">Recommended for: </span>
                  {tmpl.recommendedFor}
                </div>
              </div>

              <div className="pt-5 mt-5 border-t border-slate-100 flex items-center gap-2">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleSaveDefault(tmpl.id);
                  }}
                  className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all ${
                    isCurrentDefault
                      ? 'bg-slate-100 text-slate-600 cursor-default'
                      : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-xs'
                  }`}
                >
                  {isCurrentDefault ? 'Active Default' : 'Set as Default'}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Live Preview of Selected Template */}
      <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div className="flex items-center gap-2">
            <Eye className="w-4 h-4 text-indigo-600" />
            <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
              Live Preview: {TEMPLATES.find((t) => t.id === selectedTemplate)?.title}
            </h2>
          </div>
          <span className="text-xs text-slate-400 font-mono">Simulating standard document</span>
        </div>

        {/* Template render inside stylized canvas */}
        <div className="bg-slate-100/70 p-4 sm:p-8 rounded-2xl border border-slate-200 overflow-x-auto">
          <div className="max-w-3xl mx-auto shadow-lg rounded-2xl overflow-hidden">
            {selectedTemplate === 'minimal' && (
              <TemplateMinimal
                document={sampleQuote}
                business={business}
                client={sampleClient}
                lang={lang}
                isInvoice={false}
              />
            )}
            {selectedTemplate === 'creator' && (
              <TemplateCreator
                document={sampleQuote}
                business={business}
                client={sampleClient}
                lang={lang}
                isInvoice={false}
              />
            )}
            {selectedTemplate === 'professional' && (
              <TemplateProfessional
                document={sampleQuote}
                business={business}
                client={sampleClient}
                lang={lang}
                isInvoice={false}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
