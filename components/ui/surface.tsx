import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet, View, type ViewProps } from 'react-native';

import { HeroGradient, Radius } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

/** A soft grey, borderless tile. */
export function Surface({ style, padded = true, ...rest }: ViewProps & { padded?: boolean }) {
  const { c } = useTheme();
  return <View style={[styles.base, { backgroundColor: c.surface }, padded && styles.padded, style]} {...rest} />;
}

/** Hero card: lavender-to-periwinkle gradient. Use once per screen, for the most important thing. */
export function SignagePanel({ style, children, ...rest }: ViewProps) {
  return (
    <View style={[styles.panel, style]} {...rest}>
      <LinearGradient
        colors={HeroGradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={StyleSheet.absoluteFill}
      />
      {/* Soft decorative ring, echoing the reference hero card. */}
      <View pointerEvents="none" style={styles.ring} />
      {children}
    </View>
  );
}

export function Divider({ inset = 0 }: { inset?: number }) {
  const { c } = useTheme();
  return <View style={{ height: 1, backgroundColor: c.surfaceAlt, marginLeft: inset }} />;
}

const styles = StyleSheet.create({
  base: { borderRadius: Radius.card, overflow: 'hidden' },
  padded: { padding: 16 },
  panel: { borderRadius: Radius.panel, padding: 20, gap: 18, overflow: 'hidden' },
  ring: {
    position: 'absolute',
    right: -46,
    top: -46,
    width: 140,
    height: 140,
    borderRadius: 70,
    borderWidth: 22,
    borderColor: 'rgba(255,255,255,0.45)',
  },
});
