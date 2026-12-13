import { Ionicons } from '@expo/vector-icons';
import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { useTheme } from '@/hooks/use-theme';

import type { IonName, MciName } from './icons';
import { IconTile, type TileTone } from './icon-tile';
import { PressableScale } from './pressable-scale';
import { AppText } from './text';

type Props = {
  title: string;
  subtitle?: string;
  icon?: IonName;
  mci?: MciName;
  tone?: TileTone;
  trailing?: ReactNode;
  onPress?: () => void;
  accessibilityHint?: string;
};

export function ListRow({ title, subtitle, icon, mci, tone = 'primary', trailing, onPress, accessibilityHint }: Props) {
  const { c } = useTheme();
  return (
    <PressableScale
      onPress={onPress}
      disabled={!onPress}
      scaleTo={0.98}
      accessibilityRole={onPress ? 'button' : undefined}
      accessibilityHint={accessibilityHint}
      android_ripple={onPress ? { color: c.surfaceAlt } : undefined}
      style={styles.row}>
      {mci ? <IconTile mci={mci} tone={tone} /> : icon ? <IconTile icon={icon} tone={tone} /> : null}
      <View style={styles.text}>
        <AppText variant="bodyStrong">{title}</AppText>
        {subtitle ? (
          <AppText variant="callout" tone="muted">
            {subtitle}
          </AppText>
        ) : null}
      </View>
      {trailing}
      {onPress ? <Ionicons name="chevron-forward" size={20} color={c.textMuted} /> : null}
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    paddingHorizontal: 16,
    paddingVertical: 14,
    minHeight: 68,
  },
  text: { flex: 1, gap: 2 },
});
