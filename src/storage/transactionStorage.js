import AsyncStorage from '@react-native-async-storage/async-storage';

export const STORAGE_KEY = '@expenseflow_transactions_v1';

/**
 * Retrieve all persisted transactions from AsyncStorage.
 */
export async function getTransactions() {
  const raw = await AsyncStorage.getItem(STORAGE_KEY);
  if (!raw) {
    return [];
  }
  const parsed = JSON.parse(raw);
  return Array.isArray(parsed) ? parsed : [];
}

/**
 * Persist the full transactions array to AsyncStorage.
 */
export async function saveTransactions(transactions) {
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
}

/**
 * Add a new transaction and persist the updated list.
 */
export async function addTransactionStorage(transaction) {
  const existing = await getTransactions();
  const updated = [transaction, ...existing];
  await saveTransactions(updated);
  return updated;
}

/**
 * Update an existing transaction by id and persist the updated list.
 */
export async function updateTransactionStorage(updatedTransaction) {
  const existing = await getTransactions();
  const updated = existing.map((item) =>
    item.id === updatedTransaction.id ? updatedTransaction : item
  );
  await saveTransactions(updated);
  return updated;
}

/**
 * Delete a transaction by id and persist the updated list.
 */
export async function deleteTransactionStorage(id) {
  const existing = await getTransactions();
  const updated = existing.filter((item) => item.id !== id);
  await saveTransactions(updated);
  return updated;
}

/**
 * Clear all stored transactions from AsyncStorage.
 */
export async function clearAllTransactionsStorage() {
  await AsyncStorage.removeItem(STORAGE_KEY);
  return [];
}
