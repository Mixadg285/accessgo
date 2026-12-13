import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, TextInput, View } from 'react-native';
import Animated, { FadeInDown, FadeOut, LinearTransition } from 'react-native-reanimated';

import { SosButton } from '@/components/sos-button';
import { Avatar } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Chip } from '@/components/ui/chip';
import { DetailRow } from '@/components/ui/detail-row';
import { IconButton } from '@/components/ui/icon-button';
import { IconTile } from '@/components/ui/icon-tile';
import { PressableScale } from '@/components/ui/pressable-scale';
import { RouteLine } from '@/components/ui/route-line';
import { Screen } from '@/components/ui/screen';
import { Sheet } from '@/components/ui/sheet';
import { Divider, Surface } from '@/components/ui/surface';
import { AppText } from '@/components/ui/text';
import { BUDDIES, STATION, type Buddy } from '@/constants/mock-data';
import { Radius, Type } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { useTrip } from '@/hooks/use-trip';

const FILTERS = ['Available now', 'Top rated', 'Wheelchair pro'] as const;
type Filter = (typeof FILTERS)[number];

function applyFilter(list: Buddy[], filter: Filter) {
  if (filter === 'Top rated') return [...list].filter((b) => b.rating >= 4.8).sort((a, b) => b.rating - a.rating);
  if (filter === 'Wheelchair pro') return list.filter((b) => b.skills.includes('Wheelchair transfer'));
  return list;
}

export default function TravelBuddyScreen() {
  const { c } = useTheme();
  const trip = useTrip();
  const [filter, setFilter] = useState<Filter>('Available now');
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<Buddy | null>(null);
  const [sent, setSent] = useState(false);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const matched = q
      ? BUDDIES.filter((b) => b.name.toLowerCase().includes(q) || b.skills.some((s) => s.toLowerCase().includes(q)))
      : BUDDIES;
    return applyFilter(matched, filter);
  }, [query, filter]);

  const closeSheet = () => {
    setSelected(null);
    setSent(false);
  };

  return (
    <Screen tab>
      <View style={styles.header}>
        <View style={styles.flex}>
          <AppText variant="title" header>
            Travel buddy
          </AppText>
          <AppText variant="callout" tone="muted">
            Book a verified helper for your trip.
          </AppText>
        </View>
        <SosButton />
      </View>

      <Surface>
        <RouteLine
          gap={10}
          stops={[
            { key: 'from', state: 'origin', title: trip.from },
            {
              key: 'to',
              state: 'destination',
              title: trip.to,
              trailing: (
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel="Change trip"
                  onPress={() => router.push('/route-planning')}
                  hitSlop={8}
                  style={styles.change}>
                  <AppText variant="calloutStrong" tone="primary">
                    Change
                  </AppText>
                </Pressable>
              ),
            },
          ]}
        />
      </Surface>

      <View style={styles.section}>
        <View style={[styles.search, { backgroundColor: c.surface, borderColor: c.borderStrong }]}>
          <Ionicons name="search" size={20} color={c.textMuted} />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Search by name or skill"
            placeholderTextColor={c.textMuted}
            accessibilityLabel="Search buddies by name or skill"
            returnKeyType="search"
            style={[Type.body, styles.searchInput, { color: c.text }]}
          />
          {query ? <IconButton icon="close-circle" label="Clear search" tone="plain" onPress={() => setQuery('')} /> : null}
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.bleed} contentContainerStyle={styles.chips}>
          {FILTERS.map((f) => (
            <Chip key={f} label={f} selected={filter === f} onPress={() => setFilter(f)} />
          ))}
        </ScrollView>

        <AppText variant="callout" tone="muted" accessibilityLiveRegion="polite">
          {results.length === 1 ? '1 buddy' : `${results.length} buddies`} near {trip.from}
        </AppText>
      </View>

      {results.length ? (
        <View>
          {results.map((buddy, i) => (
            <Animated.View
              key={buddy.id}
              entering={FadeInDown.duration(260).delay(i * 50)}
              exiting={FadeOut.duration(150)}
              layout={LinearTransition.springify().damping(20)}>
              {i > 0 ? <Divider inset={68} /> : null}
              <BuddyRow buddy={buddy} onRequest={() => setSelected(buddy)} />
            </Animated.View>
          ))}
        </View>
      ) : (
        <Surface style={styles.empty}>
          <IconTile icon="search" tone="neutral" size={52} />
          <AppText variant="heading" align="center">
            No buddies match &ldquo;{query}&rdquo;
          </AppText>
          <AppText variant="callout" tone="muted" align="center">
            Try another name or skill, or clear the search.
          </AppText>
          <Button kind="secondary" label="Clear search" onPress={() => setQuery('')} />
        </Surface>
      )}

      <Sheet
        visible={!!selected}
        onClose={closeSheet}
        title={sent ? 'Request sent' : `Request ${selected?.name ?? ''}?`}>
        {selected && !sent ? (
          <>
            <View style={styles.details}>
              <DetailRow label="Trip" value={`${trip.from} to ${trip.to}`} />
              <DetailRow label="Meets you at" value={`${STATION.name}, ${STATION.spot}`} />
              <DetailRow label="Price" value={`RM${selected.price}, paid after the trip`} />
            </View>
            <Button label="Send request" haptic onPress={() => setSent(true)} />
            <Button kind="secondary" label="Cancel" onPress={closeSheet} />
          </>
        ) : null}
        {selected && sent ? (
          <>
            <IconTile icon="checkmark" tone="success" size={56} />
            <AppText variant="body" tone="muted">
              {selected.name} usually replies within 2 minutes. We&apos;ll notify you when they accept.
            </AppText>
            <Button label="Done" onPress={closeSheet} />
          </>
        ) : null}
      </Sheet>
    </Screen>
  );
}

