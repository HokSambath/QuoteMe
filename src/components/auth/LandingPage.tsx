import React from 'react';
import {
  FileText,
  Receipt,
  QrCode,
  ShieldCheck,
  Zap,
  ArrowRight,
  CheckCircle2,
  Globe2,
  Sparkles,
  Smartphone,
  ChevronRight,
  Play,
  TrendingUp,
  Star,
} from 'lucide-react';
import { Business, Language } from '../../types';
import { KhqrBadge } from '../common/KhqrBadge';

interface LandingPageProps {
  business: Business;
  lang: Language;
  onGetStarted: () => void;
  onLogin: () => void;
  onExploreDemo: () => void;
  onSelectLanguage: (l: Language) => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({
  business,
  lang,
  onGetStarted,
  onLogin,
  onExploreDemo,
  onSelectLanguage,
}) => {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col selection:bg-indigo-500 selection:text-white">
      {/* Navigation Bar */}
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white font-black text-lg shadow-sm shadow-indigo-200">
              Q
            </div>
            <div>
              <div className="font-black text-base tracking-tight text-slate-900 flex items-center gap-1.5">
                QuoteMe <span className="text-[10px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded-md bg-indigo-50 text-indigo-700 border border-indigo-100">KH</span>
              </div>
              <p className="text-[10px] text-slate-400 font-medium">Bilingual Invoicing for Cambodian Creators</p>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-6 text-xs font-semibold text-slate-600">
            <a href="#features" className="hover:text-indigo-600 transition-colors">Features</a>
            <a href="#demo" className="hover:text-indigo-600 transition-colors">Interactive Preview</a>
            <a href="#banks" className="hover:text-indigo-600 transition-colors">Supported Banks</a>
            <a href="#pricing" className="hover:text-indigo-600 transition-colors">Pricing</a>
          </div>

          <div className="flex items-center gap-2.5">
            {/* Language Toggle */}
            <div className="flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200">
              <button
                onClick={() => onSelectLanguage('en')}
                className={`px-2 py-1 text-xs font-bold rounded-lg transition-all ${
                  lang === 'en' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                EN
              </button>
              <button
                onClick={() => onSelectLanguage('km')}
                className={`px-2 py-1 text-xs font-bold rounded-lg font-kantumruy transition-all ${
                  lang === 'km' ? 'bg-white text-indigo-700 shadow-xs' : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                ខ្មែរ
              </button>
            </div>

            <button
              onClick={onLogin}
              className="px-3.5 py-2 text-xs font-bold text-slate-700 hover:text-indigo-600 hover:bg-slate-100 rounded-xl transition-colors"
            >
              Sign In
            </button>
            <button
              onClick={onGetStarted}
              className="px-4 py-2 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl shadow-sm shadow-indigo-200 transition-all active:scale-95"
            >
              Get Started Free
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-16 lg:pt-20 lg:pb-24 bg-gradient-to-b from-white via-slate-50 to-slate-100 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Hero Content */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-700 text-xs font-bold">
                <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
                <span>Crafted for Freelancers, Agencies & Creators in Cambodia</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight">
                Send professional quotes. Get paid instantly with{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-600">
                  ABA & Bakong KHQR.
                </span>
              </h1>

              <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                Create bilingual (English & Khmer) quotations and invoices in under 60 seconds.
                Clients approve online with digital signatures, then scan the auto-generated KHQR to transfer directly into your Cambodian bank account.
              </p>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 pt-2">
                <button
                  onClick={onGetStarted}
                  className="w-full sm:w-auto px-6 py-3.5 text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl shadow-md shadow-indigo-200 transition-all flex items-center justify-center gap-2 group active:scale-95"
                >
                  <span>Start Creating Free</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </button>

                <button
                  onClick={onExploreDemo}
                  className="w-full sm:w-auto px-5 py-3.5 text-sm font-bold text-slate-700 bg-white hover:bg-slate-100 border border-slate-300 rounded-xl transition-all shadow-xs flex items-center justify-center gap-2"
                >
                  <Play className="w-3.5 h-3.5 fill-current text-indigo-600" />
                  <span>Launch Live App Dashboard</span>
                </button>
              </div>

              {/* Trust Indicators */}
              <div className="pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-xs text-slate-500 font-medium">
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>National Bank of Cambodia KHQR standard</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Automatic Dual USD / KHR conversion</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>No credit card required</span>
                </div>
              </div>
            </div>

            {/* Right Hero Visual Card */}
            <div className="lg:col-span-5 relative" id="demo">
              <div className="relative mx-auto max-w-md bg-white rounded-3xl border border-slate-200 p-6 shadow-xl space-y-5">
                {/* Header Mockup */}
                <div className="flex items-start justify-between border-b border-slate-100 pb-4">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-600">
                      LIVE QUOTATION PREVIEW
                    </span>
                    <h3 className="font-extrabold text-slate-900 text-base mt-0.5">
                      Sopheak Media Studio
                    </h3>
                    <p className="text-xs text-slate-500 font-kantumruy">ស្ទូឌីយោ ផលិតមាតិកាឌីជីថល</p>
                  </div>
                  <div className="text-right">
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-50 text-amber-700 border border-amber-200">
                      QUO-2026-088
                    </span>
                    <div className="text-[11px] text-slate-400 mt-1">Due in 14 days</div>
                  </div>
                </div>

                {/* Items preview */}
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between text-xs p-2 rounded-xl bg-slate-50 border border-slate-100">
                    <div>
                      <div className="font-bold text-slate-800">1x YouTube Sponsored Video</div>
                      <div className="text-[11px] text-slate-500">4K video + 3 social cutdowns</div>
                    </div>
                    <span className="font-mono font-bold text-slate-900">$850.00</span>
                  </div>

                  <div className="flex items-center justify-between text-xs p-2 rounded-xl bg-slate-50 border border-slate-100">
                    <div>
                      <div className="font-bold text-slate-800">2x TikTok Product Teasers</div>
                      <div className="text-[11px] text-slate-500">Fast-paced vertical reel with music</div>
                    </div>
                    <span className="font-mono font-bold text-slate-900">$400.00</span>
                  </div>
                </div>

                {/* Total & Dual Currency */}
                <div className="p-3.5 rounded-2xl bg-indigo-50/70 border border-indigo-100 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-900">
                      Grand Total (សរុបរួម)
                    </span>
                    <div className="text-xs text-indigo-700 font-medium">Rate: 1 USD = 4,100 KHR</div>
                  </div>
                  <div className="text-right">
                    <div className="text-xl font-black font-mono text-indigo-950">$1,250.00</div>
                    <div className="text-xs font-mono font-bold text-indigo-700">5,125,000 ៛</div>
                  </div>
                </div>

                {/* KHQR scan preview */}
                <div className="flex items-center gap-4 p-3 rounded-2xl bg-slate-50 border border-slate-200">
                  <div className="bg-white p-1.5 rounded-xl border border-slate-200 shrink-0">
                    <KhqrBadge
                      accountName="SOPHEAK MEDIA"
                      accountNumber="001 234 567"
                      amount={1250}
                      bankName="ABA Bank"
                      compact={true}
                    />
                  </div>
                  <div className="space-y-1 text-xs">
                    <div className="font-bold text-slate-900 flex items-center gap-1">
                      <QrCode className="w-3.5 h-3.5 text-indigo-600" />
                      <span>Instant KHQR Scan-to-Pay</span>
                    </div>
                    <p className="text-[11px] text-slate-500 leading-tight">
                      Supported by ABA Mobile, ACLEDA, Wing, Canadia & 30+ Bakong banking apps.
                    </p>
                    <div className="text-[10px] font-mono text-emerald-700 font-bold">
                      ✓ No gateway fees • Direct to bank
                    </div>
                  </div>
                </div>

                {/* Quick 1-click CTA inside preview */}
                <button
                  onClick={onExploreDemo}
                  className="w-full py-2.5 bg-slate-900 hover:bg-indigo-600 text-white rounded-xl text-xs font-bold transition-colors flex items-center justify-center gap-2"
                >
                  <span>Test Client Approval & Invoice Conversion</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Supported Cambodian Banks */}
      <section className="py-10 bg-white border-b border-slate-200" id="banks">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-xs font-bold uppercase tracking-wider text-slate-400 mb-6">
            Seamless payments with all major Cambodian financial institutions & Bakong
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-12 opacity-80 grayscale hover:grayscale-0 transition-all">
            <div className="flex items-center gap-2 font-black text-slate-800 text-sm tracking-tight">
              <span className="w-8 h-8 rounded-lg bg-blue-900 text-white font-bold flex items-center justify-center text-xs">ABA</span>
              <span>ABA Bank</span>
            </div>
            <div className="flex items-center gap-2 font-black text-slate-800 text-sm tracking-tight">
              <span className="w-8 h-8 rounded-lg bg-blue-700 text-white font-bold flex items-center justify-center text-xs">AC</span>
              <span>ACLEDA Bank</span>
            </div>
            <div className="flex items-center gap-2 font-black text-slate-800 text-sm tracking-tight">
              <span className="w-8 h-8 rounded-lg bg-lime-600 text-white font-bold flex items-center justify-center text-xs">W</span>
              <span>Wing Bank</span>
            </div>
            <div className="flex items-center gap-2 font-black text-slate-800 text-sm tracking-tight">
              <span className="w-8 h-8 rounded-lg bg-red-600 text-white font-bold flex items-center justify-center text-xs">CN</span>
              <span>Canadia Bank</span>
            </div>
            <div className="flex items-center gap-2 font-black text-slate-800 text-sm tracking-tight">
              <span className="w-8 h-8 rounded-lg bg-amber-500 text-white font-bold flex items-center justify-center text-xs">BK</span>
              <span>NBC Bakong</span>
            </div>
          </div>
        </div>
      </section>

      {/* Key Features Grid */}
      <section className="py-16 lg:py-24 bg-slate-50" id="features">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <h2 className="text-xs font-bold uppercase tracking-wider text-indigo-600">
              Why Creators Choose QuoteMe
            </h2>
            <p className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Everything you need to run a modern creator business in Cambodia
            </p>
            <p className="text-xs sm:text-sm text-slate-500">
              Stop sending messy chat messages and unformatted PDFs. Impress local and international brands with polished bilingual agreements.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Feature 1 */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs hover:border-indigo-300 transition-colors space-y-3">
              <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
                <Zap className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900">60-Second Quotation Builder</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Save your standard creator packages (TikTok reels, photo sessions, event shoots) and drop them into a new quote with one click.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs hover:border-indigo-300 transition-colors space-y-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                <QrCode className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900">Instant KHQR Scan-to-Pay</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Automatic generation of Bakong-compliant KHQR codes containing your exact payable amount in USD or KHR. Zero friction for client finance teams.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs hover:border-indigo-300 transition-colors space-y-3">
              <div className="w-10 h-10 rounded-xl bg-violet-50 text-violet-600 flex items-center justify-center">
                <Globe2 className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900">Dual Currency (USD & KHR)</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Seamlessly display quotes in USD, KHR, or dual side-by-side with customizable exchange rates (default 4,100 KHR per USD).
              </p>
            </div>

            {/* Feature 4 */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs hover:border-indigo-300 transition-colors space-y-3">
              <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
                <Receipt className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900">1-Click Convert Quote → Invoice</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                When a brand accepts your quote, turn it into an invoice with one tap. Retains line items, deposit schedules, and tax calculations.
              </p>
            </div>

            {/* Feature 5 */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs hover:border-indigo-300 transition-colors space-y-3">
              <div className="w-10 h-10 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900">Online Client Approval Portal</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Send a private shareable link. Clients review scope, sign digitally on phone or computer, and trigger instant notification to your dashboard.
              </p>
            </div>

            {/* Feature 6 */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs hover:border-indigo-300 transition-colors space-y-3">
              <div className="w-10 h-10 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center">
                <TrendingUp className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900">Real-Time Ledger & Tracking</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Monitor paid vs outstanding invoices, overdue notices, payment receipts, and monthly revenue in a sleek dashboard.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-16 bg-white border-t border-slate-200" id="pricing">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center space-y-2">
            <h2 className="text-xs font-bold uppercase tracking-wider text-indigo-600">Simple & Fair Pricing</h2>
            <p className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Start free. Upgrade as your creator studio grows.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
            {/* Free Tier */}
            <div className="bg-slate-50 p-7 rounded-3xl border border-slate-200 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-slate-200 text-slate-700">
                  Starter Freelancer
                </span>
                <div>
                  <div className="text-3xl font-black text-slate-900">$0 <span className="text-xs text-slate-500 font-normal">/ month</span></div>
                  <p className="text-xs text-slate-500 mt-1">Perfect for solo creators starting out in Cambodia.</p>
                </div>
                <ul className="space-y-2.5 text-xs text-slate-700">
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600" /> Up to 15 active quotes & invoices</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600" /> Automatic ABA & Bakong KHQR generator</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600" /> Dual USD & KHR currency display</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600" /> Client digital signature portal</li>
                </ul>
              </div>
              <button
                onClick={onGetStarted}
                className="w-full py-3 bg-white hover:bg-slate-100 border border-slate-300 text-slate-900 rounded-xl text-xs font-bold transition-colors"
              >
                Create Free Account
              </button>
            </div>

            {/* Pro Tier */}
            <div className="bg-gradient-to-b from-indigo-900 to-slate-900 text-white p-7 rounded-3xl border border-indigo-700 shadow-xl flex flex-col justify-between space-y-6 relative overflow-hidden">
              <div className="absolute top-4 right-4">
                <span className="px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-indigo-500 text-white">
                  POPULAR
                </span>
              </div>
              <div className="space-y-4">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-indigo-800 text-indigo-200">
                  Creator Agency Pro
                </span>
                <div>
                  <div className="text-3xl font-black text-white">$12 <span className="text-xs text-indigo-300 font-normal">/ month (or 49,000 ៛)</span></div>
                  <p className="text-xs text-indigo-200 mt-1">For active production studios, agencies, and top influencers.</p>
                </div>
                <ul className="space-y-2.5 text-xs text-indigo-100">
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> Unlimited quotes & invoices</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> Custom branding & custom logo watermark</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> All 3 premium bilingual document templates</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> Priority Telegram customer support in Phnom Penh</li>
                </ul>
              </div>
              <button
                onClick={onGetStarted}
                className="w-full py-3 bg-indigo-500 hover:bg-indigo-400 text-white rounded-xl text-xs font-bold transition-all shadow-md active:scale-95"
              >
                Start 14-Day Free Pro Trial
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto bg-slate-900 text-slate-400 py-10 text-xs border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 flex-wrap">
            <div className="w-6 h-6 rounded-lg bg-indigo-600 text-white font-bold flex items-center justify-center text-xs">
              Q
            </div>
            <span className="text-white font-bold">QuoteMe Cambodia</span>
            <span>• Built for local freelancers, studios & creators</span>
            <span className="text-slate-600">|</span>
            <span className="text-slate-400">
              Developer:{' '}
              <a
                href="https://hoksambath.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-indigo-400 hover:text-indigo-300 font-semibold underline underline-offset-2"
              >
                Hok Sambath
              </a>
            </span>
          </div>
          <div className="flex items-center gap-4">
            <button onClick={onExploreDemo} className="hover:text-white transition-colors">
              App Dashboard
            </button>
            <button onClick={onLogin} className="hover:text-white transition-colors">
              Sign In
            </button>
            <button onClick={onGetStarted} className="text-indigo-400 hover:text-indigo-300 font-bold">
              Register Free
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
};
