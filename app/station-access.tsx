import React from 'react';
import { StyleSheet, View } from 'react-native';

import { Button } from '@/components/ui/button';
import type { MciName } from '@/components/ui/icons';
import { IconTile } from '@/components/ui/icon-tile';
import { Screen } from '@/components/ui/screen';
import { StatusPill } from '@/components/ui/status-pill';
import { Divider, Surface } from '@/components/ui/surface';
import { AppText } from '@/components/ui/text';
import { FACILITIES, STATION, type FacilityKind } from '@/constants/mock-data';

const KIND_ICON: Record<FacilityKind, MciName> = {
  lift: 'elevator-passenger',
  ramp: 'slope-uphill',
  toilet: 'toilet',
};

export default function StatusScreen() {
  const closed = FACILITIES.filter((f) => !f.available).length;
  const working = FACILITIES.length - closed;

  return (
    <Screen>
      <View style={styles.titleBlock}>
        <AppText variant="title" header>
          {STATION.name}
        </AppText>
        <AppText variant="callout" tone="muted">
          {STATION.updated}
        </AppText>
      </View>

      <Surface style={styles.summary} accessible accessibilityLabel={`${working} of ${FACILITIES.length} step-free facilities working. ${closed} closed.`}>
        <View style={styles.flex}>
          <AppText variant="title">
            {working} of {FACILITIES.length}
          </AppText>
          <AppText variant="callout" tone="muted">
            step-free facilities working
          </AppText>
        </View>
        <StatusPill tone={closed ? 'warn' : 'ok'} label={closed ? `${closed} closed` : 'All working'} />
      </Surface>

      <Surface padded={false}>
        {FACILITIES.map((f, i) => (
          <React.Fragment key={f.id}>
            {i > 0 ? <Divider inset={74} /> : null}
            <View
              style={styles.row}
              accessible
              accessibilityLabel={`${f.name}, ${f.where}. ${f.available ? 'Working' : 'Closed'}.${f.note ? ` ${f.note}.` : ''}`}>
              <IconTile mci={KIND_ICON[f.kind]} tone={f.available ? 'neutral' : 'danger'} />
              <View style={styles.flex}>
                <AppText variant="bodyStrong">{f.name}</AppText>
                <AppText variant="callout" tone="muted">
                  {f.where}
                </AppText>
                {f.note ? (
                  <AppText variant="callout" tone="danger">
                    {f.note}
                  </AppText>
                ) : null}
              </View>
              <StatusPill tone={f.available ? 'ok' : 'bad'} label={f.available ? 'Working' : 'Closed'} />
            </View>
          </React.Fragment>
        ))}
      </Surface>

      <Button kind="ghost" icon="flag-outline" label="Report a problem" onPress={() => {}} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, gap: 2 },
  titleBlock: { gap: 4 },
  summary: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 14, padding: 16, minHeight: 72 },
});
