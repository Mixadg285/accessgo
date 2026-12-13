import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React, { useState } from 'react';
import {
  Pressable,
  StyleSheet,
  View,
  useWindowDimensions,
  type NativeScrollEvent,
  type NativeSyntheticEvent,
} from 'react-native';
import Animated, {
  Extrapolation,
  interpolate,
  interpolateColor,
  useAnimatedRef,
  useAnimatedScrollHandler,
  useAnimatedStyle,
  useSharedValue,
  type SharedValue,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button } from '@/components/ui/button';
import type { IonName, MciName } from '@/components/ui/icons';
import { AppText } from '@/components/ui/text';
import { Font, HeroGradient } from '@/constants/theme';
import { onboarding } from '@/hooks/use-onboarding';
import { useTheme } from '@/hooks/use-theme';

type Pill = { icon: IonName; label: string; tone: 'primary' | 'success' };
type Slide = { key: string; title: string; body: string; icon: MciName; pills: [Pill, Pill] };

const SLIDES: Slide[] = [
  {
    key: 'routes',
    title: 'Go further,\ntogether.',
    body: 'Step-free routes across the Klang Valley that only use working lifts and ramps.',
    icon: 'map-marker-path',
    pills: [
      { icon: 'checkmark-circle', label: 'Step-free route', tone: 'success' },
      { icon: 'time-outline', label: 'About 24 min', tone: 'primary' },
    ],
  },
  {
    key: 'status',
    title: 'Know before\nyou go.',
    body: 'Live status for lifts, ramps and accessible toilets, with a new route the moment a lift closes.',
    icon: 'elevator-passenger',
    pills: [
      { icon: 'checkmark-circle', label: 'Lift C working', tone: 'success' },
      { icon: 'git-branch-outline', label: 'New route ready', tone: 'primary' },
    ],
  },
  {
    key: 'help',
    title: 'Help is one\ntap away.',
    body: 'Book a verified travel buddy for your trip, or send an SOS to the station team.',
    icon: 'hand-heart',
    pills: [
      { icon: 'shield-checkmark', label: 'Verified buddy', tone: 'primary' },
      { icon: 'flash-outline', label: 'SOS in one tap', tone: 'success' },
    ],
  },
];

export default function OnboardingScreen() {
  const { c } = useTheme();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const scroller = useAnimatedRef<Animated.ScrollView>();
  const scrollX = useSharedValue(0);
  const onScroll = useAnimatedScrollHandler((e) => {
    scrollX.set(e.contentOffset.x);
  });
  const [page, setPage] = useState(0);
  const last = page === SLIDES.length - 1;

  const finish = () => {
    onboarding.finish();
    router.replace('/');
  };

  const goTo = (index: number) => {
    scroller.current?.scrollTo({ x: index * width, animated: true });
    setPage(index);
  };

  const onScrollEnd = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    setPage(Math.round(e.nativeEvent.contentOffset.x / width));
  };

  return (
    <View style={[styles.root, { backgroundColor: c.bg, paddingTop: insets.top + 12, paddingBottom: insets.bottom + 20 }]}>
      <View style={styles.topBar}>
        {!last ? (
          <Pressable accessibilityRole="button" onPress={finish} hitSlop={8} style={styles.skip}>
            <AppText variant="bodyStrong" tone="muted">
              Skip
            </AppText>
          </Pressable>
        ) : null}
      </View>

      <Animated.ScrollView
        ref={scroller}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={onScroll}
        scrollEventThrottle={16}
        onMomentumScrollEnd={onScrollEnd}
        onScrollEndDrag={onScrollEnd}
        style={styles.pager}>
        {SLIDES.map((slide, index) => (
          <SlideView key={slide.key} slide={slide} index={index} width={width} scrollX={scrollX} />
        ))}
      </Animated.ScrollView>

      <View style={styles.footer}>
        <View
          style={styles.dots}
          accessible
          accessibilityRole="adjustable"
          accessibilityLabel={`Page ${page + 1} of ${SLIDES.length}`}
          accessibilityActions={[{ name: 'increment' }, { name: 'decrement' }]}
          onAccessibilityAction={(e) => {
            if (e.nativeEvent.actionName === 'increment' && !last) goTo(page + 1);
            if (e.nativeEvent.actionName === 'decrement' && page > 0) goTo(page - 1);
          }}>
          {SLIDES.map((s, i) => (
            <Dot key={s.key} index={i} width={width} scrollX={scrollX} />
          ))}
        </View>
        <Button
          label={last ? 'Get started' : 'Next'}
          icon={last ? undefined : 'arrow-forward'}
          iconRight
          size="lg"
          onPress={last ? finish : () => goTo(page + 1)}
        />
      </View>
    </View>
  );
}

