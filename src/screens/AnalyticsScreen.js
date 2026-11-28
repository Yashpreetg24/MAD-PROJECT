import React, { useMemo } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import Card from '../components/Card';
import EmptyState from '../components/EmptyState';
import ScreenContainer from '../components/ScreenContainer';
import SectionHeader from '../components/SectionHeader';
import { TRANSACTION_TYPES } from '../constants/categories';
import { useTransactions } from '../context/TransactionContext';
import { colors, radius, spacing, typography } from '../theme';
import {
  calculateCategoryBreakdown,
  calculateMonthlyTrend,
} from '../utils/calculations';
import { formatCompactCurrency, formatCurrency } from '../utils/formatters';

export default function AnalyticsScreen() {
  const { transactions, summary } = useTransactions();
  const { totalIncome, totalExpenses, monthlyExpenses, monthlyIncome } = summary;

  const categoryBreakdown = useMemo(
    () => calculateCategoryBreakdown(transactions, TRANSACTION_TYPES.EXPENSE),
    [transactions]
  );

  const monthlyTrend = useMemo(
    () => calculateMonthlyTrend(transactions, 6),
    [transactions]
  );

  const maxMonthlyExpense = useMemo(
    () => Math.max(...monthlyTrend.map((m) => m.expenses), 1),
    [monthlyTrend]
  );

  const totalCombined = totalIncome + totalExpenses;
  const incomeShare =
    totalCombined > 0 ? Math.round((totalIncome / totalCombined) * 100) : 50;
  const expenseShare = totalCombined > 0 ? 100 - incomeShare : 50;
  const savingsRate =
    totalIncome > 0
      ? Math.round(((totalIncome - totalExpenses) / totalIncome) * 100)
      : 0;

  return (
    <ScreenContainer>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.header}>
          <Text style={styles.title}>Analytics</Text>
          <Text style={styles.subtitle}>
            Insights from {transactions.length}{' '}
            {transactions.length === 1 ? 'transaction' : 'transactions'}
          </Text>
        </View>

        {transactions.length === 0 ? (
          <EmptyState
            icon="pie-chart-outline"
            title="No analytics data yet"
            subtitle="Record income and expenses to see your category breakdown and monthly spending trends."
          />
        ) : (
          <>
            {/* Monthly Overview */}
            <View style={styles.kpiRow}>
              <Card style={styles.kpiCard}>
                <Text style={styles.kpiLabel}>Monthly Expenses</Text>
                <Text
                  style={[styles.kpiValue, { color: colors.expense }]}
                  numberOfLines={1}
                  adjustsFontSizeToFit
                >
                  {formatCurrency(monthlyExpenses)}
                </Text>
              </Card>
              <Card style={styles.kpiCard}>
                <Text style={styles.kpiLabel}>Monthly Income</Text>
                <Text
                  style={[styles.kpiValue, { color: colors.income }]}
                  numberOfLines={1}
                  adjustsFontSizeToFit
                >
                  {formatCurrency(monthlyIncome)}
                </Text>
              </Card>
            </View>

            {/* Income vs Expense Comparison */}
            <SectionHeader title="Income vs Expenses" />
            <Card>
              <View style={styles.comparisonHeader}>
                <Text style={styles.comparisonSubtitle}>Overall Cashflow Split</Text>
                <View
                  style={[
                    styles.savingsBadge,
                    {
                      backgroundColor:
                        savingsRate >= 0 ? colors.incomeBg : colors.expenseBg,
                    },
                  ]}
                >
                  <Text
                    style={[
                      styles.savingsBadgeText,
                      { color: savingsRate >= 0 ? colors.income : colors.expense },
                    ]}
                  >
                    {savingsRate >= 0
                      ? `${savingsRate}% Saved`
                      : `${Math.abs(savingsRate)}% Deficit`}
                  </Text>
                </View>
              </View>

              <View style={styles.stackedBar}>
                <View
                  style={[
                    styles.stackedIncome,
                    { flex: Math.max(incomeShare, 4) },
                  ]}
                />
                <View
                  style={[
                    styles.stackedExpense,
                    { flex: Math.max(expenseShare, 4) },
                  ]}
                />
              </View>

              <View style={styles.legendRow}>
                <View style={styles.legendItem}>
                  <View
                    style={[styles.legendDot, { backgroundColor: colors.income }]}
                  />
                  <Text style={styles.legendText}>
                    Income ({incomeShare}%): {formatCurrency(totalIncome)}
                  </Text>
                </View>
                <View style={styles.legendItem}>
                  <View
                    style={[styles.legendDot, { backgroundColor: colors.expense }]}
                  />
                  <Text style={styles.legendText}>
                    Expenses ({expenseShare}%): {formatCurrency(totalExpenses)}
                  </Text>
                </View>
              </View>
            </Card>

            {/* Monthly Spending Visualization */}
            <SectionHeader title="6-Month Spending Trend" />
            <Card>
              <View style={styles.chartArea}>
                {monthlyTrend.map((bucket) => {
                  const heightPercent = Math.round(
                    (bucket.expenses / maxMonthlyExpense) * 100
                  );
                  return (
                    <View key={bucket.key} style={styles.barColumn}>
                      <Text
                        style={styles.barAmount}
                        numberOfLines={1}
                        adjustsFontSizeToFit
                      >
                        {bucket.expenses > 0
                          ? formatCompactCurrency(bucket.expenses)
                          : '—'}
                      </Text>
                      <View style={styles.barTrack}>
                        <View
                          style={[
                            styles.barFill,
                            {
                              height: `${Math.max(
                                bucket.expenses > 0 ? heightPercent : 0,
                                bucket.expenses > 0 ? 8 : 0
                              )}%`,
                            },
                          ]}
                        />
                      </View>
                      <Text style={styles.barLabel}>{bucket.label}</Text>
                    </View>
                  );
                })}
              </View>
            </Card>

            {/* Category-wise Expense Breakdown */}
            <SectionHeader title="Category Breakdown" />
            {categoryBreakdown.length === 0 ? (
              <EmptyState
                icon="pricetag-outline"
                title="No expenses categorized yet"
                subtitle="Add an expense transaction to view category-wise spending."
              />
            ) : (
              <Card>
                {categoryBreakdown.map((item, index) => (
                  <View
                    key={item.categoryId}
                    style={[
                      styles.categoryRow,
                      index === categoryBreakdown.length - 1 &&
                        styles.categoryRowLast,
                    ]}
                  >
                    <View style={styles.categoryTopRow}>
                      <View style={styles.categoryLeft}>
                        <View
                          style={[
                            styles.categoryIcon,
                            { backgroundColor: item.bgColor },
                          ]}
                        >
                          <Ionicons
                            name={item.icon}
                            size={16}
                            color={item.color}
                          />
                        </View>
                        <View style={styles.categoryTextGroup}>
                          <Text style={styles.categoryName} numberOfLines={1}>
                            {item.label}
                          </Text>
                          <Text style={styles.categoryCount}>
                            {item.count}{' '}
                            {item.count === 1 ? 'transaction' : 'transactions'}
                          </Text>
                        </View>
                      </View>

                      <View style={styles.categoryRight}>
                        <Text style={styles.categoryAmount}>
                          {formatCurrency(item.total)}
                        </Text>
                        <Text style={styles.categoryPercent}>
                          {item.percentage.toFixed(1)}%
                        </Text>
                      </View>
                    </View>

                    <View style={styles.categoryBarTrack}>
                      <View
                        style={[
                          styles.categoryBarFill,
                          {
                            width: `${Math.min(item.percentage, 100)}%`,
                            backgroundColor: item.color,
                          },
                        ]}
                      />
                    </View>
                  </View>
                ))}
              </Card>
            )}
          </>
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
  kpiRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  kpiCard: {
    flex: 1,
    minWidth: 0,
  },
  kpiLabel: {
    ...typography.caption,
    color: colors.textMuted,
    marginBottom: 4,
  },
  kpiValue: {
    ...typography.h2,
    fontWeight: '700',
  },
  comparisonHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
  },
  comparisonSubtitle: {
    ...typography.bodyMedium,
    color: colors.textPrimary,
  },
  savingsBadge: {
    paddingHorizontal: spacing.sm + 2,
    paddingVertical: 4,
    borderRadius: radius.full,
  },
  savingsBadgeText: {
    ...typography.label,
  },
  stackedBar: {
    flexDirection: 'row',
    height: 14,
    borderRadius: radius.full,
    overflow: 'hidden',
    gap: 3,
    marginBottom: spacing.md,
  },
  stackedIncome: {
    backgroundColor: colors.income,
    borderRadius: radius.full,
  },
  stackedExpense: {
    backgroundColor: colors.expense,
    borderRadius: radius.full,
  },
  legendRow: {
    gap: spacing.xs + 2,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  legendDot: {
    width: 10,
    height: 10,
    borderRadius: radius.full,
  },
  legendText: {
    ...typography.caption,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  chartArea: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    height: 160,
    paddingTop: spacing.sm,
    gap: spacing.xs,
  },
  barColumn: {
    flex: 1,
    alignItems: 'center',
    height: '100%',
  },
  barAmount: {
    fontSize: 10,
    color: colors.textMuted,
    marginBottom: 4,
  },
  barTrack: {
    flex: 1,
    width: 24,
    backgroundColor: colors.surfaceAlt,
    borderRadius: radius.sm,
    justifyContent: 'flex-end',
    overflow: 'hidden',
  },
  barFill: {
    width: '100%',
    backgroundColor: colors.primary,
    borderRadius: radius.sm,
  },
  barLabel: {
    ...typography.label,
    color: colors.textSecondary,
    marginTop: 6,
  },
  categoryRow: {
    marginBottom: spacing.md,
    paddingBottom: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.divider,
  },
  categoryRowLast: {
    marginBottom: 0,
    paddingBottom: 0,
    borderBottomWidth: 0,
  },
  categoryTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.sm,
  },
  categoryLeft: {
    flex: 1,
    minWidth: 0,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginRight: spacing.sm,
  },
  categoryTextGroup: {
    flex: 1,
    minWidth: 0,
  },
  categoryIcon: {
    width: 34,
    height: 34,
    borderRadius: radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  categoryName: {
    ...typography.bodyMedium,
    color: colors.textPrimary,
  },
  categoryCount: {
    ...typography.caption,
    color: colors.textMuted,
  },
  categoryRight: {
    alignItems: 'flex-end',
    flexShrink: 0,
  },
  categoryAmount: {
    ...typography.bodyMedium,
    color: colors.textPrimary,
    fontWeight: '700',
  },
  categoryPercent: {
    ...typography.caption,
    color: colors.textMuted,
  },
  categoryBarTrack: {
    height: 8,
    backgroundColor: colors.surfaceAlt,
    borderRadius: radius.full,
    overflow: 'hidden',
  },
  categoryBarFill: {
    height: '100%',
    borderRadius: radius.full,
  },
});
