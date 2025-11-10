import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Typography, Spacing, FinanceColors, Radius } from '@/constants/theme';
import { IconSymbol } from '@/components/ui/icon-symbol';

interface SegmentItem {
  icon: string;
  label?: string;
}

interface SegmentedControlProps {
  items: SegmentItem[];
  onSegmentPress?: (index: number) => void;
}

export function SegmentedControl({ items, onSegmentPress }: SegmentedControlProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);

  const handlePress = (index: number) => {
    setSelectedIndex(index);
    onSegmentPress?.(index);
  };

  return (
    <View style={styles.container}>
      {/* Left segment - Income */}
      <TouchableOpacity
        style={[
          styles.segment,
          selectedIndex === 0 && styles.segmentSelected,
        ]}
        onPress={() => handlePress(0)}
        activeOpacity={0.7}
      >
        <IconSymbol
          name={items[0].icon as any}
          size={16}
          color={selectedIndex === 0 ? FinanceColors.text.primary : FinanceColors.text.inverse}
        />
        <Text
          style={[
            styles.label,
            selectedIndex === 0 ? styles.labelSelected : styles.labelDefault,
          ]}
        >
          {items[0].label}
        </Text>
      </TouchableOpacity>

      {/* Middle circular button - Transfer */}
      <TouchableOpacity
        style={[
          styles.circleButton,
          selectedIndex === 1 && styles.circleButtonSelected,
        ]}
        onPress={() => handlePress(1)}
        activeOpacity={0.7}
      >
        <IconSymbol
          name={items[1].icon as any}
          size={18}
          color={selectedIndex === 1 ? FinanceColors.text.primary : FinanceColors.text.inverse}
        />
      </TouchableOpacity>

      {/* Right segment - Expense */}
      <TouchableOpacity
        style={[
          styles.segment,
          selectedIndex === 2 && styles.segmentSelected,
        ]}
        onPress={() => handlePress(2)}
        activeOpacity={0.7}
      >
        <IconSymbol
          name={items[2].icon as any}
          size={16}
          color={selectedIndex === 2 ? FinanceColors.text.primary : FinanceColors.text.inverse}
        />
        <Text
          style={[
            styles.label,
            selectedIndex === 2 ? styles.labelSelected : styles.labelDefault,
          ]}
        >
          {items[2].label}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.md,
  },
  segment: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 44,
    borderRadius: Radius.pill,
    gap: Spacing.xs,
    backgroundColor: 'rgba(255,255,255,0.16)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.25)',
  },
  segmentSelected: {
    backgroundColor: FinanceColors.bg.cardTint,
    borderColor: 'rgba(255,255,255,0.45)',
  },
  circleButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(255,255,255,0.16)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.25)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  circleButtonSelected: {
    backgroundColor: FinanceColors.bg.cardTint,
    borderColor: 'rgba(255,255,255,0.45)',
  },
  label: {
    ...Typography.caption,
    fontWeight: '500',
  },
  labelDefault: {
    color: FinanceColors.text.inverse,
  },
  labelSelected: {
    color: FinanceColors.text.primary,
    fontWeight: '600',
  },
});
