import { Ionicons } from '@expo/vector-icons';
import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { useTheme } from '@/hooks/use-theme';

import { AppText } from './text';

/**
 * The AccessGo signature: a transit-map line with station nodes.
 * Only use it for real sequences — a trip, route steps, progress through milestones.
 */

export type StopState = 'origin' | 'stop' | 'current' | 'done' | 'destination' | 'upcoming';

export type RouteStop = {
  key: string;
  state: StopState;
  title?: string;
  detail?: string;
  /** Replaces title/detail, e.g. with a text input. */
  content?: ReactNode;
  trailing?: ReactNode;
  /** Distance from the top of the row to the node centre. Defaults to the centre of a body line. */
  nodeCenter?: number;
};

const STATE_LABEL: Record<StopState, string> = {
  origin: 'Start',
  stop: '',
  current: 'Current step',
  done: 'Completed',
  destination: 'Destination',
  upcoming: 'Upcoming',
};

const RAIL = 28;
const LINE = 4;

export function RouteLine({ stops, onSignage, gap = 18 }: { stops: RouteStop[]; onSignage?: boolean; gap?: number }) {
  const { c } = useTheme();
  const lineColor = onSignage ? c.paving : c.line;
  const mutedLine = onSignage ? 'rgba(18,19,24,0.25)' : c.borderStrong;
  const holeColor = onSignage ? '#FFFFFF' : c.surface;
  const checkColor = lineColor === c.paving ? c.onPaving : '#FFFFFF';

  // A segment is "not travelled yet" if either end of it is upcoming.
  const segmentColor = (toIndex: number) =>
    stops[toIndex]?.state === 'upcoming' || stops[toIndex - 1]?.state === 'upcoming' ? mutedLine : lineColor;

  return (
    <View>
      {stops.map((stop, i) => {
        const center = stop.nodeCenter ?? 12;
        const last = i === stops.length - 1;
        const label = [stop.title, stop.detail, STATE_LABEL[stop.state]].filter(Boolean).join('. ');

        return (
          <View
            key={stop.key}
            style={styles.row}
            accessible={!stop.content}
            accessibilityLabel={stop.content ? undefined : label}>
            <View style={styles.rail}>
              {i > 0 ? (
                <View style={[styles.segment, { top: 0, height: center, backgroundColor: segmentColor(i) }]} />
              ) : null}
              {!last ? (
                <View style={[styles.segment, { top: center, bottom: 0, backgroundColor: segmentColor(i + 1) }]} />
              ) : null}
              <Node
                state={stop.state}
                center={center}
                lineColor={lineColor}
                mutedLine={mutedLine}
                holeColor={holeColor}
                checkColor={checkColor}
                ringColor={onSignage ? '#FFFFFF' : c.line}
                paving={c.paving}
              />
            </View>
            <View style={[styles.body, { paddingBottom: last ? 0 : gap }]}>
              {stop.content ?? (
                <>
                  {stop.title ? (
                    <AppText variant="bodyStrong" tone={onSignage ? 'onSignage' : 'default'}>
                      {stop.title}
                    </AppText>
                  ) : null}
                  {stop.detail ? (
                    <AppText variant="callout" tone={onSignage ? 'onSignageMuted' : 'muted'}>
                      {stop.detail}
                    </AppText>
                  ) : null}
                </>
              )}
            </View>
            {stop.trailing ? <View style={styles.trailing}>{stop.trailing}</View> : null}
          </View>
        );
      })}
    </View>
  );
}

function Node({
  state,
  center,
  lineColor,
  mutedLine,
  holeColor,
  checkColor,
  ringColor,
  paving,
}: {
  state: StopState;
  center: number;
  lineColor: string;
  mutedLine: string;
  holeColor: string;
  checkColor: string;
  ringColor: string;
  paving: string;
}) {
  const size = state === 'current' ? 22 : state === 'done' ? 20 : state === 'destination' ? 18 : state === 'origin' ? 16 : 14;
  const base = {
    width: size,
    height: size,
    borderRadius: size / 2,
    marginTop: center - size / 2,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
  };

  switch (state) {
    case 'current':
      return <View style={[base, { backgroundColor: paving, borderWidth: 3, borderColor: ringColor }]} />;
    case 'done':
      return (
        <View style={[base, { backgroundColor: lineColor }]}>
          <Ionicons name="checkmark" size={14} color={checkColor} />
        </View>
      );
    case 'destination':
      return (
        <View style={[base, { backgroundColor: lineColor }]}>
          <View style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: holeColor }} />
        </View>
      );
    case 'upcoming':
      return <View style={[base, { backgroundColor: holeColor, borderWidth: 3, borderColor: mutedLine }]} />;
    default:
      return <View style={[base, { backgroundColor: holeColor, borderWidth: state === 'origin' ? 4 : 3, borderColor: lineColor }]} />;
  }
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'flex-start' },
  rail: { width: RAIL, alignItems: 'center', alignSelf: 'stretch' },
  segment: { position: 'absolute', width: LINE, borderRadius: LINE / 2 },
  body: { flex: 1, paddingLeft: 12 },
  trailing: { paddingLeft: 12 },
});
