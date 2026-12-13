import { View } from 'react-native';

import { useTheme } from '@/hooks/use-theme';

export function ProgressBar({ value, onSignage, label }: { value: number; onSignage?: boolean; label: string }) {
  const { c } = useTheme();
  const pct = Math.max(0, Math.min(1, value));
  return (
    <View
      accessible
      accessibilityRole="progressbar"
      accessibilityLabel={label}
      accessibilityValue={{ min: 0, max: 100, now: Math.round(pct * 100) }}
      style={{
        height: 10,
        borderRadius: 5,
        overflow: 'hidden',
        backgroundColor: onSignage ? 'rgba(255,255,255,0.75)' : c.surfaceAlt,
      }}>
      <View style={{ width: `${pct * 100}%`, height: '100%', borderRadius: 5, backgroundColor: onSignage ? c.paving : c.primary }} />
    </View>
  );
}
