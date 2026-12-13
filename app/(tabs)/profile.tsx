import { router } from 'expo-router';
import React from 'react';
import { StyleSheet, View } from 'react-native';

import { Avatar } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { IconButton } from '@/components/ui/icon-button';
import { ListRow } from '@/components/ui/list-row';
import { ProgressBar } from '@/components/ui/progress-bar';
import { Screen } from '@/components/ui/screen';
import { StatusPill } from '@/components/ui/status-pill';
import { Divider, SignagePanel, Surface } from '@/components/ui/surface';
import { AppText } from '@/components/ui/text';
import { USER } from '@/constants/mock-data';

const NEXT_MILESTONE = 25;

export default function ProfileScreen() {
  const toGo = NEXT_MILESTONE - USER.helped;
  const stats = [
    { value: String(USER.stats.rating), label: 'Rating' },
    { value: String(USER.stats.trips), label: 'Trips' },
    { value: String(USER.stats.points), label: 'Points' },
  ];

  return (
    <Screen tab>
      <View style={styles.header}>
        <AppText variant="title" header style={styles.flex}>
          Profile
        </AppText>
        <IconButton icon="settings-outline" label="Settings" onPress={() => {}} />
      </View>

      <View style={styles.identity}>
        <Avatar initials={USER.initials} size={72} />
        <View style={styles.flex}>
          <AppText variant="title">{USER.name}</AppText>
          <AppText variant="callout" tone="muted">
            {USER.email}
          </AppText>
        </View>
      </View>

      <View style={styles.needs}>
        {USER.accessNeeds.map((need) => (
          <StatusPill key={need} tone="info" icon="accessibility" label={need} />
        ))}
      </View>

      <View style={styles.stats}>
        {stats.map((s) => (
          <Surface key={s.label} style={styles.stat} accessible accessibilityLabel={`${s.label}: ${s.value}`}>
            <AppText variant="callout" tone="muted">
              {s.label}
            </AppText>
            <AppText variant="heading">{s.value}</AppText>
          </Surface>
        ))}
      </View>

      <SignagePanel>
        <StatusPill tone="onSignage" label="10% discount ready" />
        <View style={styles.rewardText}>
          <AppText variant="heading" tone="onSignage" header>
            You&apos;ve helped {USER.helped} travellers
          </AppText>
          <AppText variant="callout" tone="onSignageMuted">
            {toGo} more to unlock 25% off your RapidKL Monthly Pass.
          </AppText>
        </View>
        <ProgressBar
          onSignage
          value={USER.helped / NEXT_MILESTONE}
          label={`${USER.helped} of ${NEXT_MILESTONE} travellers helped towards 25% off`}
        />
        <Button kind="paving" label="View rewards" onPress={() => router.push('/reward')} />
      </SignagePanel>

      <View style={styles.section}>
        <AppText variant="heading" header>
          Account
        </AppText>
        <Surface padded={false}>
          <ListRow icon="person-outline" tone="neutral" title="Personal information" onPress={() => {}} />
          <Divider inset={74} />
          <ListRow
            icon="accessibility-outline"
            tone="neutral"
            title="Access needs"
            subtitle={USER.accessSummary}
            onPress={() => {}}
          />
          <Divider inset={74} />
          <ListRow icon="card-outline" tone="neutral" title="Payment methods" onPress={() => {}} />
          <Divider inset={74} />
          <ListRow icon="notifications-outline" tone="neutral" title="Notifications" onPress={() => {}} />
          <Divider inset={74} />
          <ListRow icon="lock-closed-outline" tone="neutral" title="Privacy and security" onPress={() => {}} />
        </Surface>
      </View>

      <Button kind="dangerOutline" label="Log out" icon="log-out-outline" onPress={() => {}} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  identity: { flexDirection: 'row', alignItems: 'center', gap: 16 },
  needs: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: -8 },
  stats: { flexDirection: 'row', gap: 10 },
  stat: { flex: 1, gap: 6, paddingVertical: 14 },
  rewardText: { gap: 6 },
  section: { gap: 12 },
});
