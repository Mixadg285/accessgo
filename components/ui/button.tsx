import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import {
  Platform,
  StyleSheet,
  type PressableProps,
  type StyleProp,
  type ViewStyle,
} from 'react-native';

import { Radius } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

import type { IonName } from './icons';
import { PressableScale } from './pressable-scale';
import { AppText } from './text';

export type ButtonKind = 'primary' | 'secondary' | 'paving' | 'danger' | 'dangerOutline' | 'ghost';

type Props = Omit<PressableProps, 'children' | 'style'> & {
  label: string;
  kind?: ButtonKind;
  icon?: IonName;
  iconRight?: boolean;
  size?: 'md' | 'lg';
  haptic?: boolean;
  style?: StyleProp<ViewStyle>;
};

export function Button({
  label,
  kind = 'primary',
  icon,
  iconRight,
  size = 'md',
  haptic,
  disabled,
  onPress,
  style,
  ...rest
}: Props) {
  const { c } = useTheme();
  const look = {
    primary: { bg: c.primary, fg: c.onPrimary, border: c.primary },
    secondary: { bg: c.surface, fg: c.text, border: c.surface },
    paving: { bg: c.paving, fg: c.onPaving, border: c.paving },
    danger: { bg: c.dangerStrong, fg: c.onDanger, border: c.dangerStrong },
    dangerOutline: { bg: 'transparent', fg: c.danger, border: c.danger },
    ghost: { bg: 'transparent', fg: c.primary, border: 'transparent' },
  }[kind];

  const iconEl = icon ? <Ionicons name={icon} size={20} color={look.fg} /> : null;

  return (
    <PressableScale
      accessibilityRole="button"
      accessibilityState={{ disabled: !!disabled }}
      disabled={disabled}
      android_ripple={{ color: 'rgba(0,0,0,0.12)' }}
      onPress={(event) => {
        if (haptic && Platform.OS !== 'web') {
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
        }
        onPress?.(event);
      }}
      style={[
        styles.base,
        {
          minHeight: size === 'lg' ? 58 : 52,
          backgroundColor: look.bg,
          borderColor: look.border,
          opacity: disabled ? 0.45 : 1,
        },
        style,
      ]}
      {...rest}>
      {!iconRight && iconEl}
      <AppText variant="bodyStrong" style={{ color: look.fg }} numberOfLines={2} align="center">
        {label}
      </AppText>
      {iconRight && iconEl}
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: Radius.button,
    borderWidth: 1.5,
    overflow: 'hidden',
  },
});
