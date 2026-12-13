import { View } from 'react-native';

import { Font } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

import { AppText } from './text';

export type AvatarHue = 'blue' | 'green' | 'teal' | 'amber';

const HUES: Record<AvatarHue, { light: [string, string]; dark: [string, string] }> = {
  blue: { light: ['#E4ECFB', '#1554D1'], dark: ['#1B2E52', '#8DB0FF'] },
  green: { light: ['#DDF3E6', '#1D6E43'], dark: ['#1A3D2C', '#8FE0B4'] },
  teal: { light: ['#DDF1F4', '#13697A'], dark: ['#173A42', '#8AD6E3'] },
  amber: { light: ['#FBEFD6', '#865A10'], dark: ['#3D2F14', '#F2C66D'] },
};

/** Decorative: hidden from screen readers, so put the person's name in nearby text. */
export function Avatar({ initials, hue = 'blue', size = 48, online }: { initials: string; hue?: AvatarHue; size?: number; online?: boolean }) {
  const { scheme, c } = useTheme();
  const [bg, fg] = HUES[hue][scheme];
  const dot = Math.max(12, Math.round(size * 0.26));

  return (
    <View accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
      <View
        style={{
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor: bg,
          alignItems: 'center',
          justifyContent: 'center',
        }}>
        <AppText
          maxFontSizeMultiplier={1}
          style={{ color: fg, fontFamily: Font.bold, fontSize: size * 0.36, lineHeight: size * 0.44 }}>
          {initials}
        </AppText>
      </View>
      {online ? (
        <View
          style={{
            position: 'absolute',
            right: 0,
            bottom: 0,
            width: dot,
            height: dot,
            borderRadius: dot / 2,
            backgroundColor: c.success,
            borderWidth: 2.5,
            borderColor: c.surface,
          }}
        />
      ) : null}
    </View>
  );
}
