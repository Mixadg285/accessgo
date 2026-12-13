import type { ReactNode } from 'react';
import { Platform, ScrollView, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useTheme } from '@/hooks/use-theme';

type Props = {
  children: ReactNode;
  /** Tab screens draw their own header; stack screens use the native header. */
  tab?: boolean;
  /** Pinned to the bottom, inside thumb reach. Use for the screen's main action. */
  footer?: ReactNode;
  /** Full-bleed content above the scrolling area, e.g. a map. */
  top?: ReactNode;
  contentStyle?: StyleProp<ViewStyle>;
};

export function Screen({ children, tab, footer, top: topContent, contentStyle }: Props) {
  const { c } = useTheme();
  const insets = useSafeAreaInsets();
  const ios = Platform.OS === 'ios';

  // iOS: the first ScrollView adjusts for bars automatically. Android: add the top inset ourselves.
  // Web: native tabs render as a floating bar at the top, so leave room for it.
  const top = tab ? (ios ? 8 : Platform.OS === 'web' ? 76 : insets.top + 12) : 12;
  const bottom = footer ? 24 : ios ? 32 : insets.bottom + 32;

  return (
    <View style={[styles.fill, { backgroundColor: c.bg }]}>
      {topContent}
      <ScrollView
        contentInsetAdjustmentBehavior="automatic"
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.content, { paddingTop: top, paddingBottom: bottom }, contentStyle]}>
        {children}
      </ScrollView>
      {footer ? (
        <View
          style={[
            styles.footer,
            { backgroundColor: c.bg, borderTopColor: c.border, paddingBottom: (tab ? 0 : insets.bottom) + 12 },
          ]}>
          {footer}
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  content: { paddingHorizontal: 20, gap: 24 },
  footer: { paddingHorizontal: 20, paddingTop: 12, gap: 10, borderTopWidth: 1 },
});
