import { Text, type TextProps } from 'react-native';

import { Type, type ThemeColors, type TypeVariant } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export type TextTone =
  | 'default'
  | 'muted'
  | 'primary'
  | 'success'
  | 'danger'
  | 'warning'
  | 'paving'
  | 'onSignage'
  | 'onSignageMuted'
  | 'onPaving'
  | 'onPrimary'
  | 'onDanger';

const TONE: Record<TextTone, keyof ThemeColors> = {
  default: 'text',
  muted: 'textMuted',
  primary: 'primary',
  success: 'success',
  danger: 'danger',
  warning: 'warning',
  paving: 'paving',
  onSignage: 'onSignage',
  onSignageMuted: 'onSignageMuted',
  onPaving: 'onPaving',
  onPrimary: 'onPrimary',
  onDanger: 'onDanger',
};

export type AppTextProps = TextProps & {
  variant?: TypeVariant;
  tone?: TextTone;
  /** Marks the text as a heading for screen readers. */
  header?: boolean;
  align?: 'left' | 'center';
};

export function AppText({ variant = 'body', tone = 'default', header, align, style, ...rest }: AppTextProps) {
  const { c } = useTheme();
  const big = variant === 'display' || variant === 'title';
  return (
    <Text
      accessibilityRole={header ? 'header' : undefined}
      // Respect the system text size, but stop huge headings from breaking layouts.
      maxFontSizeMultiplier={big ? 1.5 : 2.2}
      style={[Type[variant], { color: c[TONE[tone]] }, align ? { textAlign: align } : null, style]}
      {...rest}
    />
  );
}
