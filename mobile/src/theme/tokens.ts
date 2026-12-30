/**
 * Design tokens. Screens and components never use raw hex values:
 * they read semantic colours from useTheme() so light and dark stay in sync.
 */

export interface Colors {
  bg: string;
  surface: string;
  tint: string;
  tintStrong: string;
  text: string;
  textMuted: string;
  /** Primary brand colour for fills (buttons, active states). */
  primary: string;
  /** Primary brand colour for TEXT and icons (lighter in dark mode for contrast). */
  primaryText: string;
  onPrimary: string;
  deep: string;
  onDeep: string;
  gold: string;
  goldStrong: string;
  peach: string;
  peachText: string;
  mint: string;
  mintText: string;
  border: string;
  danger: string;
  overlay: string;
  switchOff: string;
}

export const lightColors: Colors = {
  bg: '#F7F5FF',
  surface: '#FFFFFF',
  tint: '#EEEAFF',
  tintStrong: '#E4DEFF',
  text: '#1E1B4B',
  textMuted: '#66608F',
  primary: '#5B3FE0',
  primaryText: '#5B3FE0',
  onPrimary: '#FFFFFF',
  deep: '#2E2285',
  onDeep: '#FFFFFF',
  gold: '#FFC25C',
  goldStrong: '#F5A524',
  peach: '#FFEBC2',
  peachText: '#8A4F00',
  mint: '#DDF3E8',
  mintText: '#1F7A4D',
  border: '#ECE9FA',
  danger: '#D64545',
  overlay: 'rgba(21,18,47,0.55)',
  switchOff: '#8F89B8',
};

export const darkColors: Colors = {
  bg: '#15122F',
  surface: '#221D4A',
  tint: '#332C6B',
  tintStrong: '#3B3380',
  text: '#F2F0FF',
  textMuted: '#BDB7E6',
  primary: '#5B3FE0',
  primaryText: '#B8A8FF',
  onPrimary: '#FFFFFF',
  deep: '#2E2285',
  onDeep: '#FFFFFF',
  gold: '#FFC25C',
  goldStrong: '#F5A524',
  peach: '#4A3A1E',
  peachText: '#FFC25C',
  mint: '#1E3D31',
  mintText: '#7DE0AE',
  border: '#3A3470',
  danger: '#FF8A8A',
  overlay: 'rgba(0,0,0,0.6)',
  switchOff: '#8F89B8',
};

export const spacing = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24, xxl: 32 } as const;

export const radii = { sm: 12, md: 16, lg: 20, xl: 28, pill: 999 } as const;

export const fonts = {
  regular: 'DMSans_400Regular',
  medium: 'DMSans_500Medium',
  semibold: 'DMSans_600SemiBold',
  bold: 'DMSans_700Bold',
  arabic: 'Amiri_400Regular',
  arabicBold: 'Amiri_700Bold',
} as const;

export type TextVariant = 'display' | 'title' | 'heading' | 'body' | 'bodyStrong' | 'caption' | 'label';

export const typography: Record<TextVariant, { fontSize: number; lineHeight: number; fontFamily: string }> = {
  display: { fontSize: 30, lineHeight: 36, fontFamily: fonts.bold },
  title: { fontSize: 20, lineHeight: 26, fontFamily: fonts.bold },
  heading: { fontSize: 16, lineHeight: 22, fontFamily: fonts.bold },
  body: { fontSize: 14, lineHeight: 20, fontFamily: fonts.regular },
  bodyStrong: { fontSize: 14, lineHeight: 20, fontFamily: fonts.semibold },
  caption: { fontSize: 12, lineHeight: 17, fontFamily: fonts.regular },
  label: { fontSize: 11, lineHeight: 14, fontFamily: fonts.bold },
};

/** Soft card shadow in light mode, none in dark mode (it would be invisible anyway). */
export const cardShadow = (isDark: boolean) =>
  isDark
    ? {}
    : {
        shadowColor: '#5B3FE0',
        shadowOpacity: 0.1,
        shadowRadius: 14,
        shadowOffset: { width: 0, height: 6 },
        elevation: 3,
      };
