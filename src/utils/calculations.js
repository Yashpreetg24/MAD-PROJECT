import { getCategoryById, TRANSACTION_TYPES } from '../constants/categories';

/**
 * Check whether an ISO date string (YYYY-MM-DD) falls in the same month & year
 * as the given reference Date.
 */
export function isInSameMonth(dateString, referenceDate = new Date()) {
  if (!dateString) return false;
  const parsed = new Date(dateString);
  if (Number.isNaN(parsed.getTime())) return false;
  return (
    parsed.getFullYear() === referenceDate.getFullYear() &&
    parsed.getMonth() === referenceDate.getMonth()
  );
}

/**
 * Compute overall and current-month financial totals from transactions.
 */
export function calculateFinancialSummary(
  transactions,
  referenceDate = new Date()
) {
  let totalIncome = 0;
  let totalExpenses = 0;
  let monthlyIncome = 0;
  let monthlyExpenses = 0;
  let incomeCount = 0;
  let expenseCount = 0;

  for (const item of transactions) {
    const amount = Number(item.amount) || 0;
    const inCurrentMonth = isInSameMonth(item.date, referenceDate);

    if (item.type === TRANSACTION_TYPES.INCOME) {
      totalIncome += amount;
      incomeCount += 1;
      if (inCurrentMonth) {
        monthlyIncome += amount;
      }
    } else if (item.type === TRANSACTION_TYPES.EXPENSE) {
      totalExpenses += amount;
      expenseCount += 1;
      if (inCurrentMonth) {
        monthlyExpenses += amount;
      }
    }
  }

  return {
    totalIncome,
    totalExpenses,
    totalBalance: totalIncome - totalExpenses,
    monthlyIncome,
    monthlyExpenses,
    incomeCount,
    expenseCount,
  };
}

/**
 * Group transactions by category for a given type (default: expense)
 * and return sorted breakdown items with percentages.
 */
export function calculateCategoryBreakdown(
  transactions,
  type = TRANSACTION_TYPES.EXPENSE
) {
  const filtered = transactions.filter((item) => item.type === type);
  const grandTotal = filtered.reduce(
    (sum, item) => sum + (Number(item.amount) || 0),
    0
  );

  const grouped = {};
  for (const item of filtered) {
    const amount = Number(item.amount) || 0;
    if (!grouped[item.category]) {
      grouped[item.category] = {
        categoryId: item.category,
        total: 0,
        count: 0,
      };
    }
    grouped[item.category].total += amount;
    grouped[item.category].count += 1;
  }

  return Object.values(grouped)
    .map((entry) => {
      const meta = getCategoryById(entry.categoryId);
      return {
        ...entry,
        label: meta.label,
        icon: meta.icon,
        color: meta.color,
        bgColor: meta.bgColor,
        percentage: grandTotal > 0 ? (entry.total / grandTotal) * 100 : 0,
      };
    })
    .sort((a, b) => b.total - a.total);
}
