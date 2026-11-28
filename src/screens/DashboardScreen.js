import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Card from '../components/Card';
import ScreenContainer from '../components/ScreenContainer';
import { colors, spacing, typography } from '../theme';

export default function DashboardScreen() {
  return (
    <ScreenContainer style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.appTitle}>ExpenseFlow</Text>
        <Text style={styles.subtitle}>Personal Finance Dashboard</Text>
      </View>
      <Card>
        <Text style={styles.cardTitle}>Architecture Ready</Text>
        <Text style={styles.cardBody}>
          Screens, theme tokens, constants, and reusable components are organized under src/.
        </Text>
      </Card>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingTop: spacing.lg,
  },
  header: {
    marginBottom: spacing.lg,
  },
  appTitle: {
    ...typography.h1,
    color: colors.textPrimary,
  },
  subtitle: {
    ...typography.body,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  cardTitle: {
    ...typography.h2,
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  cardBody: {
    ...typography.body,
    color: colors.textSecondary,
    lineHeight: 22,
  },
});
