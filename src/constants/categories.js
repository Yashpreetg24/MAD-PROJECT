export const CURRENCY = {
  symbol: '₹',
  code: 'INR',
  locale: 'en-IN',
};

export const TRANSACTION_TYPES = {
  INCOME: 'income',
  EXPENSE: 'expense',
};

export const EXPENSE_CATEGORIES = [
  { id: 'food', label: 'Food & Dining', icon: 'restaurant-outline', color: '#F97316', bgColor: '#FFF7ED' },
  { id: 'transport', label: 'Transport', icon: 'car-outline', color: '#3B82F6', bgColor: '#EFF6FF' },
  { id: 'shopping', label: 'Shopping', icon: 'bag-handle-outline', color: '#EC4899', bgColor: '#FDF2F8' },
  { id: 'bills', label: 'Bills & Utilities', icon: 'receipt-outline', color: '#8B5CF6', bgColor: '#F5F3FF' },
  { id: 'entertainment', label: 'Entertainment', icon: 'film-outline', color: '#EAB308', bgColor: '#FEFCE8' },
  { id: 'health', label: 'Healthcare', icon: 'medkit-outline', color: '#EF4444', bgColor: '#FEF2F2' },
  { id: 'education', label: 'Education', icon: 'school-outline', color: '#06B6D4', bgColor: '#ECFEFF' },
  { id: 'other_expense', label: 'Other', icon: 'ellipsis-horizontal-circle-outline', color: '#64748B', bgColor: '#F1F5F9' },
];

export const INCOME_CATEGORIES = [
  { id: 'salary', label: 'Salary', icon: 'briefcase-outline', color: '#10B981', bgColor: '#ECFDF5' },
  { id: 'freelance', label: 'Freelance', icon: 'laptop-outline', color: '#059669', bgColor: '#D1FAE5' },
  { id: 'investment', label: 'Investments', icon: 'trending-up-outline', color: '#0D9488', bgColor: '#F0FDFA' },
  { id: 'gift', label: 'Gift / Allowance', icon: 'gift-outline', color: '#6366F1', bgColor: '#EEF2FF' },
  { id: 'other_income', label: 'Other Income', icon: 'cash-outline', color: '#64748B', bgColor: '#F1F5F9' },
];

export const ALL_CATEGORIES = [...EXPENSE_CATEGORIES, ...INCOME_CATEGORIES];

export function getCategoryById(categoryId) {
  return (
    ALL_CATEGORIES.find((cat) => cat.id === categoryId) || {
      id: 'unknown',
      label: 'General',
      icon: 'pricetag-outline',
      color: '#64748B',
      bgColor: '#F1F5F9',
    }
  );
}
