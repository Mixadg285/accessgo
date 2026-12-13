import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React from 'react';
import { Platform, StyleSheet, View } from 'react-native';

import MapView, { PROVIDER_GOOGLE } from '@/components/map-view';
import { SosButton } from '@/components/sos-button';
import { Avatar } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { IconButton } from '@/components/ui/icon-button';
import { IconTile } from '@/components/ui/icon-tile';
import { ListRow } from '@/components/ui/list-row';
import { PressableScale } from '@/components/ui/pressable-scale';
import { RouteLine } from '@/components/ui/route-line';
import { Screen } from '@/components/ui/screen';
import { Divider, SignagePanel, Surface } from '@/components/ui/surface';
import { AppText } from '@/components/ui/text';
import { FACILITIES, STATION, USER } from '@/constants/mock-data';
import { Radius } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { useTrip } from '@/hooks/use-trip';

function greeting() {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 18) return 'Good afternoon';
  return 'Good evening';
}

export default function HomeScreen() {
  const { c } = useTheme();
  const trip = useTrip();
  const closed = FACILITIES.filter((f) => !f.available);
  const working = FACILITIES.length - closed.length;
  const planTrip = () => router.push('/route-planning');

  return (
    <Screen tab>
      <View style={styles.header}>
        <Avatar initials={USER.initials} size={48} />
        <View style={styles.flex}>
          <AppText variant="callout" tone="muted">
            {greeting()},
          </AppText>
          <AppText variant="title" header>
            {USER.name}
          </AppText>
        </View>
        <IconButton icon="notifications-outline" label="Notifications, 1 new" badge onPress={() => {}} />
        <SosButton />
      </View>

      <SignagePanel>
        <AppText variant="heading" tone="onSignage" header>
          Where are you going?
        </AppText>
        <RouteLine
          onSignage
          gap={16}
          stops={[
            { key: 'from', state: 'origin', title: trip.from, detail: 'Your location' },
            {
              key: 'to',
              state: 'destination',
              nodeCenter: 26,
              content: (
                <PressableScale
                  accessibilityRole="button"
                  accessibilityLabel="Choose a destination"
                  onPress={planTrip}
                  style={[styles.destination, { backgroundColor: c.signageRaised }]}>
                  <AppText variant="body" tone="onSignageMuted">
                    Choose a destination
                  </AppText>
                  <Ionicons name="search" size={20} color={c.onSignageMuted} />
                </PressableScale>
              ),
            },
          ]}
        />
        <Button kind="paving" label="Find a step-free route" icon="navigate" onPress={planTrip} />
      </SignagePanel>

      <Surface padded={false}>
        <ListRow
          mci="wheelchair-accessibility"
          title="Station access"
          subtitle={
            closed.length
              ? `${closed.map((f) => f.name).join(', ')} closed. ${working} of ${FACILITIES.length} facilities working.`
              : `All ${FACILITIES.length} facilities working`
          }
          onPress={() => router.push('/station-access')}
        />
        <Divider inset={74} />
        <ListRow
          icon="people"
          title="Travel buddy"
          subtitle="A verified helper from RM10 per trip"
          onPress={() => router.push('/buddy')}
        />
      </Surface>

      <View style={styles.section}>
        <AppText variant="heading" header>
          Around {STATION.name}
        </AppText>
        <PressableScale
          scaleTo={0.98}
          accessibilityRole="button"
          accessibilityLabel={`Live map of ${STATION.name}. Opens live navigation.`}
          onPress={() => router.push('/navigation')}
          style={[styles.mapCard, { backgroundColor: c.surface, borderColor: c.surface }]}>
          <View pointerEvents="none" style={styles.map}>
            <MapView
              style={StyleSheet.absoluteFill}
              provider={Platform.OS === 'android' ? PROVIDER_GOOGLE : undefined}
              initialRegion={STATION.region}
              scrollEnabled={false}
              zoomEnabled={false}
              rotateEnabled={false}
              pitchEnabled={false}
              showsUserLocation
            />
          </View>
          <View style={styles.mapFooter}>
            <IconTile icon="navigate" />
            <View style={styles.flex}>
              <AppText variant="bodyStrong">Live navigation</AppText>
              <AppText variant="callout" tone="muted">
                You&apos;re on the {STATION.spot.toLowerCase()}
              </AppText>
            </View>
            <Ionicons name="chevron-forward" size={20} color={c.textMuted} />
          </View>
        </PressableScale>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  flex: { flex: 1 },
  destination: {
    minHeight: 52,
    borderRadius: Radius.input,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  section: { gap: 12 },
  mapCard: { borderRadius: Radius.card, borderWidth: 1, overflow: 'hidden' },
  map: { height: 168 },
  mapFooter: { flexDirection: 'row', alignItems: 'center', gap: 14, padding: 16 },
});
