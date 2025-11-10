import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Typography, Spacing, FinanceColors, Radius } from '@/constants/theme';
import { ProgressBar } from './progress-bar';

interface ProgressSegment {
  value: number;
  color: string;
}

interface InfoCardProps {
  title: string;
  kpi: string;
  subcaption: string;
  segments: ProgressSegment[];
}

export function InfoCard({ title, kpi, subcaption, segments }: InfoCardProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.kpi}>{kpi}</Text>
      <Text style={styles.subcaption}>{subcaption}</Text>
      <View style={styles.progressContainer}>
        <ProgressBar segments={segments} height={6} radius={4} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: FinanceColors.bg.card,
    borderRadius: Radius.md,
    padding: Spacing.md,
  },
  title: {
    ...Typography.caption,
    fontSize: 14,
    color: FinanceColors.text.secondary,
    marginBottom: Spacing.xs,
  },
  kpi: {
    ...Typography.title,
    fontSize: 22,
    fontWeight: '700',
    color: FinanceColors.text.primary,
    marginBottom: Spacing.xs,
  },
  subcaption: {
    ...Typography.caption,
    fontSize: 12,
    color: FinanceColors.text.secondary,
    marginBottom: Spacing.md,
  },
  progressContainer: {
    marginTop: Spacing.xxs,
  },
});
