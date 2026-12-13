import { router } from 'expo-router';
import { StyleSheet } from 'react-native';

import { Font, TOUCH } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

import { PressableScale } from './ui/pressable-scale';
import { AppText } from './ui/text';

/**
 * Emergency entry point: a red circle the same size as the other header buttons,
 * so it stays one tap away without crowding the header.
 */
export function SosButton() {
  const { c } = useTheme();
  return (
    <PressableScale
      accessibilityRole="button"
      accessibilityLabel="SOS, get emergency help"
      accessibilityHint="Opens emergency assistance"
      onPress={() => router.push('/sos')}
      hitSlop={6}
      scaleTo={0.88}
      style={[styles.circle, { backgroundColor: c.dangerStrong }]}>
      <AppText style={[styles.label, { color: c.onDanger }]} maxFontSizeMultiplier={1}>
        SOS
      </AppText>
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  circle: {
    width: TOUCH,
    height: TOUCH,
    borderRadius: TOUCH / 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: { fontFamily: Font.bold, fontSize: 13, lineHeight: 16, letterSpacing: 0.3 },
});
