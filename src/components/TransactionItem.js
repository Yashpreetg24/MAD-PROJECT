import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { getCategoryById, TRANSACTION_TYPES } from '../constants/categories';
import { colors, radius, shadows, spacing, typography } from '../theme';
import { formatCurrency, formatDate } from '../utils/formatters';

export default function TransactionItem({ transaction, onPress, onDelete }) {
  const category = getCategoryById(transaction.category);
  const isIncome = transaction.type === TRANSACTION_TYPES.INCOME;
  const amountPrefix = isIncome ? '+' : '-';
  const amountColor = isIncome ? colors.income : colors.expense;

  const content = (
    <View style={styles.container}>
      <View style={[styles.iconWrapper, { backgroundColor: category.bgColor }]}>
        <Ionicons name={category.icon} size={20} color={category.color} />
      </View>

      <View style={styles.details}>
        <Text style={styles.title} numberOfLines={1}>
          {transaction.title}
        </Text>
        <Text style={styles.meta} numberOfLines={1}>
          {category.label} • {formatDate(transaction.date)}
        </Text>
      </View>

      <Text style={[styles.amount, { color: amountColor }]}>
        {amountPrefix}
        {formatCurrency(transaction.amount)}
      </Text>

      {onDelete ? (
        <TouchableOpacity
          style={styles.deleteButton}
          onPress={onDelete}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          activeOpacity={0.7}
        >
          <Ionicons name="trash-outline" size={18} color={colors.textMuted} />
        </TouchableOpacity>
      ) : null}
    </View>
  );

  if (onPress) {
    return (
      <TouchableOpacity onPress={onPress} activeOpacity={0.7}>
        {content}
      </TouchableOpacity>
    );
  }

  return content;
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: spacing.md,
    marginBottom: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border,
    ...shadows.card,
  },
  iconWrapper: {
    width: 44,
    height: 44,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  details: {
    flex: 1,
    minWidth: 0,
    marginRight: spacing.sm,
  },
  title: {
    ...typography.bodyMedium,
    color: colors.textPrimary,
    marginBottom: 2,
  },
  meta: {
    ...typography.caption,
    color: colors.textMuted,
  },
  amount: {
    ...typography.bodyMedium,
    fontWeight: '700',
    flexShrink: 0,
  },
  deleteButton: {
    marginLeft: spacing.sm,
    padding: 4,
  },
});
