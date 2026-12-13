import { router } from 'expo-router';
import React, { useState } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

import { Button } from '@/components/ui/button';
import { Chip } from '@/components/ui/chip';
import { IconButton } from '@/components/ui/icon-button';
import { ListRow } from '@/components/ui/list-row';
import { RouteLine } from '@/components/ui/route-line';
import { Screen } from '@/components/ui/screen';
import { StatusPill } from '@/components/ui/status-pill';
import { Divider, Surface } from '@/components/ui/surface';
import { AppText } from '@/components/ui/text';
import { RECENT_DESTINATIONS } from '@/constants/mock-data';
import { Radius, Type } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { tripStore, useTrip } from '@/hooks/use-trip';

export default function RoutePlanningScreen() {
  const trip = useTrip();
  const [from, setFrom] = useState(trip.from);
  const [to, setTo] = useState('');
  const [stepFree, setStepFree] = useState(true);
  const [fewerChanges, setFewerChanges] = useState(false);
  const [found, setFound] = useState(false);

  const canSearch = from.trim().length > 0 && to.trim().length > 0;

  const edit = (setter: (v: string) => void) => (value: string) => {
    setter(value);
    setFound(false);
  };

  const find = () => {
    tripStore.set({ from: from.trim(), to: to.trim(), rerouted: false });
    setFound(true);
  };

  const swap = () => {
    setFrom(to);
    setTo(from);
    setFound(false);
  };

  const footer = found ? (
    <>
      <Button label="Start journey" icon="navigate" size="lg" haptic onPress={() => router.push('/navigation')} />
      <Button kind="ghost" label="Edit trip" onPress={() => setFound(false)} />
    </>
  ) : (
    <>
      <Button label="Find step-free route" size="lg" disabled={!canSearch} onPress={find} />
      {!canSearch ? (
        <AppText variant="caption" tone="muted" align="center">
          Enter where you&apos;re starting and where you&apos;re going.
        </AppText>
      ) : null}
    </>
  );

  return (
    <Screen footer={footer}>
      <Surface style={styles.planner}>
        <View style={styles.flex}>
          <RouteLine
            gap={12}
            stops={[
              {
                key: 'from',
                state: 'origin',
                nodeCenter: 26,
                content: <Field label="Starting station" placeholder="Starting station" value={from} onChangeText={edit(setFrom)} />,
              },
              {
                key: 'to',
                state: 'destination',
                nodeCenter: 26,
                content: (
                  <Field
                    label="Destination"
                    placeholder="Where to?"
                    value={to}
                    onChangeText={edit(setTo)}
                    onSubmitEditing={canSearch ? find : undefined}
                  />
                ),
              },
            ]}
          />
        </View>
        <IconButton icon="swap-vertical" label="Swap start and destination" tone="plain" onPress={swap} />
      </Surface>

      <View style={styles.section}>
        <AppText variant="heading" header>
          Route options
        </AppText>
        <View style={styles.chips}>
          <Chip label="Step-free only" selected={stepFree} onPress={() => setStepFree((v) => !v)} />
          <Chip label="Fewer changes" selected={fewerChanges} onPress={() => setFewerChanges((v) => !v)} />
        </View>
      </View>

      {found ? (
        <Animated.View entering={FadeInDown.duration(320)} style={styles.section} accessibilityLiveRegion="polite">
          <AppText variant="heading" header>
            Best step-free route
          </AppText>
          <View style={styles.chips}>
            <StatusPill tone="ok" label="Step-free" />
            <StatusPill tone="info" icon="time-outline" label="About 24 min" />
          </View>
          <Surface>
            <RouteLine
              stops={[
                { key: 'from', state: 'origin', title: from, detail: 'Take Lift A down to platform 1' },
                { key: 'line', state: 'stop', title: 'Kelana Jaya Line', detail: 'Towards Gombak. Step-free boarding, 6 stops.' },
                { key: 'to', state: 'destination', title: to, detail: 'Lifts working at every exit' },
              ]}
            />
          </Surface>
        </Animated.View>
      ) : (
        <View style={styles.section}>
          <AppText variant="heading" header>
            Recent
          </AppText>
          <Surface padded={false}>
            {RECENT_DESTINATIONS.map((place, i) => (
              <React.Fragment key={place}>
                {i > 0 ? <Divider inset={74} /> : null}
                <ListRow
                  icon="time-outline"
                  tone="neutral"
                  title={place}
                  accessibilityHint="Sets this as your destination"
                  onPress={() => edit(setTo)(place)}
                />
              </React.Fragment>
            ))}
          </Surface>
        </View>
      )}
    </Screen>
  );
}

function Field({
  label,
  ...props
}: { label: string } & Pick<
  React.ComponentProps<typeof TextInput>,
  'value' | 'onChangeText' | 'placeholder' | 'onSubmitEditing'
>) {
  const { c } = useTheme();
  return (
    <TextInput
      accessibilityLabel={label}
      placeholderTextColor={c.textMuted}
      returnKeyType="search"
      clearButtonMode="while-editing"
      style={[
        Type.body,
        styles.field,
        { color: c.text, backgroundColor: c.bg, borderColor: c.borderStrong },
      ]}
      {...props}
    />
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  planner: { flexDirection: 'row', alignItems: 'center', gap: 4, paddingRight: 4 },
  field: { minHeight: 52, borderRadius: Radius.input, borderWidth: 1.5, paddingHorizontal: 14, paddingVertical: 12 },
  section: { gap: 12 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
});
