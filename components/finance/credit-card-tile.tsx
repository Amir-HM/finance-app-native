import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Svg, { Defs, LinearGradient as SvgGradient, Stop, Rect, ClipPath, Path } from 'react-native-svg';
import { FinanceColors } from '@/constants/theme';

export type CardVariant = 'coral' | 'violet' | 'royal' | 'neutral';

export interface CreditCardTileProps {
  productName: string;
  annualFee: number;
  currency?: string;
  variant: CardVariant;
  imageUrl?: string;
  onPress?: () => void;
}

export function CreditCardTile({
  productName,
  annualFee,
  currency = 'USD',
  variant,
  imageUrl,
  onPress,
}: CreditCardTileProps) {
  const cardColors = FinanceColors.creditCards[variant];
  const textColor = cardColors.textColor;

  return (
    <TouchableOpacity
      activeOpacity={0.9}
      onPress={onPress}
      style={styles.container}
      accessible={true}
      accessibilityLabel={`Credit card offer: ${productName}`}
      accessibilityHint={`Annual fee $${annualFee}`}
    >
      <LinearGradient
        colors={cardColors.gradient}
        style={styles.gradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
      >
        {/* Title */}
        <Text style={[styles.title, { color: textColor }]} numberOfLines={2}>
          {productName}
        </Text>

        {/* Card Image with Pocket */}
        <View style={styles.cardContainer}>
          {/* Pocket Background with Wave Effect */}
          <Svg width="100%" height={64} style={styles.pocketSvg}>
            <Defs>
              <ClipPath id="pocketClip">
                <Rect x="0" y="0" width="100%" height="64" rx="16" />
              </ClipPath>
              <SvgGradient id="pocketGradient" x1="0" y1="0" x2="0" y2="1">
                <Stop offset="0" stopColor="white" stopOpacity="0.20" />
                <Stop offset="1" stopColor="white" stopOpacity="0.08" />
              </SvgGradient>
            </Defs>
            <Rect
              x="0"
              y="0"
              width="100%"
              height="64"
              rx="16"
              fill="url(#pocketGradient)"
              clipPath="url(#pocketClip)"
            />
          </Svg>

          {/* Card Image */}
          {imageUrl ? (
            <Image
              source={{ uri: imageUrl }}
              style={styles.cardImage}
              resizeMode="contain"
            />
          ) : (
            <View style={styles.cardPlaceholder}>
              <View style={styles.cardChip} />
              <Text style={styles.cardBrand}>VISA</Text>
            </View>
          )}
        </View>

        {/* Annual Fee */}
        <Text style={[styles.feeText, { color: textColor }]}>
          ${annualFee} annual fee
        </Text>
      </LinearGradient>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    width: 280,
    height: 240,
    ...Platform.select({
      ios: {
        shadowColor: 'rgba(17,24,39,0.12)',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 1,
        shadowRadius: 8,
      },
      android: {
        elevation: 4,
      },
    }),
  },
  gradient: {
    flex: 1,
    borderRadius: 20, // lg radius
    padding: 16, // Exact padding from spec
    justifyContent: 'space-between',
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    lineHeight: 22,
    letterSpacing: -0.2,
    marginBottom: 12, // title_to_card_gap
  },
  cardContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    marginBottom: 12, // Space before fee text
  },
  pocketSvg: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
  },
  cardImage: {
    width: '85%',
    aspectRatio: 1.586, // Standard credit card ratio
    borderRadius: 12,
    marginLeft: 4, // offset x
    marginBottom: 8, // offset y
    ...Platform.select({
      ios: {
        shadowColor: 'rgba(0,0,0,0.15)',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 1,
        shadowRadius: 4,
      },
      android: {
        elevation: 3,
      },
    }),
  },
  cardPlaceholder: {
    width: '85%',
    aspectRatio: 1.586,
    backgroundColor: '#1F2937',
    borderRadius: 12,
    padding: 12,
    justifyContent: 'space-between',
    marginLeft: 4,
    marginBottom: 8,
    ...Platform.select({
      ios: {
        shadowColor: 'rgba(0,0,0,0.15)',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 1,
        shadowRadius: 4,
      },
      android: {
        elevation: 3,
      },
    }),
  },
  cardChip: {
    width: 32,
    height: 24,
    backgroundColor: '#D4AF37',
    borderRadius: 4,
  },
  cardBrand: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
    letterSpacing: 2,
    alignSelf: 'flex-end',
  },
  feeText: {
    fontSize: 13,
    fontWeight: '400',
    lineHeight: 16,
  },
});
