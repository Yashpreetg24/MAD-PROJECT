import React from 'react';
import { StyleSheet, Text } from 'react-native';
import Card from '../components/Card';
import ScreenContainer from '../components/ScreenContainer';
import { colors, spacing, typography } from '../theme';

export default function TransactionsScreen() {
  return (
    <ScreenContainer style={styles.container}>
      <Text style={styles.title}>Transactions</Text>
      <Card>
        <Text style={styles.subtitle}>Your transaction history will appear here.</Text>
      </Card>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingTop: spacing.lg,
  },
  title: {
    ...typography.h1,
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  subtitle: {
    ...typography.body,
    color: colors.textSecondary,
  },
});
