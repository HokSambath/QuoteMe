import React, { useMemo } from 'react';
import { generateQrMatrix } from '../../utils/qr';
import { formatCurrency } from '../../utils/formatters';
import { Currency, Language } from '../../types';
import { pickLang } from '../../services/i18n';
import { QrCode, Building2 } from 'lucide-react';

interface KhqrBadgeProps {
  bankName: string;
  accountName: string;
  accountNumber: string;
  bakongAccountId?: string;
  customQrUrl?: string;
  amount?: number;
  currency?: Currency;
  khrRate?: number;
  compact?: boolean;
  payload?: string;
  size?: number;
  lang?: Language;
}

export const KhqrBadge: React.FC<KhqrBadgeProps> = ({
  bankName = 'ABA Bank',
  accountName = 'ACCOUNT NAME',
  accountNumber = '000 000 000',
  bakongAccountId = '',
  customQrUrl,
  amount,
  currency = 'USD',
  khrRate = 4100,
  compact = false,
  payload,
  size,
  lang = 'en',
}) => {
  // Generate deterministic QR data representing KHQR payload
  const qrData = useMemo(() => {
    if (payload) return payload;
    return `KHQR:00020101021129370016bakong.nbc.org.kh0113${bakongAccountId || 'creator@nbc'}520459995303840540${amount ? amount.toFixed(2) : '0'}5802KH5913${accountName}6010Phnom Penh6304`;
  }, [payload, bakongAccountId, accountName, amount]);

  const qrMatrix = useMemo(() => generateQrMatrix(qrData, 25), [qrData]);

  return (
    <div
      className={`rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm ${
        compact ? 'max-w-[260px] p-3' : 'max-w-[320px] p-4'
      }`}
    >
      {/* Header Banner */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-100">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-red-600 text-white flex items-center justify-center font-bold text-xs shadow-sm">
            KHQR
          </div>
          <div>
            <div className="text-xs font-bold text-slate-900 tracking-tight leading-none">
              {bankName}
            </div>
            <div className="text-[10px] text-slate-500 font-mono mt-0.5">
              {pickLang(lang, 'Bakong Compatible', 'គាំទ្រប្រព័ន្ធបាគង (Bakong)')}
            </div>
          </div>
        </div>
        <Building2 className="w-4 h-4 text-slate-400" />
      </div>

      {/* QR Code Canvas */}
      <div className="my-3 flex flex-col items-center justify-center bg-slate-50 p-3 rounded-xl border border-slate-150">
        {customQrUrl ? (
          <img
            src={customQrUrl}
            alt="Payment QR"
            className="w-36 h-36 object-contain rounded-lg"
          />
        ) : (
          <div className="relative p-1.5 bg-white rounded-lg shadow-xs border border-slate-200">
            <svg
              viewBox="0 0 25 25"
              className={compact ? 'w-32 h-32' : 'w-40 h-40'}
              shapeRendering="crispEdges"
            >
              <rect width="25" height="25" fill="#ffffff" />
              {qrMatrix.map((row, rIdx) =>
                row.map((cell, cIdx) =>
                  cell ? (
                    <rect
                      key={`${rIdx}-${cIdx}`}
                      x={cIdx}
                      y={rIdx}
                      width={1}
                      height={1}
                      fill="#0f172a"
                    />
                  ) : null
                )
              )}
            </svg>
            {/* Center KHQR icon badge */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="w-6 h-6 rounded-md bg-red-600 text-white flex items-center justify-center text-[9px] font-black border-2 border-white shadow-xs">
                ៛
              </div>
            </div>
          </div>
        )}

        <div className="mt-2 text-center">
          <span className="text-[11px] font-medium text-slate-600 flex items-center justify-center gap-1">
            <QrCode className="w-3 h-3 text-red-500" />
            {pickLang(
              lang,
              'Scan with ABA, ACLEDA, or any Bakong app',
              'ស្កេនតាម ABA, ACLEDA ឬកម្មវិធីបាគងណាមួយ'
            )}
          </span>
        </div>
      </div>

      {/* Account Info */}
      <div className="space-y-1 text-center bg-slate-50/70 p-2.5 rounded-lg border border-slate-100">
        <div className="text-xs font-bold text-slate-900 uppercase tracking-wide">
          {accountName}
        </div>
        <div className="text-xs font-mono font-semibold text-red-700">
          {accountNumber}
        </div>
        {bakongAccountId && (
          <div className="text-[10px] text-slate-500 font-mono">
            {bakongAccountId}
          </div>
        )}
      </div>

      {/* Optional amount indicator */}
      {amount !== undefined && amount > 0 && (
        <div className="mt-2.5 pt-2 border-t border-slate-100 text-center">
          <span className="text-[10px] uppercase text-slate-400 font-semibold block">
            {pickLang(lang, 'Scan to Pay', 'ស្កេនដើម្បីទូទាត់')}
          </span>
          <span className="text-sm font-bold text-slate-900">
            {formatCurrency(amount, currency, 'DUAL', khrRate)}
          </span>
        </div>
      )}
    </div>
  );
};
