/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

import { Platform } from 'react-native';

const tintColorLight = '#0a7ea4';
const tintColorDark = '#fff';

export const Colors = {
  light: {
    text: '#11181C',
    background: '#fff',
    tint: tintColorLight,
    icon: '#687076',
    tabIconDefault: '#687076',
    tabIconSelected: tintColorLight,
  },
  dark: {
    text: '#ECEDEE',
    background: '#151718',
    tint: tintColorDark,
    icon: '#9BA1A6',
    tabIconDefault: '#9BA1A6',
    tabIconSelected: tintColorDark,
  },
};

// Finance App Colors (Ouro – Finance)
export const FinanceColors = {
  bg: {
    page: '#F7F8FA',
    card: '#FFFFFF',
    cardTint: 'rgba(255,255,255,0.75)',
  },
  text: {
    primary: '#111827',
    secondary: '#6B7280',
    inverse: '#FFFFFF',
  },
  divider: '#E5E7EB',
  accent: {
    blue: '#2F80ED',
    green: '#22C55E',
    orange: '#F97316',
    violet: '#5B7CFF',
  },
  state: {
    up: '#16A34A',
    down: '#EF4444',
  },
  progress: {
    blue: '#3B82F6',
    green: '#10B981',
    orange: '#FB923C',
    pink: '#EC4899',
  },
  glass: {
    tealA: '#2AA8A0',
    tealB: '#1F7D89',
  },
  gradients: {
    nestEgg: ['#2ECC71', '#22C55E'] as const,
    business: ['#3B5BFF', '#5B7CFF'] as const,
    personal: ['#F97316', '#FB923C'] as const,
    glassTeal: ['#2AA8A0', '#1F7D89'] as const,
  },
  creditCards: {
    coral: {
      gradient: ['#FF5A3D', '#D93B3B'] as const,
      textColor: '#FFFFFF',
    },
    violet: {
      gradient: ['#8B7CFF', '#5E6BFF'] as const,
      textColor: '#FFFFFF',
    },
    royal: {
      gradient: ['#2D7BFF', '#184EDB'] as const,
      textColor: '#FFFFFF',
    },
    neutral: {
      gradient: ['#EFEFF3', '#B9C0CC'] as const,
      textColor: '#111827',
    },
  },
};

// Spacing system (based on 8pt grid)
export const Spacing = {
  xxs: 4,
  xs: 6,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
};

// Border radius values
export const Radius = {
  xs: 8,
  sm: 12,
  md: 16,
  lg: 20,
  xl: 24,
  pill: 999,
};

// Typography styles
export const Typography = {
  displayValue: {
    fontSize: 32,
    fontWeight: '600' as const,
    lineHeight: 38,
    letterSpacing: -0.5,
  },
  title: {
    fontSize: 20,
    fontWeight: '600' as const,
    lineHeight: 24,
  },
  label: {
    fontSize: 15,
    fontWeight: '600' as const,
    lineHeight: 18,
  },
  body: {
    fontSize: 15,
    fontWeight: '400' as const,
    lineHeight: 20,
  },
  caption: {
    fontSize: 13,
    fontWeight: '400' as const,
    lineHeight: 16,
  },
  micro: {
    fontSize: 11,
    fontWeight: '400' as const,
    lineHeight: 13,
  },
};

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: 'system-ui',
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: 'ui-serif',
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: 'ui-rounded',
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded: "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});
