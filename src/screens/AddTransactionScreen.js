import React, { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation, useRoute } from '@react-navigation/native';

import ScreenContainer from '../components/ScreenContainer';
import {
  CURRENCY,
  EXPENSE_CATEGORIES,
  INCOME_CATEGORIES,
  TRANSACTION_TYPES,
} from '../constants/categories';
import { useTransactions } from '../context/TransactionContext';
import { colors, radius, shadows, spacing, typography } from '../theme';
import { parseLocalDate, toLocalISODate } from '../utils/formatters';

function getTodayISO() {
  return toLocalISODate(new Date());
}

function getYesterdayISO() {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return toLocalISODate(d);
}

export default function AddTransactionScreen() {
  const navigation = useNavigation();
  const route = useRoute();
  const editingTransaction = route.params?.transaction || null;
  const isEditing = Boolean(editingTransaction);

  const { addTransaction, updateTransaction, deleteTransaction } =
    useTransactions();

  const [type, setType] = useState(
    editingTransaction?.type || TRANSACTION_TYPES.EXPENSE
  );
  const [title, setTitle] = useState(editingTransaction?.title || '');
  const [amount, setAmount] = useState(
    editingTransaction ? String(editingTransaction.amount) : ''
  );
  const [category, setCategory] = useState(
    editingTransaction?.category || EXPENSE_CATEGORIES[0].id
  );
  const [date, setDate] = useState(editingTransaction?.date || getTodayISO());
  const [description, setDescription] = useState(
    editingTransaction?.description || ''
  );
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const categories =
    type === TRANSACTION_TYPES.INCOME ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;

  const handleTypeChange = (nextType) => {
    setType(nextType);
    const defaultCat =
      nextType === TRANSACTION_TYPES.INCOME
        ? INCOME_CATEGORIES[0].id
        : EXPENSE_CATEGORIES[0].id;
    setCategory(defaultCat);
    if (errors.category) {
      setErrors((prev) => ({ ...prev, category: null }));
    }
  };

  const clearError = (field) => {
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: null }));
    }
  };

  const validateForm = () => {
    const nextErrors = {};

    if (!title.trim()) {
      nextErrors.title = 'Please enter a transaction title.';
    }

    const parsedAmount = Number(amount);
    if (
      !amount.trim() ||
      !Number.isFinite(parsedAmount) ||
      parsedAmount <= 0 ||
      parsedAmount > 100000000
    ) {
      nextErrors.amount = 'Enter a valid amount between ₹1 and ₹10,00,00,000.';
    }

    if (!category) {
      nextErrors.category = 'Please select a category.';
    }

    if (!parseLocalDate(date)) {
      nextErrors.date = 'Enter a valid calendar date in YYYY-MM-DD format.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSave = async () => {
    if (!validateForm() || isSubmitting) return;

    try {
      setIsSubmitting(true);
      if (isEditing) {
        await updateTransaction({
          ...editingTransaction,
          title,
          amount,
          type,
          category,
          date,
          description,
        });
      } else {
        await addTransaction({
          title,
          amount,
          type,
          category,
          date,
          description,
        });
      }
      navigation.goBack();
    } catch (err) {
      Alert.alert(
        'Save Failed',
        err?.message || 'Could not save the transaction. Please try again.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = () => {
    if (!editingTransaction) return;
    Alert.alert(
      'Delete Transaction',
      `Are you sure you want to delete "${editingTransaction.title}"?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              setIsSubmitting(true);
              await deleteTransaction(editingTransaction.id);
              navigation.goBack();
            } catch (err) {
              Alert.alert(
                'Delete Failed',
                err?.message || 'Could not delete the transaction.'
              );
              setIsSubmitting(false);
            }
          },
        },
      ]
    );
  };

  return (
    <ScreenContainer
      edges={Platform.OS === 'ios' ? ['bottom'] : ['top', 'bottom']}
    >
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.closeButton}
            onPress={() => navigation.goBack()}
            activeOpacity={0.7}
          >
            <Ionicons name="close" size={22} color={colors.textPrimary} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>
            {isEditing ? 'Edit Transaction' : 'Add Transaction'}
          </Text>
          {isEditing ? (
            <TouchableOpacity
              style={styles.headerDeleteButton}
              onPress={handleDelete}
              activeOpacity={0.7}
              disabled={isSubmitting}
            >
              <Ionicons name="trash-outline" size={20} color={colors.expense} />
            </TouchableOpacity>
          ) : (
            <View style={styles.headerSpacer} />
          )}
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={styles.scrollContent}
        >
          {/* Transaction Type Segmented Control */}
          <View style={styles.typeToggle}>
            <TouchableOpacity
              style={[
                styles.typeButton,
                type === TRANSACTION_TYPES.EXPENSE && styles.typeButtonExpenseActive,
              ]}
              activeOpacity={0.8}
              onPress={() => handleTypeChange(TRANSACTION_TYPES.EXPENSE)}
            >
              <Ionicons
                name="arrow-up-circle-outline"
                size={18}
                color={
                  type === TRANSACTION_TYPES.EXPENSE
                    ? colors.textInverse
                    : colors.textSecondary
                }
              />
              <Text
                style={[
                  styles.typeButtonText,
                  type === TRANSACTION_TYPES.EXPENSE && styles.typeButtonTextActive,
                ]}
              >
                Expense
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.typeButton,
                type === TRANSACTION_TYPES.INCOME && styles.typeButtonIncomeActive,
              ]}
              activeOpacity={0.8}
              onPress={() => handleTypeChange(TRANSACTION_TYPES.INCOME)}
            >
              <Ionicons
                name="arrow-down-circle-outline"
                size={18}
                color={
                  type === TRANSACTION_TYPES.INCOME
                    ? colors.textInverse
                    : colors.textSecondary
                }
              />
              <Text
                style={[
                  styles.typeButtonText,
                  type === TRANSACTION_TYPES.INCOME && styles.typeButtonTextActive,
                ]}
              >
                Income
              </Text>
            </TouchableOpacity>
          </View>

          {/* Amount Input */}
          <View style={styles.fieldGroup}>
            <Text style={styles.label}>Amount ({CURRENCY.code})</Text>
            <View
              style={[
                styles.amountInputRow,
                errors.amount && styles.inputErrorBorder,
              ]}
            >
              <Text style={styles.currencySymbol}>{CURRENCY.symbol}</Text>
              <TextInput
                style={styles.amountInput}
                value={amount}
                onChangeText={(text) => {
                  setAmount(text);
                  clearError('amount');
                }}
                placeholder="0.00"
                placeholderTextColor={colors.textMuted}
                keyboardType="decimal-pad"
              />
            </View>
            {errors.amount ? (
              <Text style={styles.errorText}>{errors.amount}</Text>
            ) : null}
          </View>

          {/* Title Input */}
          <View style={styles.fieldGroup}>
            <Text style={styles.label}>Title</Text>
            <TextInput
              style={[styles.input, errors.title && styles.inputErrorBorder]}
              value={title}
              onChangeText={(text) => {
                setTitle(text);
                clearError('title');
              }}
              placeholder="e.g., Groceries, Metro card, Freelance project"
              placeholderTextColor={colors.textMuted}
              maxLength={60}
            />
            {errors.title ? (
              <Text style={styles.errorText}>{errors.title}</Text>
            ) : null}
          </View>

          {/* Category Selector */}
          <View style={styles.fieldGroup}>
            <Text style={styles.label}>Category</Text>
            <View style={styles.categoryGrid}>
              {categories.map((cat) => {
                const isSelected = category === cat.id;
                return (
                  <TouchableOpacity
                    key={cat.id}
                    style={[
                      styles.categoryChip,
                      isSelected && {
                        borderColor: cat.color,
                        backgroundColor: cat.bgColor,
                      },
                    ]}
                    activeOpacity={0.75}
                    onPress={() => {
                      setCategory(cat.id);
                      clearError('category');
                    }}
                  >
                    <Ionicons
                      name={cat.icon}
                      size={16}
                      color={isSelected ? cat.color : colors.textSecondary}
                    />
                    <Text
                      style={[
                        styles.categoryChipText,
                        isSelected && { color: cat.color, fontWeight: '700' },
                      ]}
                    >
                      {cat.label}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
            {errors.category ? (
              <Text style={styles.errorText}>{errors.category}</Text>
            ) : null}
          </View>

          {/* Date Input */}
          <View style={styles.fieldGroup}>
            <View style={styles.dateHeaderRow}>
              <Text style={styles.label}>Date (YYYY-MM-DD)</Text>
              <View style={styles.dateQuickChips}>
                <TouchableOpacity
                  style={styles.quickDateChip}
                  onPress={() => {
                    setDate(getTodayISO());
                    clearError('date');
                  }}
                >
                  <Text style={styles.quickDateText}>Today</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.quickDateChip}
                  onPress={() => {
                    setDate(getYesterdayISO());
                    clearError('date');
                  }}
                >
                  <Text style={styles.quickDateText}>Yesterday</Text>
                </TouchableOpacity>
              </View>
            </View>
            <TextInput
              style={[styles.input, errors.date && styles.inputErrorBorder]}
              value={date}
              onChangeText={(text) => {
                setDate(text);
                clearError('date');
              }}
              placeholder="YYYY-MM-DD"
              placeholderTextColor={colors.textMuted}
              maxLength={10}
            />
            {errors.date ? (
              <Text style={styles.errorText}>{errors.date}</Text>
            ) : null}
          </View>

          {/* Optional Description */}
          <View style={styles.fieldGroup}>
            <Text style={styles.label}>Description (Optional)</Text>
            <TextInput
              style={[styles.input, styles.textArea]}
              value={description}
              onChangeText={setDescription}
              placeholder="Add notes or payment details..."
              placeholderTextColor={colors.textMuted}
              multiline
              numberOfLines={3}
              textAlignVertical="top"
              maxLength={200}
            />
          </View>

          {/* Action Buttons */}
          <View style={styles.actionsRow}>
            <TouchableOpacity
              style={styles.cancelButton}
              activeOpacity={0.8}
              onPress={() => navigation.goBack()}
            >
              <Text style={styles.cancelButtonText}>Cancel</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.saveButton, isSubmitting && styles.saveButtonDisabled]}
              activeOpacity={0.85}
              disabled={isSubmitting}
              onPress={handleSave}
            >
              <Ionicons name="checkmark" size={20} color={colors.textInverse} />
              <Text style={styles.saveButtonText}>
                {isSubmitting
                  ? 'Saving...'
                  : isEditing
                  ? 'Update Transaction'
                  : 'Save Transaction'}
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: spacing.md,
    paddingBottom: spacing.sm,
  },
  closeButton: {
    width: 38,
    height: 38,
    borderRadius: radius.full,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    ...typography.h2,
    color: colors.textPrimary,
  },
  headerSpacer: {
    width: 38,
  },
  headerDeleteButton: {
    width: 38,
    height: 38,
    borderRadius: radius.full,
    backgroundColor: colors.expenseBg,
    borderWidth: 1,
    borderColor: '#FECACA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  scrollContent: {
    paddingTop: spacing.sm,
    paddingBottom: spacing.xl,
  },
  typeToggle: {
    flexDirection: 'row',
    backgroundColor: colors.surfaceAlt,
    borderRadius: radius.md,
    padding: 4,
    marginBottom: spacing.lg,
    gap: 4,
  },
  typeButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.sm + 4,
    borderRadius: radius.sm + 2,
    gap: 6,
  },
  typeButtonExpenseActive: {
    backgroundColor: colors.expense,
  },
  typeButtonIncomeActive: {
    backgroundColor: colors.income,
  },
  typeButtonText: {
    ...typography.bodyMedium,
    color: colors.textSecondary,
    fontWeight: '600',
  },
  typeButtonTextActive: {
    color: colors.textInverse,
  },
  fieldGroup: {
    marginBottom: spacing.md,
  },
  label: {
    ...typography.label,
    color: colors.textSecondary,
    marginBottom: spacing.xs + 2,
    textTransform: 'uppercase',
  },
  amountInputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  currencySymbol: {
    ...typography.h1,
    color: colors.textPrimary,
    marginRight: spacing.sm,
  },
  amountInput: {
    flex: 1,
    ...typography.h1,
    color: colors.textPrimary,
    paddingVertical: 4,
  },
  input: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm + 4,
    ...typography.body,
    color: colors.textPrimary,
  },
  textArea: {
    minHeight: 84,
    paddingTop: spacing.sm + 4,
  },
  inputErrorBorder: {
    borderColor: colors.expense,
  },
  errorText: {
    ...typography.caption,
    color: colors.expense,
    marginTop: 4,
  },
  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  categoryChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.full,
    paddingHorizontal: spacing.md - 2,
    paddingVertical: spacing.sm,
    gap: 6,
  },
  categoryChipText: {
    ...typography.caption,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  dateHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.xs + 2,
  },
  dateQuickChips: {
    flexDirection: 'row',
    gap: 6,
  },
  quickDateChip: {
    backgroundColor: colors.primaryLight,
    paddingHorizontal: spacing.sm + 2,
    paddingVertical: 3,
    borderRadius: radius.full,
  },
  quickDateText: {
    ...typography.label,
    color: colors.primaryDark,
  },
  actionsRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginTop: spacing.md,
  },
  cancelButton: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    paddingVertical: spacing.md - 2,
  },
  cancelButtonText: {
    ...typography.bodyMedium,
    color: colors.textSecondary,
    fontWeight: '600',
  },
  saveButton: {
    flex: 2,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primary,
    borderRadius: radius.md,
    paddingVertical: spacing.md - 2,
    gap: 6,
    ...shadows.card,
  },
  saveButtonDisabled: {
    opacity: 0.65,
  },
  saveButtonText: {
    ...typography.bodyMedium,
    color: colors.textInverse,
    fontWeight: '700',
  },
});
