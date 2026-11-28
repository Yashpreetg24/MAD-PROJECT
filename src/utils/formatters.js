import { CURRENCY } from '../constants/categories';

/**
 * Parse a YYYY-MM-DD string as a local calendar Date without UTC shift.
 */
export function parseLocalDate(dateString) {
  if (!dateString || typeof dateString !== 'string') return null;
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateString.trim());
  if (match) {
    const year = Number(match[1]);
    const month = Number(match[2]);
    const day = Number(match[3]);
    const date = new Date(year, month - 1, day);
    if (
      date.getFullYear() === year &&
      date.getMonth() === month - 1 &&
      date.getDate() === day
    ) {
      return date;
    }
    return null;
  }
  const fallback = new Date(dateString);
  return Number.isNaN(fallback.getTime()) ? null : fallback;
}

/**
 * Format a Date object as YYYY-MM-DD in local time.
 */
export function toLocalISODate(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Format a numeric amount in INR (₹) using Indian numbering conventions.
 */
export function formatCurrency(amount) {
  const numericAmount = Number(amount) || 0;
  const formatted = Math.abs(numericAmount).toLocaleString(CURRENCY.locale, {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  });
  return `${numericAmount < 0 ? '-' : ''}${CURRENCY.symbol}${formatted}`;
}

/**
 * Format a numeric amount compactly for narrow chart labels (e.g., "₹1.2k", "₹1.5L").
 */
export function formatCompactCurrency(amount) {
  const value = Math.abs(Number(amount) || 0);
  const sign = Number(amount) < 0 ? '-' : '';
  if (value >= 10000000) {
    return `${sign}${CURRENCY.symbol}${(value / 10000000).toFixed(1).replace(/\.0$/, '')}Cr`;
  }
  if (value >= 100000) {
    return `${sign}${CURRENCY.symbol}${(value / 100000).toFixed(1).replace(/\.0$/, '')}L`;
  }
  if (value >= 1000) {
    return `${sign}${CURRENCY.symbol}${(value / 1000).toFixed(1).replace(/\.0$/, '')}k`;
  }
  return `${sign}${CURRENCY.symbol}${Math.round(value)}`;
}

/**
 * Format an ISO date string into a readable short date (e.g., "28 Nov 2026").
 */
export function formatDate(dateString) {
  if (!dateString) return '';
  const date = parseLocalDate(dateString);
  if (!date) return dateString;
  return date.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}
