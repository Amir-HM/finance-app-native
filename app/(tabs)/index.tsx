import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { GlassCard } from '@/components/finance/glass-card';
import { AccountCard } from '@/components/finance/account-card';
import { InfoCard } from '@/components/finance/info-card';
import { SectionHeader } from '@/components/finance/section-header';
import { GoalCard } from '@/components/finance/goal-card';
import { SegmentedControl } from '@/components/finance/segmented-control';
import { CreditCardsSection } from '@/components/finance/credit-cards-section';
import { UserCreditCard } from '@/components/finance/user-credit-card';
import {
  FinanceColors,
  Spacing,
  Typography,
  Radius,
} from '@/constants/theme';

export default function FinanceScreen() {
  // Mock credit card data
  const creditCards = [
    {
      id: '1',
      issuer: 'American Express',
      productName: 'American Express® Green Card',
      annualFee: 150,
      currency: 'USD',
      variant: 'coral' as const,
      imageUrl: 'http://localhost:3845/assets/768ad2737783763da84e1fe1f72530f5af427be8.png',
    },
    {
      id: '2',
      issuer: 'American Express',
      productName: 'American Express® Gold Card',
      annualFee: 250,
      currency: 'USD',
      variant: 'violet' as const,
      imageUrl: 'http://localhost:3845/assets/768ad2737783763da84e1fe1f72530f5af427be8.png',
    },
    {
      id: '3',
      issuer: 'American Express',
      productName: 'American Express® Platinum Card',
      annualFee: 695,
      currency: 'USD',
      variant: 'royal' as const,
      imageUrl: 'http://localhost:3845/assets/768ad2737783763da84e1fe1f72530f5af427be8.png',
    },
    {
      id: '4',
      issuer: 'Chase',
      productName: 'Chase Sapphire Preferred® Card',
      annualFee: 95,
      currency: 'USD',
      variant: 'neutral' as const,
      imageUrl: 'http://localhost:3845/assets/768ad2737783763da84e1fe1f72530f5af427be8.png',
    },
  ];

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <View style={styles.container}>
        {/* Navigation Bar */}
        <View style={styles.navBar}>
          <View style={styles.navLeft}>
            <View style={styles.brandAvatar}>
              <Text style={styles.brandText}>O</Text>
            </View>
            <View>
              <Text style={styles.navTitle}>Ouro</Text>
              <Text style={styles.navSubtitle}>Home</Text>
            </View>
          </View>
          <View style={styles.navRight}>
            <TouchableOpacity style={styles.iconButton} activeOpacity={0.7}>
              <IconSymbol name="magnifyingglass" size={18} color={FinanceColors.text.primary} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.iconButton} activeOpacity={0.7}>
              <IconSymbol name="bell.badge" size={18} color={FinanceColors.text.primary} />
            </TouchableOpacity>
          </View>
        </View>

        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Stacked Account Cards */}
          <View style={styles.accountsStack}>
            <View style={styles.accountCard1}>
              <AccountCard
                title="Nest Egg"
                amount="$ 984.52"
                colors={FinanceColors.gradients.nestEgg}
              />
            </View>
            <View style={styles.accountCard2}>
              <AccountCard
                title="Business development"
                amount="$ 858.23"
                colors={FinanceColors.gradients.business}
              />
            </View>
            <View style={styles.accountCard3}>
              <AccountCard
                title="Personal"
                amount="$ 598.13"
                colors={FinanceColors.gradients.personal}
              />
            </View>
          </View>

          {/* Glass Balance Card */}
          <View style={styles.balanceSection}>
            <GlassCard
              colors={FinanceColors.gradients.glassTeal}
              height={180}
              radius={28}
            >
              <View style={styles.balanceContent}>
                {/* Top Controls */}
                <View style={styles.balanceControls}>
                  <TouchableOpacity style={styles.glassIconButton} activeOpacity={0.7}>
                    <IconSymbol name="slider.horizontal.3" size={18} color={FinanceColors.text.inverse} />
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.glassIconButton} activeOpacity={0.7}>
                    <IconSymbol name="gearshape" size={18} color={FinanceColors.text.inverse} />
                  </TouchableOpacity>
                </View>

                {/* Balance Value */}
                <View style={styles.balanceValueContainer}>
                  <Text style={styles.balanceValue}>$ 2 440.88</Text>

                  {/* Delta Chip */}
                  <View style={styles.deltaContainer}>
                    <View style={styles.deltaChip}>
                      <IconSymbol name="arrow.up.right" size={12} color={FinanceColors.text.inverse} />
                      <Text style={styles.deltaText}>+1.8%</Text>
                    </View>
                    <Text style={styles.deltaSuffix}>(+$ 43.92) last month</Text>
                  </View>
                </View>

                {/* Segmented Actions */}
                <SegmentedControl
                  items={[
                    { icon: 'arrow.down', label: 'Income' },
                    { icon: 'arrow.left.arrow.right', label: 'Transfer' },
                    { icon: 'arrow.up.right', label: 'Expense' },
                  ]}
                />
              </View>
            </GlassCard>
          </View>

          {/* Save & Spend Section */}
          <View style={styles.section}>
            <SectionHeader title="Save & Spend" />
            <View style={styles.infoCardsContainer}>
              <View style={styles.infoCardWrapper}>
                <InfoCard
                  title="Savings"
                  kpi="$ 420.00"
                  subcaption="saved out of $ 800"
                  segments={[
                    { value: 0.30, color: FinanceColors.progress.blue },
                    { value: 0.17, color: FinanceColors.progress.orange },
                    { value: 0.055, color: FinanceColors.progress.green },
                  ]}
                />
              </View>
              <View style={styles.infoCardWrapper}>
                <InfoCard
                  title="Expenses in September"
                  kpi="$ 327.50"
                  subcaption="Spent out of $ 1 000"
                  segments={[
                    { value: 0.10, color: FinanceColors.progress.blue },
                    { value: 0.08, color: FinanceColors.progress.pink },
                    { value: 0.05, color: FinanceColors.progress.green },
                    { value: 0.0975, color: FinanceColors.progress.orange },
                  ]}
                />
              </View>
            </View>
          </View>

          {/* Goals Section */}
          <View style={styles.section}>
            <SectionHeader title="Goals (1)" actionLabel="+ Add" />
            <GoalCard
              title="Trip to Japan"
              dueDate="21 September 2026"
              current={1250.00}
              target={5000.00}
              progressValue={0.25}
              progressColor={FinanceColors.state.down}
            />

            {/* Floating Action Button */}
            <TouchableOpacity style={styles.fab} activeOpacity={0.9}>
              <IconSymbol name="plus" size={24} color={FinanceColors.text.inverse} />
            </TouchableOpacity>
          </View>

          {/* Debts Section */}
          <View style={styles.section}>
            <SectionHeader title="Debts (1)" actionLabel="+ Add" />
          </View>

          {/* My Cards Section */}
          <View style={styles.section}>
            <SectionHeader title="My Cards" actionLabel="View All" />
            <View style={styles.myCardsContainer}>
              <UserCreditCard
                cardName="Amex Green Card"
                issuer="American Express"
                imageUrl="http://localhost:3845/assets/768ad2737783763da84e1fe1f72530f5af427be8.png"
                isPrimary={true}
                backgroundColor="#71b78c"
                onPress={() => console.log('Card pressed')}
              />
            </View>
          </View>

          {/* Credit Cards Section */}
          <View style={styles.section}>
            <SectionHeader title="Credit Cards" actionLabel="View All" />
            <CreditCardsSection
              cards={creditCards}
              onCardPress={(card) => console.log('Card pressed:', card)}
            />
          </View>

          {/* Bottom Spacer for safe area */}
          <View style={styles.bottomSpacer} />
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: FinanceColors.bg.page,
  },
  container: {
    flex: 1,
    backgroundColor: FinanceColors.bg.page,
  },
  navBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    height: 56,
  },
  navLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  brandAvatar: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: FinanceColors.accent.blue,
    justifyContent: 'center',
    alignItems: 'center',
  },
  brandText: {
    ...Typography.label,
    color: FinanceColors.text.inverse,
    fontSize: 14,
  },
  navTitle: {
    ...Typography.label,
    color: FinanceColors.text.primary,
  },
  navSubtitle: {
    ...Typography.micro,
    color: FinanceColors.text.secondary,
  },
  navRight: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  iconButton: {
    width: 32,
    height: 32,
    justifyContent: 'center',
    alignItems: 'center',
  },
  glassIconButton: {
    width: 32,
    height: 32,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderRadius: Radius.xs,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.xxl,
  },
  accountsStack: {
    marginTop: Spacing.sm,
    marginBottom: Spacing.md,
    paddingBottom: Spacing.sm,
  },
  accountCard1: {
    zIndex: 3,
    transform: [{ translateY: 0 }],
  },
  accountCard2: {
    zIndex: 2,
    transform: [{ translateY: -12 }],
  },
  accountCard3: {
    zIndex: 1,
    transform: [{ translateY: -24 }],
  },
  balanceSection: {
    marginBottom: Spacing.xxl,
    marginTop: -Spacing.md,
  },
  balanceContent: {
    flex: 1,
    justifyContent: 'space-between',
  },
  balanceControls: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: Spacing.xs,
  },
  balanceValueContainer: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
    marginVertical: Spacing.sm,
  },
  balanceValue: {
    ...Typography.displayValue,
    fontSize: 36,
    fontWeight: '700',
    color: FinanceColors.text.inverse,
    marginBottom: Spacing.sm,
  },
  deltaContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
  },
  deltaChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.2)',
    height: 26,
    paddingHorizontal: 8,
    borderRadius: Radius.pill,
    gap: 3,
  },
  deltaText: {
    ...Typography.caption,
    fontSize: 12,
    color: FinanceColors.text.inverse,
    fontWeight: '700',
  },
  deltaSuffix: {
    ...Typography.micro,
    fontSize: 12,
    color: 'rgba(255,255,255,0.90)',
  },
  section: {
    marginBottom: Spacing.xxl,
    position: 'relative',
  },
  infoCardsContainer: {
    flexDirection: 'row',
    gap: Spacing.md,
    backgroundColor: '#F3F4F6',
    borderRadius: Radius.lg,
    padding: Spacing.lg,
  },
  infoCardWrapper: {
    flex: 1,
  },
  myCardsContainer: {
    width: 195,
  },
  fab: {
    position: 'absolute',
    right: Spacing.lg,
    bottom: -24,
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#3B82F6',
    justifyContent: 'center',
    alignItems: 'center',
    ...Platform.select({
      ios: {
        shadowColor: 'rgba(59,130,246,0.4)',
        shadowOffset: { width: 0, height: 12 },
        shadowOpacity: 1,
        shadowRadius: 30,
      },
      android: {
        elevation: 16,
      },
    }),
  },
  bottomSpacer: {
    height: 34,
  },
});
