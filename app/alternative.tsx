import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React from 'react';
import { StyleSheet, View } from 'react-native';

import { Button } from '@/components/ui/button';
import { RouteLine } from '@/components/ui/route-line';
import { Screen } from '@/components/ui/screen';
import { Surface } from '@/components/ui/surface';
import { AppText } from '@/components/ui/text';
import { STATION } from '@/constants/mock-data';
import { Radius } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { tripStore } from '@/hooks/use-trip';

export default function AlternativeScreen() {
  const { c } = useTheme();

  const applyNewRoute = () => {
    tripStore.set({ rerouted: true });
    router.back();
  };

  return (
    <Screen
      footer={
        <>
          <Button label="Use new route" icon="checkmark" size="lg" haptic onPress={applyNewRoute} />
          <Button kind="secondary" label="Check station access" onPress={() => router.push('/station-access')} />
        </>
      }>
      <View
        accessibilityRole="alert"
        accessibilityLiveRegion="assertive"
        style={[styles.alert, { backgroundColor: c.dangerSoft, borderColor: c.danger }]}>
        <Ionicons name="warning" size={28} color={c.danger} />
        <View style={styles.flex}>
          <AppText variant="heading" header>
            Lift A is closed
          </AppText>
          <AppText variant="callout">
            Under maintenance. Reported by the {STATION.name} control centre 2 minutes ago.
          </AppText>
        </View>
      </View>

      <View style={styles.section}>
        <AppText variant="heading" header>
          New step-free route
        </AppText>
        <AppText variant="body" tone="muted">
          We&apos;ve changed your route to avoid Lift A. It adds about 2 minutes.
        </AppText>
        <Surface>
          <RouteLine
            stops={[
              { key: 'straight', state: 'current', title: 'Continue straight past Lift A', detail: '30 m along the concourse' },
              { key: 'ramp', state: 'stop', title: 'Take Ramp B down', detail: 'To platform level' },
              { key: 'platform', state: 'destination', title: 'Platform 1', detail: 'Kelana Jaya Line towards Gombak' },
            ]}
          />
        </Surface>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, gap: 4 },
  alert: { flexDirection: 'row', alignItems: 'flex-start', gap: 14, padding: 18, borderRadius: Radius.card, borderWidth: 1.5 },
  section: { gap: 12 },
});
