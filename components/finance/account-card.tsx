import React from 'react';
import { View, Text, StyleSheet, Platform } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Radius, Typography, Spacing, FinanceColors } from '@/constants/theme';

interface AccountCardProps {
  title: string;
  amount: string;
  colors: readonly [string, string];
  style?: any;
}

export function AccountCard({ title, amount, colors, style }: AccountCardProps) {
  return (
    <View style={[styles.container, style]}>
      <LinearGradient
        colors={colors}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradient}
      >
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.amount}>{amount}</Text>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 44,
    width: '100%',
    ...Platform.select({
      ios: {
        shadowColor: 'rgba(0,0,0,0.1)',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 1,
        shadowRadius: 8,
      },
      android: {
        elevation: 3,
      },
    }),
  },
  gradient: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    borderRadius: Radius.lg,
  },
  title: {
    ...Typography.label,
    color: FinanceColors.text.inverse,
  },
  amount: {
    ...Typography.label,
    color: FinanceColors.text.inverse,
  },
});
