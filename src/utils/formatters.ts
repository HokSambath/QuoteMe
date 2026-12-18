import { Currency, DisplayCurrencyMode } from '../types';

export function formatCurrency(
  amount: number,
  currency: Currency = 'USD',
  mode: DisplayCurrencyMode = 'DUAL',
  khrRate: number = 4100
): string {
  const safeAmount = isNaN(amount) ? 0 : amount;

  if (currency === 'USD') {
    const usdFormatted = `$${safeAmount.toLocaleString('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;

    if (mode === 'USD') {
      return usdFormatted;
    }

    const khrEquivalent = Math.round(safeAmount * khrRate);
    const khrFormatted = `${khrEquivalent.toLocaleString('en-US')} ៛`;

    if (mode === 'KHR') {
      return khrFormatted;
    }

    // DUAL
    return `${usdFormatted} (${khrFormatted})`;
  } else {
    // currency is KHR
    const khrFormatted = `${Math.round(safeAmount).toLocaleString('en-US')} ៛`;

    if (mode === 'KHR') {
      return khrFormatted;
    }

    const usdEquivalent = safeAmount / (khrRate || 4100);
    const usdFormatted = `$${usdEquivalent.toLocaleString('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;

    if (mode === 'USD') {
      return usdFormatted;
    }

    // DUAL
    return `${khrFormatted} (${usdFormatted})`;
  }
}

export function formatSimpleCurrency(amount: number, currency: Currency = 'USD'): string {
  const safeAmount = isNaN(amount) ? 0 : amount;
  if (currency === 'USD') {
    return `$${safeAmount.toLocaleString('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;
  }
  return `${Math.round(safeAmount).toLocaleString('en-US')} ៛`;
}

export function formatDate(dateString: string): string {
  if (!dateString) return '';
  try {
    const d = new Date(dateString);
    if (isNaN(d.getTime())) return dateString;
    return d.toLocaleDateString('en-GB', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  } catch {
    return dateString;
  }
}

export function formatCambodianPhone(phone: string): string {
  if (!phone) return '';
  const cleaned = phone.replace(/[^0-9+]/g, '');
  return cleaned;
}

export function getTodayDateString(): string {
  return new Date().toISOString().split('T')[0];
}

export function getDateDaysLater(days: number): string {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date.toISOString().split('T')[0];
}

export function calculateTotals(
  items: Array<{ quantity: number; unitPrice: number }>,
  discountType: 'percentage' | 'fixed' = 'percentage',
  discountValue: number = 0,
  taxPercentage: number = 0
) {
  const subtotal = items.reduce((sum, item) => {
    const qty = Number(item.quantity) || 0;
    const price = Number(item.unitPrice) || 0;
    return sum + qty * price;
  }, 0);

  let discountAmount = 0;
  if (discountType === 'percentage') {
    discountAmount = (subtotal * (Number(discountValue) || 0)) / 100;
  } else {
    discountAmount = Math.min(subtotal, Number(discountValue) || 0);
  }

  const taxableAmount = Math.max(0, subtotal - discountAmount);
  const taxAmount = (taxableAmount * (Number(taxPercentage) || 0)) / 100;
  const total = Math.max(0, taxableAmount + taxAmount);

  return {
    subtotal,
    discountAmount,
    taxAmount,
    total,
  };
}

export function formatPaymentMethodLabel(
  method: string,
  customMethod?: string,
  lang: 'en' | 'km' = 'en'
): string {
  if (method === 'other' && customMethod) return customMethod;
  const isKm = lang === 'km';
  switch (method) {
    case 'aba_bank':
      return isKm ? 'ធនាគារ ABA' : 'ABA Bank';
    case 'acleda_bank':
      return isKm ? 'ធនាគារ អេស៊ីលីដា (ACLEDA)' : 'ACLEDA Bank';
    case 'wing':
      return isKm ? 'ធនាគារ វីង (Wing)' : 'Wing Bank';
    case 'truemoney':
      return isKm ? 'ទ្រូម៉ាន់នី (TrueMoney)' : 'TrueMoney';
    case 'cash':
      return isKm ? 'សាច់ប្រាក់សុទ្ធ' : 'Cash';
    case 'bank_transfer':
      return isKm ? 'ផ្ទេរប្រាក់តាមធនាគារ' : 'Bank Transfer';
    case 'other':
      return isKm ? 'ផ្សេងៗ' : 'Other';
    default:
      return method.replace(/_/g, ' ');
  }
}
