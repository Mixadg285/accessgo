import { router } from 'expo-router';
import React, { useState } from 'react';
import { Platform, StyleSheet, View } from 'react-native';
import Animated, { FadeInRight } from 'react-native-reanimated';

import MapView, { PROVIDER_GOOGLE } from '@/components/map-view';
import { Button } from '@/components/ui/button';
import { IconTile } from '@/components/ui/icon-tile';
import { RouteLine } from '@/components/ui/route-line';
import { Screen } from '@/components/ui/screen';
import { AppText } from '@/components/ui/text';
import { navigationSteps, STATION } from '@/constants/mock-data';
import { useTheme } from '@/hooks/use-theme';
import { tripStore, useTrip } from '@/hooks/use-trip';

export default function NavigationScreen() {
  const { c } = useTheme();
  const trip = useTrip();
  const steps = navigationSteps(trip.to, trip.rerouted);
  const [progress, setProgress] = useState({ rerouted: trip.rerouted, index: 0 });

  // A new route starts from its first step.
  const index = progress.rerouted === trip.rerouted ? progress.index : 0;

  const step = steps[index];
  const last = index === steps.length - 1;
  const remaining = steps.slice(index + 1);

  const next = () => {
    // Prototype: on the way to Lift A, the control centre reports it closed.
    if (!trip.rerouted && index === 0) {
      router.push('/alternative');
      return;
    }
    if (last) {
      tripStore.set({ rerouted: false });
      router.dismissAll();
      return;
    }
    setProgress({ rerouted: trip.rerouted, index: index + 1 });
  };

  return (
    <Screen
      top={
        <View style={styles.map}>
          <MapView
            style={StyleSheet.absoluteFill}
            provider={Platform.OS === 'android' ? PROVIDER_GOOGLE : undefined}
            initialRegion={STATION.region}
            showsUserLocation
            showsMyLocationButton
            showsIndoors
            showsIndoorLevelPicker
            showsBuildings
          />
        </View>
      }
      footer={
        <Button
          label={last ? 'Finish trip' : 'Next step'}
          icon={last ? 'flag' : 'arrow-forward'}
          iconRight={!last}
          size="lg"
          haptic
          onPress={next}
        />
      }>
      <View style={styles.progressBlock}>
        <AppText variant="caption" tone="muted">
          Step {index + 1} of {steps.length}
        </AppText>
        <View style={styles.segments} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
          {steps.map((s, i) => (
            <View key={s.id} style={[styles.segment, { backgroundColor: i <= index ? c.primary : c.surfaceAlt }]} />
          ))}
        </View>
      </View>

      <Animated.View
        key={step.id}
        entering={FadeInRight.duration(320)}
        style={styles.current}
        accessibilityLiveRegion="polite"
        accessible>
        <IconTile icon={last ? 'flag' : 'arrow-up'} tone="success" size={56} />
        <View style={styles.flex}>
          <AppText variant="title" header>
            {step.title}
          </AppText>
          <AppText variant="body" tone="muted">
            {step.detail}
          </AppText>
        </View>
      </Animated.View>

      {remaining.length ? (
        <View style={styles.section}>
          <AppText variant="heading" header>
            Then
          </AppText>
          <RouteLine
            stops={remaining.map((s, i) => ({
              key: s.id,
              state: i === remaining.length - 1 ? 'destination' : 'upcoming',
              title: s.title,
              detail: s.detail,
            }))}
          />
        </View>
      ) : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  map: { height: 240 },
  progressBlock: { gap: 8 },
  segments: { flexDirection: 'row', gap: 6 },
  segment: { flex: 1, height: 6, borderRadius: 3 },
  current: { flexDirection: 'row', alignItems: 'flex-start', gap: 16 },
  section: { gap: 12 },
});
