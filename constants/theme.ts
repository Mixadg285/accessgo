/**
 * AccessGo design tokens.
 *
 * Light, airy and friendly: white screens, soft grey tiles, one vivid blue accent and a
 * lavender-to-periwinkle gradient for the single hero card on a screen.
 * Every text pair meets WCAG AA. Red is kept only for emergencies and closures.
 */

import { Platform } from 'react-native';

const light = {
  bg: '#FFFFFF',
  /** Borderless tiles and grouped lists. */
  surface: '#F3F4F8',
  surfaceAlt: '#E9EBF2',
  text: '#121318',
  textMuted: '#626775',
  border: '#ECEDF2',
  borderStrong: '#D5D8E0',
  primary: '#2457F5',
  onPrimary: '#FFFFFF',
  primarySoft: '#E8EEFF',
  /** Hero card: a light gradient with dark text and white pills on top. */
  signage: '#E4E1FF',
  onSignage: '#121318',
  onSignageMuted: '#3F4354',
  signageRaised: '#FFFFFF',
  /** "You are here / do this next" accent. */
  paving: '#2457F5',
  onPaving: '#FFFFFF',
  line: '#2457F5',
  lavender: '#8B7CF6',
  lavenderSoft: '#EEEBFF',
  success: '#0B7A43',
  successSoft: '#E3F4EA',
  danger: '#B42318',
  dangerStrong: '#E5243B',
  dangerSoft: '#FDE8E6',
  onDanger: '#FFFFFF',
  warning: '#9A4A06',
  warningSoft: '#FEF3E2',
  scrim: 'rgba(18,19,24,0.45)',
};

/** The app is light-only. `dark` mirrors `light` so older references keep working. */
export const Palette = { light, dark: light } as const;

export type ThemeColors = { [K in keyof typeof light]: string };

/** Lavender to periwinkle, as in the hero cards. */
export const HeroGradient = ['#F1E9FF', '#D9D2FF', '#B7C3FF'] as const;

export const Font = {
  regular: 'Poppins-Regular',
  medium: 'Poppins-Medium',
  bold: 'Poppins-SemiBold',
  extraBold: 'Poppins-Bold',
} as const;

/** Type scale. Poppins runs wide, so body is 16pt; nothing goes below 13pt. */
export const Type = {
  display: { fontFamily: Font.extraBold, fontSize: 40, lineHeight: 46, letterSpacing: -1 },
  title: { fontFamily: Font.bold, fontSize: 28, lineHeight: 36, letterSpacing: -0.4 },
  heading: { fontFamily: Font.bold, fontSize: 19, lineHeight: 26 },
  body: { fontFamily: Font.regular, fontSize: 16, lineHeight: 24 },
  bodyStrong: { fontFamily: Font.medium, fontSize: 16, lineHeight: 24 },
  callout: { fontFamily: Font.regular, fontSize: 14, lineHeight: 20 },
  calloutStrong: { fontFamily: Font.medium, fontSize: 14, lineHeight: 20 },
  caption: { fontFamily: Font.regular, fontSize: 13, lineHeight: 18 },
} as const;

export type TypeVariant = keyof typeof Type;

export const Space = { xs: 4, sm: 8, md: 12, lg: 16, xl: 20, xxl: 24, xxxl: 32 } as const;

export const Radius = { input: 16, button: 18, card: 22, panel: 28, pill: 999 } as const;

/** Minimum touch target (WCAG 2.5.5 / Apple HIG / Material). */
export const TOUCH = 48;

// ---- Legacy tokens kept for the Expo template components (ThemedText, explore tab). ----
const legacy = {
  text: light.text,
  background: light.bg,
  tint: light.primary,
  icon: light.textMuted,
  tabIconDefault: light.textMuted,
  tabIconSelected: light.primary,
};
export const Colors = { light: legacy, dark: legacy };

export const Fonts = Platform.select({
  ios: { sans: 'system-ui', serif: 'ui-serif', rounded: 'ui-rounded', mono: 'ui-monospace' },
  default: { sans: 'normal', serif: 'serif', rounded: 'normal', mono: 'monospace' },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded: "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});
