import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Typography, Spacing, FinanceColors, Radius } from '@/constants/theme';
import { ProgressBar } from './progress-bar';
import { IconSymbol } from '@/components/ui/icon-symbol';

interface GoalCardProps {
  title: string;
  dueDate: string;
  current: number;
  target: number;
  progressValue: number;
  progressColor: string;
  onPress?: () => void;
}

export function GoalCard({
  title,
  dueDate,
  current,
  target,
  progressValue,
  progressColor,
  onPress,
}: GoalCardProps) {
  return (
    <TouchableOpacity
      style={styles.container}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.dueDate}>{dueDate}</Text>
        </View>
      </View>

      <Text style={styles.kpi}>
        $ {current.toFixed(2)} out of $ {target.toFixed(2)}
      </Text>

      <View style={styles.progressContainer}>
        <ProgressBar
          segments={[{ value: progressValue, color: progressColor }]}
          height={8}
          radius={4}
        />
      </View>

      <View style={styles.filters}>
        <View style={styles.filterIcon}>
          <IconSymbol name="house.fill" size={16} color={FinanceColors.text.secondary} />
        </View>
        <View style={styles.filterIcon}>
          <IconSymbol name="chart.pie.fill" size={16} color={FinanceColors.text.secondary} />
        </View>
        <View style={styles.filterIcon}>
          <IconSymbol name="person.2.fill" size={16} color={FinanceColors.text.secondary} />
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: FinanceColors.bg.card,
    borderRadius: Radius.lg,
    padding: Spacing.lg,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: Spacing.md,
  },
  title: {
    ...Typography.label,
    fontSize: 16,
    color: FinanceColors.text.primary,
    marginBottom: Spacing.xxs,
  },
  dueDate: {
    ...Typography.caption,
    color: FinanceColors.text.secondary,
  },
  kpi: {
    ...Typography.body,
    fontSize: 16,
    fontWeight: '600',
    color: FinanceColors.text.primary,
    marginBottom: Spacing.md,
  },
  progressContainer: {
    marginBottom: Spacing.lg,
  },
  filters: {
    flexDirection: 'row',
    gap: Spacing.md,
  },
  filterIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F3F4F6',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
