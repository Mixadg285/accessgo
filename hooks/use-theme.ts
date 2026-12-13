import { Palette, type ThemeColors } from '@/constants/theme';

/** AccessGo is light-only (see app.json `userInterfaceStyle`). */
export function useTheme(): { scheme: 'light' | 'dark'; c: ThemeColors } {
  return { scheme: 'light', c: Palette.light };
}
