import '../global.css';
import React, { useState, useEffect, useCallback } from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { ThemeProvider, useTheme } from '@/src/contexts/ThemeContext';
import { OnboardingProvider } from '@/src/contexts/OnboardingContext';
import { DashboardProvider } from '@/src/contexts/DashboardContext';
import '@/src/i18n';
import {
  useFonts,
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
  Inter_700Bold,
} from '@expo-google-fonts/inter';
import { Sora_600SemiBold, Sora_700Bold } from '@expo-google-fonts/sora';
import * as ExpoSplashScreen from 'expo-splash-screen';
import SplashScreen from '@/src/components/splash/SplashScreen';
import { useAppStore } from '@/src/theme/useAppStore';

ExpoSplashScreen.preventAutoHideAsync();

const RootLayoutNav = React.memo(function RootLayoutNav() {
  const { colorScheme } = useTheme();
  const darkMode = useAppStore((s) => s.darkMode);
  const isDark = colorScheme === 'dark' || darkMode;

  return (
    <>
      <StatusBar
        barStyle={isDark ? 'light-content' : 'dark-content'}
        backgroundColor={isDark ? '#0B0F17' : '#FFFFFF'}
      />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: isDark ? '#0B0F17' : '#FFFFFF' },
          animation: 'fade',
        }}
      >
        <Stack.Screen name="index" />
        <Stack.Screen name="welcome" />
        <Stack.Screen name="(auth)" />
        <Stack.Screen name="(onboarding)" />
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="exams/scanner" />
        <Stack.Screen name="exams/result" />
        <Stack.Screen name="checkin" options={{ presentation: 'modal' }} />
        <Stack.Screen name="action-plan" />
        <Stack.Screen name="medications" />
        <Stack.Screen name="card" />
        <Stack.Screen name="settings" />
      </Stack>
    </>
  );
});

export default function RootLayout() {
  const [splashAnimationDone, setSplashAnimationDone] = useState(false);

  const [fontsLoaded, error] = useFonts({
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Inter_700Bold,
    Sora_600SemiBold,
    Sora_700Bold,
  });

  useEffect(() => {
    if (fontsLoaded || error) {
      ExpoSplashScreen.hideAsync().catch(() => {});
    }
  }, [fontsLoaded, error]);

  const handleSplashFinish = useCallback(() => {
    setSplashAnimationDone(true);
  }, []);

  if (!fontsLoaded && !error) {
    return null;
  }

  if (!splashAnimationDone) {
    return (
      <GestureHandlerRootView style={{ flex: 1 }}>
        <SplashScreen onFinish={handleSplashFinish} />
      </GestureHandlerRootView>
    );
  }

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <ThemeProvider>
        <OnboardingProvider>
          <DashboardProvider>
            <RootLayoutNav />
          </DashboardProvider>
        </OnboardingProvider>
      </ThemeProvider>
    </GestureHandlerRootView>
  );
}
