import { Poppins_400Regular } from '@expo-google-fonts/poppins/400Regular';
import { Poppins_500Medium } from '@expo-google-fonts/poppins/500Medium';
import { Poppins_600SemiBold } from '@expo-google-fonts/poppins/600SemiBold';
import { Poppins_700Bold } from '@expo-google-fonts/poppins/700Bold';
import { useFonts } from 'expo-font';
import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useMemo } from 'react';
import 'react-native-reanimated';

import { Font } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export const unstable_settings = {
  anchor: '(tabs)',
};

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const { scheme, c } = useTheme();
  const [fontsLoaded, fontError] = useFonts({
    [Font.regular]: Poppins_400Regular,
    [Font.medium]: Poppins_500Medium,
    [Font.bold]: Poppins_600SemiBold,
    [Font.extraBold]: Poppins_700Bold,
  });

  useEffect(() => {
    if (fontsLoaded || fontError) SplashScreen.hideAsync();
  }, [fontsLoaded, fontError]);

  const navTheme = useMemo(() => {
    const base = scheme === 'dark' ? DarkTheme : DefaultTheme;
    return {
      ...base,
      colors: {
        ...base.colors,
        primary: c.primary,
        background: c.bg,
        card: c.bg,
        text: c.text,
        border: c.border,
        notification: c.dangerStrong,
      },
      fonts: {
        regular: { fontFamily: Font.regular, fontWeight: '400' as const },
        medium: { fontFamily: Font.medium, fontWeight: '500' as const },
        bold: { fontFamily: Font.bold, fontWeight: '600' as const },
        heavy: { fontFamily: Font.extraBold, fontWeight: '700' as const },
      },
    };
  }, [scheme, c]);

  // Keep the splash screen up until the typeface is ready (falls back to system fonts on error).
  if (!fontsLoaded && !fontError) return null;

  return (
    <ThemeProvider value={navTheme}>
      <Stack
        screenOptions={{
          headerShadowVisible: false,
          headerTransparent: false,
          headerStyle: { backgroundColor: c.bg },
          headerTintColor: c.text,
          headerTitleStyle: { fontFamily: Font.bold, fontSize: 18 },
          headerBackButtonDisplayMode: 'minimal',
          contentStyle: { backgroundColor: c.bg },
        }}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="onboarding" options={{ headerShown: false, gestureEnabled: false }} />
        <Stack.Screen name="route-planning" options={{ title: 'Plan a trip' }} />
        <Stack.Screen name="navigation" options={{ title: 'Live navigation' }} />
        <Stack.Screen name="alternative" options={{ title: 'Route update' }} />
        <Stack.Screen name="station-access" options={{ title: 'Station access' }} />
        <Stack.Screen name="reward" options={{ title: 'Buddy rewards' }} />
        <Stack.Screen name="sos" options={{ title: 'Emergency help', presentation: 'modal' }} />
      </Stack>
      <StatusBar style="dark" />
    </ThemeProvider>
  );
}
