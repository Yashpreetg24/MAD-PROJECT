import React from 'react';
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

import Card from '../components/Card';
import EmptyState from '../components/EmptyState';
import ScreenContainer from '../components/ScreenContainer';
import SectionHeader from '../components/SectionHeader';
import TransactionItem from '../components/TransactionItem';
import { useTransactions } from '../context/TransactionContext';
import { colors, radius, shadows, spacing, typography } from '../theme';
import { formatCurrency } from '../utils/formatters';

export default function DashboardScreen() {
  const navigation = useNavigation();
  const { transactions, summary, isLoading, error } = useTransactions();

  const {
    totalBalance,
    totalIncome,
    totalExpenses,
    monthlyIncome,
    monthlyExpenses,
  } = summary;
  const recentTransactions = transactions.slice(0, 5);

  const currentMonthLabel = new Date().toLocaleDateString('en-IN', {
    month: 'long',
    year: 'numeric',
  });

  const referenceIncome = monthlyIncome > 0 ? monthlyIncome : totalIncome;
  const expenseRatio =
    referenceIncome > 0 ? Math.min(monthlyExpenses / referenceIncome, 1) : 0;
  const isHighSpend = expenseRatio >= 0.9;

  return (
    <ScreenContainer>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <Text style={styles.appTitle}>ExpenseFlow</Text>
            <Text style={styles.greeting}>Welcome back!</Text>
          </View>
          <View style={styles.monthBadge}>
            <Ionicons name="calendar-outline" size={14} color={colors.primary} />
            <Text style={styles.monthBadgeText}>{currentMonthLabel}</Text>
          </View>
        </View>

        {/* Total Balance Hero Card */}
        <View style={styles.balanceCard}>
          <View style={styles.balanceTopRow}>
            <Text style={styles.balanceLabel}>Total Balance</Text>
            <View style={styles.currencyPill}>
              <Text style={styles.currencyPillText}>INR</Text>
            </View>
          </View>
          <Text
            style={styles.balanceAmount}
            numberOfLines={1}
            adjustsFontSizeToFit
          >
            {formatCurrency(totalBalance)}
          </Text>

          <View style={styles.statsDivider} />

          <View style={styles.incomeExpenseRow}>
            <View style={styles.statBox}>
              <View style={[styles.statIcon, { backgroundColor: 'rgba(16, 185, 129, 0.18)' }]}>
                <Ionicons name="arrow-down" size={16} color={colors.income} />
              </View>
              <View style={styles.statTextGroup}>
                <Text style={styles.statLabel}>Total Income</Text>
                <Text
                  style={styles.statValue}
                  numberOfLines={1}
                  adjustsFontSizeToFit
                >
                  {formatCurrency(totalIncome)}
                </Text>
              </View>
            </View>

            <View style={styles.statBox}>
              <View style={[styles.statIcon, { backgroundColor: 'rgba(239, 68, 68, 0.18)' }]}>
                <Ionicons name="arrow-up" size={16} color={colors.expense} />
              </View>
              <View style={styles.statTextGroup}>
                <Text style={styles.statLabel}>Total Expenses</Text>
                <Text
                  style={styles.statValue}
                  numberOfLines={1}
                  adjustsFontSizeToFit
                >
                  {formatCurrency(totalExpenses)}
                </Text>
              </View>
            </View>
          </View>
        </View>

        {/* Quick Action Button */}
        <TouchableOpacity
          style={styles.quickAddButton}
          activeOpacity={0.85}
          onPress={() => navigation.navigate('AddTransaction')}
        >
          <Ionicons name="add-circle" size={22} color={colors.textInverse} />
          <Text style={styles.quickAddText}>Add Transaction</Text>
        </TouchableOpacity>

        {/* Monthly Expense Summary */}
        <SectionHeader
          title="Spending Overview"
          actionLabel="Analytics"
          onActionPress={() => navigation.navigate('Analytics')}
        />
        <Card>
          <View style={styles.summaryRow}>
            <View style={styles.summaryTextGroup}>
              <Text style={styles.summaryLabel}>This Month&apos;s Expenses</Text>
              <Text
                style={styles.summaryAmount}
                numberOfLines={1}
                adjustsFontSizeToFit
              >
                {formatCurrency(monthlyExpenses)}
              </Text>
            </View>
            <View style={styles.summaryIconBox}>
              <Ionicons name="trending-down-outline" size={22} color={colors.primary} />
            </View>
          </View>

          <View style={styles.progressTrack}>
            <View
              style={[
                styles.progressFill,
                {
                  width: `${Math.round(expenseRatio * 100)}%`,
                  backgroundColor: isHighSpend ? colors.expense : colors.primary,
                },
              ]}
            />
          </View>
          <Text style={styles.progressCaption}>
            {referenceIncome > 0
              ? `${Math.round(expenseRatio * 100)}% of ${
                  monthlyIncome > 0 ? "this month's" : 'total'
                } income spent`
              : 'Add income and expenses to track your monthly spending ratio'}
          </Text>
        </Card>

        {/* Recent Transactions */}
        <SectionHeader
          title="Recent Transactions"
          actionLabel="See All"
          onActionPress={() => navigation.navigate('Transactions')}
        />
        {isLoading ? (
          <Card style={styles.stateCard}>
            <ActivityIndicator size="small" color={colors.primary} />
            <Text style={styles.stateText}>Loading saved transactions...</Text>
          </Card>
        ) : error ? (
          <EmptyState
            icon="alert-circle-outline"
            title="Unable to load transactions"
            subtitle={error}
          />
        ) : recentTransactions.length === 0 ? (
          <EmptyState
            icon="receipt-outline"
            title="No transactions yet"
            subtitle="Tap Add Transaction above to record your first income or expense."
          />
        ) : (
          recentTransactions.map((item) => (
            <TransactionItem
              key={item.id}
              transaction={item}
              onPress={() =>
                navigation.navigate('AddTransaction', { transaction: item })
              }
            />
          ))
        )}
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  scrollContent: {
    paddingTop: spacing.md,
    paddingBottom: spacing.xl,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
  },
  headerLeft: {
    flex: 1,
    marginRight: spacing.sm,
  },
  greeting: {
    ...typography.caption,
    color: colors.textMuted,
    marginTop: 2,
  },
  appTitle: {
    ...typography.h1,
    color: colors.textPrimary,
  },
  monthBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primaryLight,
    paddingHorizontal: spacing.sm + 4,
    paddingVertical: spacing.xs + 2,
    borderRadius: radius.full,
    gap: 6,
  },
  monthBadgeText: {
    ...typography.label,
    color: colors.primaryDark,
  },
  balanceCard: {
    backgroundColor: colors.textPrimary,
    borderRadius: radius.xl,
    padding: spacing.lg,
    marginBottom: spacing.md,
    ...shadows.floating,
  },
  balanceTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  balanceLabel: {
    ...typography.body,
    color: '#CBD5E1',
  },
  currencyPill: {
    backgroundColor: 'rgba(255, 255, 255, 0.12)',
    paddingHorizontal: spacing.sm + 2,
    paddingVertical: 3,
    borderRadius: radius.full,
  },
  currencyPillText: {
    ...typography.label,
    color: colors.textInverse,
  },
  balanceAmount: {
    ...typography.hero,
    color: colors.textInverse,
    marginTop: spacing.xs,
  },
  statsDivider: {
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.12)',
    marginVertical: spacing.md,
  },
  incomeExpenseRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: spacing.md,
  },
  statBox: {
    flex: 1,
    minWidth: 0,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  statTextGroup: {
    flex: 1,
    minWidth: 0,
  },
  statIcon: {
    width: 34,
    height: 34,
    borderRadius: radius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statLabel: {
    ...typography.caption,
    color: '#94A3B8',
  },
  statValue: {
    ...typography.bodyMedium,
    color: colors.textInverse,
    fontWeight: '700',
    marginTop: 1,
  },
  quickAddButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primary,
    borderRadius: radius.md,
    paddingVertical: spacing.md - 2,
    gap: spacing.sm,
    ...shadows.card,
  },
  quickAddText: {
    ...typography.bodyMedium,
    color: colors.textInverse,
    fontWeight: '700',
  },
  summaryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
  },
  summaryTextGroup: {
    flex: 1,
    minWidth: 0,
    marginRight: spacing.sm,
  },
  summaryLabel: {
    ...typography.caption,
    color: colors.textMuted,
    marginBottom: 4,
  },
  summaryAmount: {
    ...typography.h1,
    color: colors.textPrimary,
  },
  summaryIconBox: {
    width: 44,
    height: 44,
    borderRadius: radius.md,
    backgroundColor: colors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  progressTrack: {
    height: 8,
    backgroundColor: colors.surfaceAlt,
    borderRadius: radius.full,
    overflow: 'hidden',
    marginBottom: spacing.sm,
  },
  progressFill: {
    height: '100%',
    backgroundColor: colors.primary,
    borderRadius: radius.full,
  },
  progressCaption: {
    ...typography.caption,
    color: colors.textMuted,
  },
  stateCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    paddingVertical: spacing.lg,
  },
  stateText: {
    ...typography.body,
    color: colors.textSecondary,
  },
});
