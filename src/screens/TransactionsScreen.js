import React from 'react';
import {
  ActivityIndicator,
  Alert,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

import EmptyState from '../components/EmptyState';
import ScreenContainer from '../components/ScreenContainer';
import TransactionItem from '../components/TransactionItem';
import { useTransactions } from '../context/TransactionContext';
import { colors, radius, shadows, spacing, typography } from '../theme';
import { formatCurrency } from '../utils/formatters';

export default function TransactionsScreen() {
  const navigation = useNavigation();
  const { transactions, isLoading, error, deleteTransaction } = useTransactions();

  const handleDeletePress = (item) => {
    Alert.alert(
      'Delete Transaction',
      `Remove "${item.title}" (${formatCurrency(item.amount)})?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => deleteTransaction(item.id),
        },
      ]
    );
  };

  const incomeCount = 0;
  const expenseCount = 0;
  const totalIncome = 0;
  const totalExpenses = 0;

  return (
    <ScreenContainer>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Transactions</Text>
          <Text style={styles.subtitle}>
            {transactions.length}{' '}
            {transactions.length === 1 ? 'entry' : 'entries'} recorded
          </Text>
        </View>

        <TouchableOpacity
          style={styles.addButton}
          activeOpacity={0.85}
          onPress={() => navigation.navigate('AddTransaction')}
        >
          <Ionicons name="add" size={20} color={colors.textInverse} />
          <Text style={styles.addButtonText}>Add</Text>
        </TouchableOpacity>
      </View>

      {/* Income vs Expense Visual Indicator Strip */}
      <View style={styles.indicatorRow}>
        <View style={[styles.indicatorCard, { borderLeftColor: colors.income }]}>
          <View style={styles.indicatorHeader}>
            <View style={[styles.dot, { backgroundColor: colors.income }]} />
            <Text style={styles.indicatorLabel}>Income ({incomeCount})</Text>
          </View>
          <Text style={[styles.indicatorAmount, { color: colors.income }]}>
            +{formatCurrency(totalIncome)}
          </Text>
        </View>

        <View style={[styles.indicatorCard, { borderLeftColor: colors.expense }]}>
          <View style={styles.indicatorHeader}>
            <View style={[styles.dot, { backgroundColor: colors.expense }]} />
            <Text style={styles.indicatorLabel}>Expenses ({expenseCount})</Text>
          </View>
          <Text style={[styles.indicatorAmount, { color: colors.expense }]}>
            -{formatCurrency(totalExpenses)}
          </Text>
        </View>
      </View>

      {/* Transaction List */}
      {isLoading ? (
        <View style={styles.centerState}>
          <ActivityIndicator size="large" color={colors.primary} />
          <Text style={styles.stateText}>Loading transactions...</Text>
        </View>
      ) : error ? (
        <View style={styles.centerState}>
          <EmptyState
            icon="alert-circle-outline"
            title="Storage Error"
            subtitle={error}
          />
        </View>
      ) : (
        <FlatList
          data={transactions}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <TransactionItem
              transaction={item}
              onPress={() =>
                navigation.navigate('AddTransaction', { transaction: item })
              }
              onDelete={() => handleDeletePress(item)}
            />
          )}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={
            transactions.length === 0 ? styles.emptyListContent : styles.listContent
          }
          ListEmptyComponent={
            <EmptyState
              icon="receipt-outline"
              title="No transactions recorded"
              subtitle="Your income and expense history will appear here once you add your first transaction."
            />
          }
        />
      )}
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: spacing.md,
    marginBottom: spacing.md,
  },
  title: {
    ...typography.h1,
    color: colors.textPrimary,
  },
  subtitle: {
    ...typography.caption,
    color: colors.textMuted,
    marginTop: 2,
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm + 2,
    borderRadius: radius.full,
    gap: 4,
    ...shadows.card,
  },
  addButtonText: {
    ...typography.bodyMedium,
    color: colors.textInverse,
    fontWeight: '700',
  },
  indicatorRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  indicatorCard: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    borderLeftWidth: 4,
    ...shadows.card,
  },
  indicatorHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 4,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: radius.full,
  },
  indicatorLabel: {
    ...typography.caption,
    color: colors.textSecondary,
    fontWeight: '600',
  },
  indicatorAmount: {
    ...typography.h2,
    fontWeight: '700',
  },
  listContent: {
    paddingBottom: spacing.xl,
  },
  emptyListContent: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingBottom: spacing.xl,
  },
  centerState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
  },
  stateText: {
    ...typography.body,
    color: colors.textSecondary,
  },
});
