import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Radius } from '@/constants/theme';

interface ProgressSegment {
  value: number;
  color: string;
}

interface ProgressBarProps {
  segments: ProgressSegment[];
  height?: number;
  radius?: number;
  trackColor?: string;
}

export function ProgressBar({
  segments,
  height = 6,
  radius = 4,
  trackColor = '#F3F4F6',
}: ProgressBarProps) {
  return (
    <View
      style={[
        styles.track,
        {
          height,
          borderRadius: radius,
          backgroundColor: trackColor,
        },
      ]}
    >
      <View style={styles.segmentsContainer}>
        {segments.map((segment, index) => (
          <View
            key={index}
            style={[
              styles.segment,
              {
                width: `${segment.value * 100}%`,
                backgroundColor: segment.color,
                borderRadius: radius,
              },
            ]}
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    width: '100%',
    overflow: 'hidden',
  },
  segmentsContainer: {
    flexDirection: 'row',
    height: '100%',
  },
  segment: {
    height: '100%',
  },
});
