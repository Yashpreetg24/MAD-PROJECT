import { CURRENCY } from '../constants/categories';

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
 * Format an ISO date string into a readable short date (e.g., "28 Nov 2026").
 */
export function formatDate(dateString) {
  if (!dateString) return '';
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return dateString;
  return date.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}
