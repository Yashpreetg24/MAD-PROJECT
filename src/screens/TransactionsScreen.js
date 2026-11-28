import React, { useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  FlatList,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

import EmptyState from '../components/EmptyState';
import ScreenContainer from '../components/ScreenContainer';
import TransactionItem from '../components/TransactionItem';
import {
  ALL_CATEGORIES,
  EXPENSE_CATEGORIES,
  INCOME_CATEGORIES,
  TRANSACTION_TYPES,
} from '../constants/categories';
import { useTransactions } from '../context/TransactionContext';
import { colors, radius, shadows, spacing, typography } from '../theme';
import { formatCurrency } from '../utils/formatters';

const TYPE_FILTERS = [
  { id: 'all', label: 'All' },
  { id: TRANSACTION_TYPES.INCOME, label: 'Income' },
  { id: TRANSACTION_TYPES.EXPENSE, label: 'Expenses' },
];

export default function TransactionsScreen() {
  const navigation = useNavigation();
  const { transactions, summary, isLoading, error, deleteTransaction } =
    useTransactions();

  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');

  const { incomeCount, expenseCount, totalIncome, totalExpenses } = summary;

  const availableCategories = useMemo(() => {
    if (typeFilter === TRANSACTION_TYPES.INCOME) return INCOME_CATEGORIES;
    if (typeFilter === TRANSACTION_TYPES.EXPENSE) return EXPENSE_CATEGORIES;
    return ALL_CATEGORIES;
  }, [typeFilter]);

  const filteredTransactions = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return transactions.filter((item) => {
      if (typeFilter !== 'all' && item.type !== typeFilter) {
        return false;
      }
      if (categoryFilter !== 'all' && item.category !== categoryFilter) {
        return false;
      }
      if (query) {
        const titleMatch = item.title?.toLowerCase().includes(query);
        const descMatch = item.description?.toLowerCase().includes(query);
        if (!titleMatch && !descMatch) {
          return false;
        }
      }
      return true;
    });
  }, [transactions, typeFilter, categoryFilter, searchQuery]);

  const hasActiveFilters =
    searchQuery.trim().length > 0 ||
    typeFilter !== 'all' ||
    categoryFilter !== 'all';

  const handleTypeFilterChange = (nextType) => {
    setTypeFilter(nextType);
    setCategoryFilter('all');
  };

  const resetFilters = () => {
    setSearchQuery('');
    setTypeFilter('all');
    setCategoryFilter('all');
  };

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

  return (
    <ScreenContainer>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Text style={styles.title}>Transactions</Text>
          <Text style={styles.subtitle}>
            {filteredTransactions.length} of {transactions.length}{' '}
            {transactions.length === 1 ? 'entry' : 'entries'}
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
          <Text
            style={[styles.indicatorAmount, { color: colors.income }]}
            numberOfLines={1}
            adjustsFontSizeToFit
          >
            +{formatCurrency(totalIncome)}
          </Text>
        </View>

        <View style={[styles.indicatorCard, { borderLeftColor: colors.expense }]}>
          <View style={styles.indicatorHeader}>
            <View style={[styles.dot, { backgroundColor: colors.expense }]} />
            <Text style={styles.indicatorLabel}>Expenses ({expenseCount})</Text>
          </View>
          <Text
            style={[styles.indicatorAmount, { color: colors.expense }]}
            numberOfLines={1}
            adjustsFontSizeToFit
          >
            -{formatCurrency(totalExpenses)}
          </Text>
        </View>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <Ionicons name="search-outline" size={18} color={colors.textMuted} />
        <TextInput
          style={styles.searchInput}
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholder="Search by title or description..."
          placeholderTextColor={colors.textMuted}
        />
        {searchQuery.length > 0 ? (
          <TouchableOpacity onPress={() => setSearchQuery('')}>
            <Ionicons name="close-circle" size={18} color={colors.textMuted} />
          </TouchableOpacity>
        ) : null}
      </View>

      {/* Type Filter Tabs */}
      <View style={styles.typeFilterRow}>
        {TYPE_FILTERS.map((tab) => {
          const isActive = typeFilter === tab.id;
          return (
            <TouchableOpacity
              key={tab.id}
              style={[styles.typeTab, isActive && styles.typeTabActive]}
              activeOpacity={0.8}
              onPress={() => handleTypeFilterChange(tab.id)}
            >
              <Text
                style={[styles.typeTabText, isActive && styles.typeTabTextActive]}
              >
                {tab.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Category Filter Chips */}
      <View style={styles.categoryScrollWrapper}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoryScrollContent}
        >
          <TouchableOpacity
            style={[
              styles.categoryPill,
              categoryFilter === 'all' && styles.categoryPillActive,
            ]}
            onPress={() => setCategoryFilter('all')}
          >
            <Text
              style={[
                styles.categoryPillText,
                categoryFilter === 'all' && styles.categoryPillTextActive,
              ]}
            >
              All Categories
            </Text>
          </TouchableOpacity>

          {availableCategories.map((cat) => {
            const isSelected = categoryFilter === cat.id;
            return (
              <TouchableOpacity
                key={cat.id}
                style={[
                  styles.categoryPill,
                  isSelected && {
                    backgroundColor: cat.bgColor,
                    borderColor: cat.color,
                  },
                ]}
                onPress={() => setCategoryFilter(cat.id)}
              >
                <Ionicons
                  name={cat.icon}
                  size={14}
                  color={isSelected ? cat.color : colors.textSecondary}
                />
                <Text
                  style={[
                    styles.categoryPillText,
                    isSelected && { color: cat.color, fontWeight: '700' },
                  ]}
                >
                  {cat.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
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
          data={filteredTransactions}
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
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={
            filteredTransactions.length === 0
              ? styles.emptyListContent
              : styles.listContent
          }
          ListEmptyComponent={
            hasActiveFilters ? (
              <View>
                <EmptyState
                  icon="filter-outline"
                  title="No matching transactions"
                  subtitle="Try adjusting your search or selected filters."
                />
                <TouchableOpacity
                  style={styles.resetButton}
                  activeOpacity={0.85}
                  onPress={resetFilters}
                >
                  <Text style={styles.resetButtonText}>Reset Filters</Text>
                </TouchableOpacity>
              </View>
            ) : (
              <EmptyState
                icon="receipt-outline"
                title="No transactions recorded"
                subtitle="Your income and expense history will appear here once you add your first transaction."
              />
            )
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
  headerLeft: {
    flex: 1,
    minWidth: 0,
    marginRight: spacing.sm,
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
    minWidth: 0,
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
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md - 2,
    paddingVertical: spacing.sm,
    marginBottom: spacing.sm,
    gap: spacing.sm,
  },
  searchInput: {
    flex: 1,
    ...typography.body,
    color: colors.textPrimary,
    paddingVertical: 2,
  },
  typeFilterRow: {
    flexDirection: 'row',
    backgroundColor: colors.surfaceAlt,
    borderRadius: radius.md,
    padding: 4,
    marginBottom: spacing.sm,
    gap: 4,
  },
  typeTab: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: spacing.xs + 4,
    borderRadius: radius.sm,
  },
  typeTabActive: {
    backgroundColor: colors.surface,
    ...shadows.card,
  },
  typeTabText: {
    ...typography.caption,
    color: colors.textSecondary,
    fontWeight: '600',
  },
  typeTabTextActive: {
    color: colors.primary,
    fontWeight: '700',
  },
  categoryScrollWrapper: {
    marginBottom: spacing.md,
  },
  categoryScrollContent: {
    gap: spacing.sm,
    paddingRight: spacing.md,
  },
  categoryPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.full,
    paddingHorizontal: spacing.md - 4,
    paddingVertical: 6,
    gap: 6,
  },
  categoryPillActive: {
    backgroundColor: colors.primaryLight,
    borderColor: colors.primary,
  },
  categoryPillText: {
    ...typography.caption,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  categoryPillTextActive: {
    color: colors.primaryDark,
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
  resetButton: {
    alignSelf: 'center',
    marginTop: spacing.md,
    backgroundColor: colors.primaryLight,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm + 2,
    borderRadius: radius.full,
  },
  resetButtonText: {
    ...typography.bodyMedium,
    color: colors.primaryDark,
    fontWeight: '700',
  },
});