/** One page. The art and text follow the swipe: they shrink and fade as they leave the centre. */
function SlideView({ slide, index, width, scrollX }: { slide: Slide; index: number; width: number; scrollX: SharedValue<number> }) {
  const { c } = useTheme();
  const range = [(index - 1) * width, index * width, (index + 1) * width];

  const artStyle = useAnimatedStyle(() => ({
    opacity: interpolate(scrollX.get(), range, [0.2, 1, 0.2], Extrapolation.CLAMP),
    transform: [{ scale: interpolate(scrollX.get(), range, [0.8, 1, 0.8], Extrapolation.CLAMP) }],
  }));
  const copyStyle = useAnimatedStyle(() => ({
    opacity: interpolate(scrollX.get(), range, [0, 1, 0], Extrapolation.CLAMP),
    transform: [{ translateX: interpolate(scrollX.get(), range, [60, 0, -60], Extrapolation.CLAMP) }],
  }));

  return (
    <View style={[styles.slide, { width }]}>
      <Animated.View style={[styles.artArea, artStyle]} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
        <Art slide={slide} />
      </Animated.View>
      <Animated.View style={[styles.copy, copyStyle]}>
        <AppText accessibilityRole="header" style={[styles.headline, { color: c.text }]} maxFontSizeMultiplier={1.3}>
          {slide.title}
        </AppText>
        <AppText variant="body" tone="muted">
          {slide.body}
        </AppText>
      </Animated.View>
    </View>
  );
}

/** Page dot that stretches and fills as its page scrolls into view. */
function Dot({ index, width, scrollX }: { index: number; width: number; scrollX: SharedValue<number> }) {
  const { c } = useTheme();
  const range = [(index - 1) * width, index * width, (index + 1) * width];
  const style = useAnimatedStyle(() => ({
    width: interpolate(scrollX.get(), range, [8, 24, 8], Extrapolation.CLAMP),
    backgroundColor: interpolateColor(scrollX.get(), range, [c.borderStrong, c.primary, c.borderStrong]),
  }));
  return <Animated.View style={[styles.dot, style]} />;
}

const CIRCLE = 248;

/** One calm composition per page: gradient circle, a single icon, two status pills. */
function Art({ slide }: { slide: Slide }) {
  const { c } = useTheme();
  const [first, second] = slide.pills;
  return (
    <View style={styles.art}>
      <View style={styles.circle}>
        <LinearGradient colors={HeroGradient} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={StyleSheet.absoluteFill} />
        <View style={styles.ring} />
        <View style={[styles.iconDisc, { backgroundColor: c.bg }]}>
          <MaterialCommunityIcons name={slide.icon} size={60} color={c.primary} />
        </View>
      </View>
      <PillView pill={first} style={styles.pillTop} />
      <PillView pill={second} style={styles.pillBottom} />
    </View>
  );
}

function PillView({ pill, style }: { pill: Pill; style: object }) {
  const { c } = useTheme();
  return (
    <View style={[styles.pill, { backgroundColor: c.bg }, style]}>
      <Ionicons name={pill.icon} size={18} color={pill.tone === 'success' ? c.success : c.primary} />
      <AppText variant="calloutStrong" maxFontSizeMultiplier={1.2}>
        {pill.label}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  topBar: { flexDirection: 'row', justifyContent: 'flex-end', paddingHorizontal: 24, minHeight: 48 },
  skip: { minHeight: 48, justifyContent: 'center', paddingHorizontal: 8 },
  pager: { flex: 1 },
  slide: { flex: 1, paddingHorizontal: 24, justifyContent: 'space-between', paddingBottom: 8 },
  artArea: { flex: 1, minHeight: 300, alignItems: 'center', justifyContent: 'center' },
  art: { width: CIRCLE + 80, height: CIRCLE + 40, alignItems: 'center', justifyContent: 'center' },
  circle: {
    width: CIRCLE,
    height: CIRCLE,
    borderRadius: CIRCLE / 2,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },
  ring: {
    position: 'absolute',
    width: CIRCLE - 48,
    height: CIRCLE - 48,
    borderRadius: (CIRCLE - 48) / 2,
    borderWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.8)',
  },
  iconDisc: { width: 120, height: 120, borderRadius: 60, alignItems: 'center', justifyContent: 'center' },
  pill: {
    position: 'absolute',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 999,
    shadowColor: '#2A2F5B',
    shadowOpacity: 0.12,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 6 },
    elevation: 4,
  },
  pillTop: { top: 28, left: 0 },
  pillBottom: { bottom: 28, right: 0 },
  copy: { gap: 12 },
  headline: { fontFamily: Font.extraBold, fontSize: 42, lineHeight: 48, letterSpacing: -1.2 },
  footer: { paddingHorizontal: 24, gap: 20, paddingTop: 16 },
  dots: { flexDirection: 'row', gap: 8, alignItems: 'center', minHeight: 24 },
  dot: { width: 8, height: 8, borderRadius: 4 },
});
