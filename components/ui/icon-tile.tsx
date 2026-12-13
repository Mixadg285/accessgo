import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { View } from 'react-native';

import { useTheme } from '@/hooks/use-theme';

import type { IonName, MciName } from './icons';

export type TileTone = 'primary' | 'success' | 'warning' | 'danger' | 'neutral';

type Props = { tone?: TileTone; size?: number } & ({ icon: IonName; mci?: never } | { mci: MciName; icon?: never });

export function IconTile({ tone = 'primary', size = 44, icon, mci }: Props) {
  const { c } = useTheme();
  const look = {
    primary: { bg: c.primarySoft, fg: c.primary },
    success: { bg: c.successSoft, fg: c.success },
    warning: { bg: c.warningSoft, fg: c.warning },
    danger: { bg: c.dangerSoft, fg: c.danger },
    neutral: { bg: c.bg, fg: c.text },
  }[tone];
  const glyph = Math.round(size * 0.52);

  return (
    <View
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      style={{
        width: size,
        height: size,
        borderRadius: size / 2,
        backgroundColor: look.bg,
        alignItems: 'center',
        justifyContent: 'center',
      }}>
      {mci ? (
        <MaterialCommunityIcons name={mci} size={glyph} color={look.fg} />
      ) : (
        <Ionicons name={icon!} size={glyph} color={look.fg} />
      )}
    </View>
  );
}
