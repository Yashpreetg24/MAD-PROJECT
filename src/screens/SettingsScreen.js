import React, { useState } from 'react';
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import Card from '../components/Card';
import ScreenContainer from '../components/ScreenContainer';
import SectionHeader from '../components/SectionHeader';
import { CURRENCY } from '../constants/categories';
import { useTransactions } from '../context/TransactionContext';
import { colors, radius, spacing, typography } from '../theme';

function InfoRow({ icon, label, value, isLast = false }) {
  return (
    <View style={[styles.infoRow, isLast && styles.infoRowLast]}>
      <View style={styles.infoLeft}>
        <View style={styles.infoIconBox}>
          <Ionicons name={icon} size={18} color={colors.primary} />
        </View>
        <Text style={styles.infoLabel}>{label}</Text>
      </View>
      <Text style={styles.infoValue}>{value}</Text>
    </View>
  );
}

export default function SettingsScreen() {
  const { transactions, clearAllTransactions } = useTransactions();
  const [isClearing, setIsClearing] = useState(false);

  const handleClearAll = () => {
    if (transactions.length === 0 || isClearing) return;

    Alert.alert(
      'Clear All Data',
      `This will permanently delete all ${transactions.length} saved ${
        transactions.length === 1 ? 'transaction' : 'transactions'
      } from your device. This action cannot be undone.`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Clear All',
          style: 'destructive',
          onPress: async () => {
            try {
              setIsClearing(true);
              await clearAllTransactions();
              Alert.alert(
                'Data Cleared',
                'All transaction history has been removed.'
              );
            } catch (err) {
              Alert.alert(
                'Error',
                err?.message || 'Failed to clear transaction data.'
              );
            } finally {
              setIsClearing(false);
            }
          },
        },
      ]
    );
  };

  return (
    <ScreenContainer>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.header}>
          <Text style={styles.title}>Settings</Text>
          <Text style={styles.subtitle}>
            Preferences, local storage, and app details
          </Text>
        </View>

        {/* Currency & Preferences */}
        <SectionHeader title="Preferences" />
        <Card>
          <InfoRow
            icon="cash-outline"
            label="Currency"
            value={`Indian Rupee (${CURRENCY.code} • ${CURRENCY.symbol})`}
          />
          <InfoRow
            icon="globe-outline"
            label="Number Format"
            value="Indian (en-IN)"
          />
          <InfoRow
            icon="save-outline"
            label="Storage Mode"
            value="Local Offline (AsyncStorage)"
            isLast
          />
        </Card>

        {/* Data Management */}
        <SectionHeader title="Data Management" />
        <Card>
          <View style={styles.dataSummaryRow}>
            <View style={styles.dataTextGroup}>
              <Text style={styles.dataTitle}>Stored Transactions</Text>
              <Text style={styles.dataSubtitle}>
                {transactions.length}{' '}
                {transactions.length === 1 ? 'entry' : 'entries'} saved on this
                device
              </Text>
            </View>
            <View style={styles.countBadge}>
              <Text style={styles.countBadgeText}>{transactions.length}</Text>
            </View>
          </View>

          <TouchableOpacity
            style={[
              styles.clearButton,
              (transactions.length === 0 || isClearing) &&
                styles.clearButtonDisabled,
            ]}
            activeOpacity={0.8}
            disabled={transactions.length === 0 || isClearing}
            onPress={handleClearAll}
          >
            <Ionicons
              name="trash-outline"
              size={18}
              color={
                transactions.length === 0 ? colors.textMuted : colors.expense
              }
            />
            <Text
              style={[
                styles.clearButtonText,
                transactions.length === 0 && styles.clearButtonTextDisabled,
              ]}
            >
              {isClearing ? 'Clearing Data...' : 'Clear All Transaction Data'}
            </Text>
          </TouchableOpacity>
        </Card>

        {/* Application Information */}
        <SectionHeader title="About ExpenseFlow" />
        <Card>
          <InfoRow icon="wallet-outline" label="Application" value="ExpenseFlow" />
          <InfoRow icon="information-circle-outline" label="Version" value="1.0.0" />
          <InfoRow
            icon="phone-portrait-outline"
            label="Platform"
            value="React Native • Expo"
            isLast
          />
        </Card>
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
    marginBottom: spacing.sm,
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
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing.sm + 4,
    borderBottomWidth: 1,
    borderBottomColor: colors.divider,
  },
  infoRowLast: {
    borderBottomWidth: 0,
    paddingBottom: 0,
  },
  infoLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginRight: spacing.sm,
  },
  infoIconBox: {
    width: 32,
    height: 32,
    borderRadius: radius.sm,
    backgroundColor: colors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  infoLabel: {
    ...typography.bodyMedium,
    color: colors.textPrimary,
  },
  infoValue: {
    ...typography.caption,
    color: colors.textSecondary,
    fontWeight: '600',
    flexShrink: 1,
    textAlign: 'right',
  },
  dataSummaryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
  },
  dataTextGroup: {
    flex: 1,
    minWidth: 0,
    marginRight: spacing.sm,
  },
  dataTitle: {
    ...typography.bodyMedium,
    color: colors.textPrimary,
  },
  dataSubtitle: {
    ...typography.caption,
    color: colors.textMuted,
    marginTop: 2,
  },
  countBadge: {
    backgroundColor: colors.surfaceAlt,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs + 2,
    borderRadius: radius.full,
  },
  countBadgeText: {
    ...typography.bodyMedium,
    color: colors.textPrimary,
    fontWeight: '700',
  },
  clearButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.expenseBg,
    borderWidth: 1,
    borderColor: '#FECACA',
    borderRadius: radius.md,
    paddingVertical: spacing.sm + 4,
    gap: spacing.sm,
  },
  clearButtonDisabled: {
    backgroundColor: colors.surfaceAlt,
    borderColor: colors.border,
  },
  clearButtonText: {
    ...typography.bodyMedium,
    color: colors.expense,
    fontWeight: '700',
  },
  clearButtonTextDisabled: {
    color: colors.textMuted,
  },
});
