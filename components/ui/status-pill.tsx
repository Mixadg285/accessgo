import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, View } from 'react-native';

import { Radius } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

import type { IonName } from './icons';
import { AppText } from './text';

export type PillTone = 'ok' | 'bad' | 'warn' | 'info' | 'onSignage';

/** Status is always shown with an icon and a word, never by colour alone. */
export function StatusPill({ tone, label, icon }: { tone: PillTone; label: string; icon?: IonName }) {
  const { c } = useTheme();
  const look = {
    ok: { fg: c.success, bg: c.successSoft, icon: 'checkmark-circle' as IonName },
    bad: { fg: c.danger, bg: c.dangerSoft, icon: 'close-circle' as IonName },
    warn: { fg: c.warning, bg: c.warningSoft, icon: 'alert-circle' as IonName },
    info: { fg: c.primary, bg: c.primarySoft, icon: 'information-circle' as IonName },
    onSignage: { fg: c.onSignage, bg: c.signageRaised, icon: 'checkmark-circle' as IonName },
  }[tone];

  return (
    <View style={[styles.pill, { backgroundColor: look.bg }]}>
      <Ionicons name={icon ?? look.icon} size={16} color={tone === 'onSignage' ? c.primary : look.fg} />
      <AppText variant="caption" style={{ color: look.fg }}>
        {label}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: Radius.pill,
  },
});
