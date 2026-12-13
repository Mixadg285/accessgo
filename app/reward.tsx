import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button } from '@/components/ui/button';
import { DetailRow } from '@/components/ui/detail-row';
import { IconTile } from '@/components/ui/icon-tile';
import { ProgressBar } from '@/components/ui/progress-bar';
import { RouteLine } from '@/components/ui/route-line';
import { Screen } from '@/components/ui/screen';
import { Sheet } from '@/components/ui/sheet';
import { StatusPill } from '@/components/ui/status-pill';
import { SignagePanel, Surface } from '@/components/ui/surface';
import { AppText } from '@/components/ui/text';
import { USER } from '@/constants/mock-data';
import { Font } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

const NEXT = 25;

export default function RewardsScreen() {
  const { c } = useTheme();
  const [sheet, setSheet] = useState<'closed' | 'confirm' | 'done'>('closed');
  const [redeemed, setRedeemed] = useState(false);
  const toGo = NEXT - USER.helped;

  return (
    <Screen>
      <SignagePanel>
        <View accessible accessibilityLabel={`You've helped ${USER.helped} travellers`}>
          <AppText variant="callout" tone="onSignageMuted">
            Travellers you&apos;ve helped
          </AppText>
          <AppText style={[styles.bigNumber, { color: c.paving }]} maxFontSizeMultiplier={1.3}>
            {USER.helped}
          </AppText>
        </View>
        <StatusPill tone="onSignage" label="10% discount unlocked" />
        <ProgressBar onSignage value={USER.helped / NEXT} label={`${USER.helped} of ${NEXT} travellers helped towards 25% off`} />
        <AppText variant="callout" tone="onSignageMuted">
          {toGo} more travellers to unlock 25% off your RapidKL Monthly Pass.
        </AppText>
      </SignagePanel>

      <View style={styles.section}>
        <AppText variant="heading" header>
          Milestones
        </AppText>
        <Surface>
          <RouteLine
            gap={20}
            stops={[
              {
                key: '10',
                state: 'done',
                title: '10% off RapidKL Monthly Pass',
                detail: 'Help 10 travellers',
                trailing: <StatusPill tone="ok" label="Unlocked" />,
              },
              { key: '25', state: 'current', title: '25% off RapidKL Monthly Pass', detail: `Help 25 travellers. ${toGo} to go.` },
              { key: '50', state: 'upcoming', title: '50% off RapidKL Monthly Pass', detail: 'Help 50 travellers' },
            ]}
          />
        </Surface>
      </View>

      <View style={styles.section}>
        <AppText variant="heading" header>
          Redeem
        </AppText>
        <Surface style={styles.redeem}>
          <View style={styles.redeemRow}>
            <IconTile icon="train" />
            <View style={styles.flex}>
              <AppText variant="bodyStrong">RapidKL Monthly Pass</AppText>
              <AppText variant="callout" tone="success">
                {redeemed ? 'Discount added to your account' : '10% discount available'}
              </AppText>
            </View>
          </View>
          <Button
            label={redeemed ? 'Discount redeemed' : 'Redeem 10% discount'}
            icon={redeemed ? 'checkmark' : undefined}
            disabled={redeemed}
            onPress={() => setSheet('confirm')}
          />
        </Surface>
      </View>

      <AppText variant="callout" tone="muted">
        You earn 1 point each time a traveller marks a trip with you as done.
      </AppText>

      <Sheet
        visible={sheet !== 'closed'}
        onClose={() => setSheet('closed')}
        title={sheet === 'done' ? 'Discount redeemed' : 'Redeem your discount?'}>
        {sheet === 'confirm' ? (
          <>
            <View style={styles.details}>
              <DetailRow label="Pass" value="RapidKL Monthly Pass" />
              <DetailRow label="Discount" value="10% off your next purchase" />
            </View>
            <AppText variant="callout" tone="muted">
              You can redeem this discount once.
            </AppText>
            <Button
              label="Redeem now"
              haptic
              onPress={() => {
                setRedeemed(true);
                setSheet('done');
              }}
            />
            <Button kind="secondary" label="Cancel" onPress={() => setSheet('closed')} />
          </>
        ) : null}
        {sheet === 'done' ? (
          <>
            <IconTile icon="checkmark" tone="success" size={56} />
            <AppText variant="body" tone="muted">
              Your 10% discount applies the next time you buy a RapidKL Monthly Pass.
            </AppText>
            <Button label="Done" onPress={() => setSheet('closed')} />
          </>
        ) : null}
      </Sheet>
    </Screen>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, gap: 2 },
  bigNumber: { fontFamily: Font.extraBold, fontSize: 64, lineHeight: 72, letterSpacing: -1 },
  section: { gap: 12 },
  redeem: { gap: 16 },
  redeemRow: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  details: { gap: 14 },
});