function BuddyRow({ buddy, onRequest }: { buddy: Buddy; onRequest: () => void }) {
  const { c } = useTheme();
  const skills = [...buddy.skills, `${buddy.languages} languages`].join(', ');

  return (
    <PressableScale
      scaleTo={0.98}
      accessibilityRole="button"
      accessibilityLabel={`Request ${buddy.name}${buddy.verified ? ', verified' : ''}. Rated ${buddy.rating} from ${buddy.trips} trips. ${skills}. RM${buddy.price} per trip, ${buddy.distanceKm} kilometres away.`}
      accessibilityHint="Shows the trip details before sending"
      onPress={onRequest}
      style={styles.row}>
      <Avatar initials={buddy.initials} hue={buddy.hue} size={52} online />
      <View style={styles.flex}>
        <View style={styles.nameRow}>
          <AppText variant="bodyStrong">{buddy.name}</AppText>
          {buddy.verified ? <Ionicons name="checkmark-circle" size={18} color={c.primary} /> : null}
        </View>
        <View style={styles.metaRow}>
          <Ionicons name="star" size={14} color={c.warning} />
          <AppText variant="caption" tone="muted">
            {buddy.rating} · {buddy.trips} trips
          </AppText>
        </View>
        <AppText variant="caption" tone="muted" numberOfLines={1}>
          {skills}
        </AppText>
      </View>
      <View style={styles.price}>
        <AppText variant="bodyStrong">RM{buddy.price}</AppText>
        <AppText variant="caption" tone="muted">
          {buddy.distanceKm} km
        </AppText>
      </View>
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'flex-start', gap: 12 },
  change: { minHeight: 44, justifyContent: 'center', paddingHorizontal: 4 },
  section: { gap: 14 },
  search: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    minHeight: 52,
    paddingLeft: 14,
    paddingRight: 2,
    borderRadius: Radius.input,
    borderWidth: 1.5,
  },
  searchInput: { flex: 1, paddingVertical: 12 },
  bleed: { marginHorizontal: -20 },
  chips: { paddingHorizontal: 20, gap: 8 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 16, paddingVertical: 14, minHeight: 72 },
  nameRow: { flexDirection: 'row', alignItems: 'center', gap: 6, flexWrap: 'wrap' },
  metaRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  price: { alignItems: 'flex-end', gap: 2 },
  empty: { alignItems: 'center', gap: 10, paddingVertical: 28 },
  details: { gap: 14 },
});
