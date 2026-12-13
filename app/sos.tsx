import * as Haptics from 'expo-haptics';
import { router, Stack } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { Platform, Pressable, StyleSheet, View } from 'react-native';
import Animated, { ZoomIn } from 'react-native-reanimated';

import { Button } from '@/components/ui/button';
import { IconTile } from '@/components/ui/icon-tile';
import { ListRow } from '@/components/ui/list-row';
import { PressableScale } from '@/components/ui/pressable-scale';
import { Screen } from '@/components/ui/screen';
import { Divider, Surface } from '@/components/ui/surface';
import { AppText } from '@/components/ui/text';
import { STATION, USER } from '@/constants/mock-data';
import { Font } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type Phase = 'idle' | 'countdown' | 'sent';
const COUNTDOWN = 5;

function buzz(kind: 'start' | 'sent') {
  if (Platform.OS === 'web') return;
  if (kind === 'start') Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
  else Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
}

export default function SosScreen() {
  const { c } = useTheme();
  const [phase, setPhase] = useState<Phase>('idle');
  const [count, setCount] = useState(COUNTDOWN);

  // The countdown gives people a moment to cancel an accidental press.
  useEffect(() => {
    if (phase !== 'countdown') return;
    const timer = setTimeout(() => {
      if (count <= 1) {
        setPhase('sent');
        buzz('sent');
      } else {
        setCount(count - 1);
      }
    }, 1000);
    return () => clearTimeout(timer);
  }, [phase, count]);

  const start = () => {
    setCount(COUNTDOWN);
    setPhase('countdown');
    buzz('start');
  };

  const closeButton = () => (
    <Pressable accessibilityRole="button" onPress={() => router.back()} hitSlop={8} style={styles.close}>
      <AppText variant="bodyStrong" tone="primary">
        Close
      </AppText>
    </Pressable>
  );

  const shared = (
    <Surface padded={false}>
      <ListRow icon="location" tone="neutral" title="Your location" subtitle={`${STATION.name}, ${STATION.spot}`} />
      <Divider inset={74} />
      <ListRow icon="accessibility" tone="neutral" title="Access needs" subtitle={USER.accessSummary} />
    </Surface>
  );

  return (
    <>
      <Stack.Screen options={{ headerRight: phase === 'countdown' ? undefined : closeButton }} />

      {phase === 'idle' ? (
        <Screen
          footer={
            <AppText variant="callout" tone="muted" align="center">
              In immediate danger? Call 999.
            </AppText>
          }>
          <View style={styles.intro}>
            <AppText variant="title" header>
              Get help now
            </AppText>
            <AppText variant="body" tone="muted">
              Alerts the duty officer at {STATION.name}. You&apos;ll have {COUNTDOWN} seconds to cancel.
            </AppText>
          </View>

          <PressableScale
            accessibilityRole="button"
            accessibilityLabel="Send SOS alert"
            accessibilityHint={`Starts a ${COUNTDOWN} second countdown that you can cancel`}
            onPress={start}
            scaleTo={0.94}
            style={[styles.big, { backgroundColor: c.dangerStrong, borderColor: c.dangerSoft }]}>
            <AppText style={[styles.bigLabel, { color: c.onDanger }]} maxFontSizeMultiplier={1.3}>
              Send SOS
            </AppText>
          </PressableScale>

          <View style={styles.section}>
            <AppText variant="heading" header>
              What we&apos;ll share
            </AppText>
            {shared}
          </View>
        </Screen>
      ) : null}

      {phase === 'countdown' ? (
        <Screen
          footer={<Button kind="secondary" size="lg" icon="close" label="Cancel" onPress={() => setPhase('idle')} />}>
          <View style={styles.centered} accessibilityLiveRegion="assertive">
            <View style={[styles.big, { backgroundColor: c.dangerStrong, borderColor: c.dangerSoft }]}>
              <Animated.View key={count} entering={ZoomIn.springify().damping(14)}>
                <AppText style={[styles.count, { color: c.onDanger }]} maxFontSizeMultiplier={1.2} accessibilityLabel={`Sending in ${count}`}>
                  {count}
                </AppText>
              </Animated.View>
            </View>
            <AppText variant="title" align="center" header>
              Sending your alert
            </AppText>
            <AppText variant="body" tone="muted" align="center">
              Pressed by mistake? Tap Cancel.
            </AppText>
          </View>
        </Screen>
      ) : null}

      {phase === 'sent' ? (
        <Screen
          footer={
            <>
              <Button kind="secondary" label="I'm safe, cancel the alert" onPress={() => setPhase('idle')} />
              <Button kind="ghost" label="Close" onPress={() => router.back()} />
            </>
          }>
          <View style={styles.intro} accessibilityLiveRegion="assertive">
            <IconTile icon="checkmark" tone="success" size={72} />
            <AppText variant="title" header>
              Help is on the way
            </AppText>
            <AppText variant="body" tone="muted">
              The duty officer has your location and will reach you in about 4 minutes. Keep this screen open.
            </AppText>
          </View>
          {shared}
        </Screen>
      ) : null}
    </>
  );
}

const styles = StyleSheet.create({
  intro: { gap: 10 },
  section: { gap: 12 },
  centered: { alignItems: 'center', gap: 12, paddingTop: 24 },
  close: { minHeight: 44, justifyContent: 'center', paddingHorizontal: 8 },
  big: {
    alignSelf: 'center',
    width: 208,
    height: 208,
    borderRadius: 104,
    borderWidth: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bigLabel: { fontFamily: Font.extraBold, fontSize: 28, lineHeight: 34 },
  count: { fontFamily: Font.extraBold, fontSize: 72, lineHeight: 80 },
});
