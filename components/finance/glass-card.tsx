import React from 'react';
import { View, StyleSheet, Platform } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Radius, Spacing } from '@/constants/theme';

interface GlassCardProps {
  children: React.ReactNode;
  colors: readonly [string, string];
  height?: number;
  radius?: number;
  style?: any;
}

export function GlassCard({
  children,
  colors,
  height = 168,
  radius = Radius.xl,
  style,
}: GlassCardProps) {
  return (
    <View style={[styles.container, { height }, style]}>
      <LinearGradient
        colors={colors}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[styles.gradient, { borderRadius: radius }]}
      >
        <View style={[styles.innerBorder, { borderRadius: radius }]} />
        {children}
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    ...Platform.select({
      ios: {
        shadowColor: 'rgba(17,24,39,0.12)',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 1,
        shadowRadius: 24,
      },
      android: {
        elevation: 10,
      },
    }),
  },
  gradient: {
    flex: 1,
    padding: Spacing.lg,
    position: 'relative',
  },
  innerBorder: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    borderWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.15)',
    borderStyle: 'dashed',
    opacity: 0.5,
  },
});
