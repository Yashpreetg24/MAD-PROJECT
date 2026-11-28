import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import {
  addTransactionStorage,
  clearAllTransactionsStorage,
  deleteTransactionStorage,
  getTransactions,
  updateTransactionStorage,
} from '../storage/transactionStorage';
import { calculateFinancialSummary } from '../utils/calculations';
import { parseLocalDate } from '../utils/formatters';

const TransactionContext = createContext(null);

function sortByDateDesc(items) {
  return [...items].sort((a, b) => {
    const dateA = parseLocalDate(a.date)?.getTime() || 0;
    const dateB = parseLocalDate(b.date)?.getTime() || 0;
    const dateDiff = dateB - dateA;
    if (dateDiff !== 0) return dateDiff;
    return new Date(b.createdAt || 0) - new Date(a.createdAt || 0);
  });
}

function createTransactionId() {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}

export function TransactionProvider({ children }) {
  const [transactions, setTransactions] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadTransactions = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      const stored = await getTransactions();
      setTransactions(sortByDateDesc(stored));
    } catch (err) {
      setError(err?.message || 'Failed to load transactions.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadTransactions();
  }, [loadTransactions]);

  const addTransaction = useCallback(async (payload) => {
    const newTransaction = {
      id: createTransactionId(),
      title: payload.title.trim(),
      amount: Number(payload.amount),
      type: payload.type,
      category: payload.category,
      date: payload.date.trim(),
      description: payload.description ? payload.description.trim() : '',
      createdAt: new Date().toISOString(),
    };

    const updated = await addTransactionStorage(newTransaction);
    setTransactions(sortByDateDesc(updated));
    return newTransaction;
  }, []);

  const updateTransaction = useCallback(async (payload) => {
    const updatedTransaction = {
      ...payload,
      title: payload.title.trim(),
      amount: Number(payload.amount),
      date: payload.date.trim(),
      description: payload.description ? payload.description.trim() : '',
      updatedAt: new Date().toISOString(),
    };

    const updated = await updateTransactionStorage(updatedTransaction);
    setTransactions(sortByDateDesc(updated));
    return updatedTransaction;
  }, []);

  const deleteTransaction = useCallback(async (id) => {
    const updated = await deleteTransactionStorage(id);
    setTransactions(sortByDateDesc(updated));
  }, []);

  const clearAllTransactions = useCallback(async () => {
    await clearAllTransactionsStorage();
    setTransactions([]);
  }, []);

  const summary = useMemo(
    () => calculateFinancialSummary(transactions),
    [transactions]
  );

  return (
    <TransactionContext.Provider
      value={{
        transactions,
        summary,
        isLoading,
        error,
        reloadTransactions: loadTransactions,
        addTransaction,
        updateTransaction,
        deleteTransaction,
        clearAllTransactions,
      }}
    >
      {children}
    </TransactionContext.Provider>
  );
}

export function useTransactions() {
  const context = useContext(TransactionContext);
  if (!context) {
    throw new Error('useTransactions must be used within a TransactionProvider');
  }
  return context;
}
