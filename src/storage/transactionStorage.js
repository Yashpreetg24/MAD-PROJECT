/**
 * Local storage service for ExpenseFlow transactions.
 * AsyncStorage integration will be wired in Milestone 7.
 */

export const STORAGE_KEY = '@expenseflow_transactions_v1';

export async function getTransactions() {
  return [];
}

export async function saveTransactions(_transactions) {
  return true;
}
