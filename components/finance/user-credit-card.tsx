import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Platform,
} from 'react-native';
import { BlurView } from 'expo-blur';
import { Spacing, Radius } from '@/constants/theme';

export interface UserCreditCardProps {
  cardName: string;
  issuer: string;
  imageUrl: string;
  isPrimary?: boolean;
  backgroundColor?: string;
  onPress?: () => void;
}

export function UserCreditCard({
  cardName,
  issuer,
  imageUrl,
  isPrimary = false,
  backgroundColor = '#71b78c',
  onPress,
}: UserCreditCardProps) {
  return (
    <TouchableOpacity
      activeOpacity={0.9}
      onPress={onPress}
      style={[styles.container, { backgroundColor }]}
      accessible={true}
      accessibilityLabel={`${cardName} from ${issuer}`}
      accessibilityHint={isPrimary ? 'Primary credit card' : undefined}
    >
      <View style={styles.content}>
        {/* Card Header */}
        <View style={styles.header}>
          <Text style={styles.cardName} numberOfLines={1}>
            {cardName}
          </Text>
          <Text style={styles.issuer} numberOfLines={1}>
            {issuer}
          </Text>
        </View>

        {/* Card Image Container */}
        <View style={styles.cardImageContainer}>
          {/* Rotated Card Image */}
          <View style={styles.imageWrapper}>
            <Image
              source={{ uri: imageUrl }}
              style={styles.cardImage}
              resizeMode="contain"
            />
          </View>

          {/* Primary Badge Overlay */}
          {isPrimary && (
            <View style={styles.badgeContainer}>
              <BlurView
                intensity={20}
                tint="light"
                style={styles.badgeBlur}
              >
                <View style={[styles.badge, { backgroundColor }]}>
                  <Text style={styles.badgeText}>Primary Credit Card</Text>
                </View>
              </BlurView>
            </View>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: Radius.lg,
    padding: Spacing.md,
    height: 258, // 218px content + 2*12px padding + 16px extra
    width: 195,
    ...Platform.select({
      ios: {
        shadowColor: 'rgba(0, 0, 0, 0.12)',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 1,
        shadowRadius: 8,
      },
      android: {
        elevation: 4,
      },
    }),
  },
  content: {
    flex: 1,
    gap: Spacing.xs,
  },
  header: {
    gap: 2,
  },
  cardName: {
    fontSize: 20,
    fontWeight: '600',
    color: '#FFFFFF',
    lineHeight: 24,
  },
  issuer: {
    fontSize: 13,
    fontWeight: '500',
    color: '#FFFFFF',
    lineHeight: 16,
  },
  cardImageContainer: {
    height: 168,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  imageWrapper: {
    transform: [{ rotate: '90deg' }],
    width: 168,
    height: 155,
  },
  cardImage: {
    width: '100%',
    height: '100%',
  },
  badgeContainer: {
    position: 'absolute',
    left: -Spacing.md,
    top: 111,
    borderRadius: 0,
    overflow: 'hidden',
    height: 57,
    width: 195,
  },
  badgeBlur: {
    overflow: 'hidden',
    flex: 1,
  },
  badge: {
    flex: 1,
    paddingHorizontal: Spacing.xs,
    paddingVertical: Spacing.xs,
    backgroundColor: 'rgba(113, 183, 140, 0.8)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  badgeText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#FFFFFF',
    lineHeight: 16,
  },
});
