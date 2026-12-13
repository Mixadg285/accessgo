import { Redirect } from 'expo-router';
import { NativeTabs } from 'expo-router/native-tabs';
import React from 'react';

import { Font } from '@/constants/theme';
import { onboarding } from '@/hooks/use-onboarding';
import { useTheme } from '@/hooks/use-theme';

export default function TabLayout() {
  const { c } = useTheme();

  // Show onboarding first on every app launch (no sign-in).
  if (!onboarding.isDone()) return <Redirect href="/onboarding" />;

  return (
    <NativeTabs tintColor={c.primary} labelStyle={{ fontFamily: Font.medium }}>
      <NativeTabs.Trigger name="index">
        <NativeTabs.Trigger.Label>Home</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf={{ default: 'house', selected: 'house.fill' }} md="home" />
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="buddy">
        <NativeTabs.Trigger.Label>Buddy</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf={{ default: 'person.2', selected: 'person.2.fill' }} md="group" />
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="profile">
        <NativeTabs.Trigger.Label>Profile</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf={{ default: 'person.crop.circle', selected: 'person.crop.circle.fill' }} md="person" />
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}
