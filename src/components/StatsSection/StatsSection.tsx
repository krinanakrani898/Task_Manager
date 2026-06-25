import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS, SPACING, BORDER_RADIUS, SHADOWS } from '../../constants/theme';
import { TaskStats } from '../../types';

interface StatsSectionProps {
  stats: TaskStats;
}

export const StatsSection: React.FC<StatsSectionProps> = ({ stats }) => {
  return (
    <View style={styles.container}>
      <View style={[styles.card, styles.totalCard]}>
        <Text style={styles.numberTotal}>{stats.total}</Text>
        <Text style={styles.label}>Total Tasks</Text>
      </View>

      <View style={[styles.card, styles.pendingCard]}>
        <Text style={styles.numberPending}>{stats.pending}</Text>
        <Text style={styles.label}>Pending</Text>
      </View>

      <View style={[styles.card, styles.completedCard]}>
        <Text style={styles.numberCompleted}>{stats.completed}</Text>
        <Text style={styles.label}>Completed</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.lg,
    marginTop: SPACING.md,
    marginBottom: SPACING.lg,
    gap: SPACING.sm,
  },
  card: {
    flex: 1,
    backgroundColor: COLORS.surface,
    borderColor: COLORS.border,
    borderWidth: 1,
    borderRadius: BORDER_RADIUS.md,
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.sm,
    alignItems: 'center',
    justifyContent: 'center',
    ...SHADOWS.sm,
  },
  totalCard: {
    borderLeftWidth: 3,
    borderLeftColor: COLORS.primary,
  },
  pendingCard: {
    borderLeftWidth: 3,
    borderLeftColor: COLORS.status.pending,
  },
  completedCard: {
    borderLeftWidth: 3,
    borderLeftColor: COLORS.status.completed,
  },
  numberTotal: {
    fontFamily: 'Montserrat-Bold',
    fontSize: 24,
    marginBottom: 2,
    color: COLORS.textPrimary,
  },
  numberPending: {
    fontFamily: 'Montserrat-Bold',
    fontSize: 24,
    marginBottom: 2,
    color: COLORS.status.pending,
  },
  numberCompleted: {
    fontFamily: 'Montserrat-Bold',
    fontSize: 24,
    marginBottom: 2,
    color: COLORS.status.completed,
  },
  label: {
    fontFamily: 'Montserrat-SemiBold',
    fontSize: 11,
    textTransform: 'uppercase',
    color: COLORS.textSecondary,
    letterSpacing: 0.5,
  },
});
