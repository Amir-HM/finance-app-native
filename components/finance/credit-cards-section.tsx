import React from 'react';
import { ScrollView, View, StyleSheet } from 'react-native';
import { CreditCardTile, CardVariant } from './credit-card-tile';
import { Spacing } from '@/constants/theme';

export interface CreditCardData {
  id: string;
  issuer: string;
  productName: string;
  annualFee: number;
  currency?: string;
  variant: CardVariant;
  imageUrl?: string;
}

export interface CreditCardsSectionProps {
  cards: CreditCardData[];
  onCardPress?: (card: CreditCardData) => void;
}

export function CreditCardsSection({ cards, onCardPress }: CreditCardsSectionProps) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.scrollContent}
      style={styles.scrollView}
    >
      {cards.map((card, index) => (
        <View key={card.id} style={[styles.cardWrapper, index === 0 && styles.firstCard]}>
          <CreditCardTile
            productName={card.productName}
            annualFee={card.annualFee}
            currency={card.currency}
            variant={card.variant}
            imageUrl={card.imageUrl}
            onPress={() => onCardPress?.(card)}
          />
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollView: {
    marginHorizontal: -Spacing.lg, // Negative margin to allow cards to bleed to edges
  },
  scrollContent: {
    paddingHorizontal: Spacing.lg,
    gap: Spacing.md,
  },
  cardWrapper: {
    width: 280,
  },
  firstCard: {
    // No additional styling needed, kept for potential future use
  },
});
