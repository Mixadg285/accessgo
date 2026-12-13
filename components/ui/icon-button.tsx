import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, View } from 'react-native';

import { TOUCH } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

import type { IonName } from './icons';
import { PressableScale, type PressableScaleProps } from './pressable-scale';

type Props = Omit<PressableScaleProps, 'children' | 'style'> & {
  icon: IonName;
  /** Spoken by screen readers. Icon-only buttons always need one. */
  label: string;
  badge?: boolean;
  tone?: 'surface' | 'plain' | 'signage';
};

export function IconButton({ icon, label, badge, tone = 'surface', ...rest }: Props) {
  const { c } = useTheme();
  const look = {
    surface: { bg: c.surface, fg: c.text, border: c.surface },
    plain: { bg: 'transparent', fg: c.text, border: 'transparent' },
    signage: { bg: c.signageRaised, fg: c.onSignage, border: 'transparent' },
  }[tone];

  return (
    <PressableScale
      accessibilityRole="button"
      accessibilityLabel={label}
      hitSlop={6}
      scaleTo={0.88}
      style={[styles.base, { backgroundColor: look.bg, borderColor: look.border }]}
      {...rest}>
      <Ionicons name={icon} size={22} color={look.fg} />
      {badge ? (
        <View
          style={[styles.badge, { backgroundColor: c.lavender, borderColor: look.bg === 'transparent' ? c.bg : look.bg }]}
        />
      ) : null}
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  base: {
    width: TOUCH,
    height: TOUCH,
    borderRadius: TOUCH / 2,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badge: {
    position: 'absolute',
    top: 10,
    right: 11,
    width: 10,
    height: 10,
    borderRadius: 5,
    borderWidth: 2,
  },
});
